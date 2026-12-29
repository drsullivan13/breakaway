import { cycleMetres, grainAlong, ringCentre, ringInner, ringOuter, strokeMetres } from "./road-markings.js";
import { unpack } from "./packed.js";
import * as T from "three";
export const pavementField = { value: null };
export async function loadPavement() {
  if (pavementField.value) return;
  let data;
  try {
    data = new Uint8Array(await unpack("pavement.pack"));
    if (data.length !== 256 * 2048 * 2) throw Error("Incomplete road data");
  } catch {
    data = new Uint8Array([0, 128]);
  }
  const map = new T.DataTexture(
    data,
    data.length === 2 ? 1 : 256,
    data.length === 2 ? 1 : 2048,
    T.RGFormat,
  );
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  pavementField.value = map;
}

// Reconstruct a surface gradient from the same filtered stone samples
// used for colour. No tangent attribute or per-light texture fetches.
export const pavementNormal = `
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;
// Both road materials share one scan and the same route-space paint.
// The scan's V axis can flip with compression. Stripe positions must not.
export function roadSurface(map, uv, color) {
  return `
    float station=canopyUV.y*640.;
    float x=abs(${uv}.x*5.);
    float circular=1.-smoothstep(${ringInner}.,${ringOuter}.,abs(station-${ringCentre}.));
    // Offset foreshortening at chase-camera angles. The broader grain
    // runs along the lane and stays filtered by the texture mip chain.
    float grain=texture2D(${map},${uv}*vec2(.47,${grainAlong})).r;
    float grainContrast=clamp(grain-.11,-.08,.095);
    // Slowly shift the aggregate and longitudinal cracks across the lane.
    // Tap a second scale for broken stone and flecks in the old paint.
    vec2 pavement=${uv}+aggregateShift;
    vec3 scan=texture2D(${map},pavement,-.28).rgb;
    float stone=texture2D(${map},pavement.yx*1.73+.36,-.35).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    // Follow each lane centre while keeping the tyre spacing fixed.
    float track=abs(abs(.5*(x-edgeInset)+.09+.09*sin(.19*pavementMetres))-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,vec2(.5+${uv}.x*.625+.026*sin(pavementMetres*.127),pavementMetres/64.)).rg;
    float repair=wear.r*(1.-circular);
    float basin=wear.g+.091*polish-.16*repair+.10*grit;
    float waterFilm=step(.5,weather)*smoothstep(.56,.78,basin);
    vec3 pavementColor=scan*(1.11+3.1*grainContrast+grit*1.26-.24*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,3.7-edgeInset+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.97,.99,1.03)*(1.+.48*(wear.g-.5));
    pavementColor+=vec3(.011,.013,.016)*polish*(1.-repair);
    pavementColor=mix(pavementColor,vec3(.19,.166,.135)*(1.+grit),.48*fines);
    // The roundabout apron uses the same rain, snow and shadow passes.
    if(markingStyle<0.)pavementColor*=-markingStyle;
    else pavementColor=roadPaint(pavementColor,grain);

    // Integrate thin stripes over the projected pixel footprint so their
    // edges and the gaps between dashes don't flash as they recede.
    float laneMetres=roadLateral();
    float px=max(.006,fwidth(edgeInset));
    float py=max(.008,fwidth(paintMetres));
    float ringWidth=max(.008,fwidth(station));
    float cx=max(.006,fwidth(laneMetres));
    // Skip the paint model across the unmarked road. Include the full
    // pixel footprint in the test to retain distant subpixel stripes.
    if(abs(laneMetres)<.06+.5*cx || abs(edgeInset-.24)<.055+.5*px){
      float chips=smoothstep(.52,.76,wear.g-grit*.72+repair*.24);
      // Old paint breaks up first at its edges. Use the same filtered
      // grit and tar as the road, with up to 11 mm lost on each side.
      float loss=.011*chips;
      float edge=clamp((.055-loss-abs(edgeInset-.24))/px+.5,0.,min(1.,(.11-2.*loss)/px));
      float centre=clamp((.06-loss-abs(laneMetres))/cx+.5,0.,min(1.,(.12-2.*loss)/cx));
      if(centre>0. && markingStyle<1.5){
        float strokes=1.+2.*step(.5,markingStyle);
        centre*=paintCoverage(paintMetres,py,${cycleMetres}./strokes,${strokeMetres}.);
      }
      if(circular>0. && edge>0.)
        edge*=mix(1.,paintCoverage(station-1.725,ringWidth,2.,.55),circular);
      float line=max(centre*(1.-circular),edge);
      float pigment=clamp(.54+grain+grit*.92-.34*chips,.1,.9)*(1.-.78*repair);
      pavementColor=mix(pavementColor,vec3(.88,.875,.84),line*pigment);
    }
    float shoulder=smoothstep(3.28,3.83,3.7-edgeInset+grain*.56+grit*.16)*(1.-circular);
    ${color}=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder);
  `;
}
