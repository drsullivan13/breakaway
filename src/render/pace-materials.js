import { groundCover } from "./terrain/ground-cover.js";
import { roadSurface, pavementField } from "./road/road-surface.js";
import { chalk } from "./road/chalk.js";
import { canopyFragment, canopyVertex, canopyCoordinates } from "./terrain/canopy.js";
import * as T from "three";
import { climate } from "./effects.js";
import { fogDensity, mistRGB, stormDensity } from "./terrain/fog.js";

// Forward lighting for the low-power path. The road and roadside ribbon
// have a low frequency lighting gradient, so interpolate it across cells.
export function ribbon(map, road, stone = null, shade = null, cloudShade = { value: 0 }) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexColors: !road,
    defines: {
      ...(road ? { ASPHALT: 1 } : {}),
      ...(stone ? { GRASS: 1 } : {}),
      ...(map.isCompressedTexture ? { INVERT_T: 1 } : {}),
    },
    uniforms: {
      cloudShade,
      pavementField,
      chalkMap: chalk,
      forestShade: { value: shade },
      surface: { value: map },
      stoneMap: { value: stone },
      weather: climate,
    },
    vertexShader:
      (road ? canopyVertex : "") +
      `
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying vec3 bank;
    #endif
    uniform float weather, cloudShade;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      st=${road ? "vec2(uv.x,roadPlace.w)" : "uv"};
      ${road ? canopyCoordinates : ""}
      #ifdef INVERT_T
        st.y=1.-st.y;
      #endif
      vec3 n=normal.y<0.?-normal:normal;
      float light=max(0.,dot(n,normalize(vec3(-.6,.86,.58))));
      vec3 diffuse=vec3(.31,.38,.46)+light*vec3(1.10,.85,.61);
      #ifdef ASPHALT
        tint=diffuse*vec3(.56,.57,.59);
      #else
        diffuse*=color;
        #ifdef GRASS
          bank=vec3(smoothstep(1870.,2050.,position.y+95.*(1.-n.y)),position.y,-eye.z);
          float grade=clamp(.95+.18*dot(n,vec3(-.69,.52,.49)),.77,1.12);
          tint=grade*grade*color;
        #else
          tint=diffuse;
        #endif
      #endif
      tint*=mix(vec3(1.),vec3(.54,.65,.79),cloudShade);
      float d=weather<.5?${fogDensity[0]}:${stormDensity};
      haze=1.-exp(-d*d*dot(eye.xyz,eye.xyz));
    }`,
    fragmentShader:
      (road ? canopyFragment : stone ? groundCover : "") +
      `
    uniform sampler2D surface,stoneMap,pavementField;
    uniform float weather;
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying vec3 bank;
    #endif
    void main(){
      vec3 base;
      #ifdef ASPHALT
        ${road ? roadSurface("surface", "st", "base") : ""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=groundCover(surface,stoneMap,st,base*vec3(.72,.84,.67),bank.x,bank.y,bank.z);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${mistRGB}:vec3(.92,.91,.9),haze),1.);
    }`,
  });
}

// SphereGeometry already encodes longitude and latitude. Reuse them to
// avoid inverse trigonometric functions at every pixel, including on turns.
export function skyMaterial(clouds, mask = false) {
  return new T.ShaderMaterial({
    uniforms: { clouds: { value: clouds }, weather: climate },
    side: T.BackSide,
    depthWrite: false,
    vertexShader: `
     varying vec2 st;
     varying vec3 ray;
     void main(){
       ray=normalize(position);
       st=vec2(.25-uv.x,uv.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
    fragmentShader: `
     uniform sampler2D clouds; uniform float weather;
     varying vec2 st;
     varying vec3 ray;
     void main(){
       vec3 d=normalize(ray);
       vec3 c=texture2D(clouds,st).rgb;
       if(weather>.5){
         // Desaturate the panorama, retaining the changing cloud density.
         // A lower, brighter deck softens the contrast during snowfall.
         float light=dot(c,vec3(.24,.66,.10));
         vec3 cloud=vec3(.44,.50,.57)+.37*light;
         if(weather>1.5)cloud=mix(cloud,vec3(.86,.88,.91),.45);
         c=mix(${mistRGB},cloud,smoothstep(.015,.36,d.y));
       }else{
         float sun=max(0.,dot(d,normalize(vec3(-20.,15.,14.))));
         c=mix(vec3(.89,.89,.88),c,smoothstep(-.12,.28,d.y));
         c+=vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.);
       }
       gl_FragColor=vec4(c,${mask ? ".8" : "1."});
     }`,
  });
}
