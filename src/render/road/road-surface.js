import { cycleMetres, grainAlong, ringCentre, ringInner, ringOuter, strokeMetres } from "./road-markings.js";
import { unpack } from "../../packed.js";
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
  // Traffic wears the stone peaks down. Use the same wear field to
  // narrow the highlight on tracks and suppress relief in sealed tar.
  float reliefHeight=(.007*grit+.004*(scan.r-.08))*(1.-.57*burnish)-.002*repair;
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.28+1.1*burnish,1.12,waterFilm);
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
    // Preserve the larger cracks. Let the fine stone use the full
    // pixel footprint before taking its gradient for the normal.
    vec3 scan=texture2D(${map},pavement,-.16).rgb;
    float stone=texture2D(${map},pavement.yx*1.73+.36).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    // Follow each lane centre while keeping the tyre spacing fixed.
    float track=abs(abs(.5*(x-edgeInset)+wearPlace.z)-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,wearPlace.xy).rg;
    float repair=wear.r*wearPlace.w*(1.-circular);
    // Long bands of compacted aggregate wander with the wheel paths.
    // Reuse the mip-filtered scan for the grain within each band.
    float exposed=clamp(.5+2.5*grainContrast+1.8*grit,0.,1.);
    float burnish=max(polish*(.52+.48*exposed),.84*repair);
    float basin=wear.g+.13*burnish-.21*repair+.045*grit;
    float waterFilm=step(.5,weather)*smoothstep(.54,.76,basin);
    vec3 pavementColor=scan*(1.11+2.65*grainContrast+grit*1.06-.32*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,3.7-edgeInset+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.91,.98,1.08)*(1.+.62*(wear.g-.5));
    // Fine tar in the worn tracks and pale loose chips along the margins.
    // Reuse the filtered aggregate so streaks stay fixed to the road.
    float aggregate=smoothstep(.036,.21,grit+.45*grainContrast);
    float compacted=burnish*(1.-repair);
    pavementColor*=1.-.29*compacted+.14*(wear.g-.5);
    pavementColor+=vec3(.009,.014,.021)*compacted;
    pavementColor+=vec3(.068,.062,.051)*aggregate*(.28+fines)*(1.-repair);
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
    pavementColor=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder*(1.-kerb));
    float ditch=1.-smoothstep(.02,.46,edgeInset+.13*grit);
    pavementColor*=1.-ditch*(1.-kerb)*(.51-.24*wear.g);
    // A 15 cm drainage course between the paint and the raised kerb.
    // Match the kerbstone joints in survey coordinates. Fade subpixel
    // seams into the channel without another texture or geometry pass.
    if(kerb>0. && edgeInset<.19+.5*px){
      float d=edgeInset-.15+.013*grit+.009*(wear.g-.5);
      float channel=clamp(.5-d/px,0.,1.);
      float seal=clamp(.5+(.009-abs(d))/px,0.,min(1.,.018/px));
      float joint=abs(fract(station+.5)-.5);
      float mortar=clamp(.5+(.006-joint)/ringWidth,0.,min(1.,.012/ringWidth));
      float shade=1.-smoothstep(.0,.13,edgeInset);
      vec3 concrete=vec3(.26,.245,.22)*(.91+grit+.38*(wear.g-.5)-.42*mortar);
      pavementColor=mix(pavementColor,concrete,kerb*channel);
      pavementColor*=1.-kerb*(.76*shade+.62*seal);
      waterFilm=max(waterFilm,step(.5,weather)*kerb*channel*(.58+.34*wear.g));
    }
    ${color}=pavementColor;
  `;
}
