import { terrainTiles } from "./terrain-tiles.js";
// Survey coordinates in metres, increasing east and south. Each neighbouring
// pair overlaps by 4000 m. The pair changes outside the visible detail radius.
const north = [7300, 7900, 9000, 9700, 9800, 10500, 10400, 10600];
export function createRidges(base, soft) {
  const { uniforms, slots, replace, fade } = terrainTiles(
    base,
    soft,
    "ridge",
    2,
    1024,
    1280,
  );
  return {
    uniforms,
    update(x, dt) {
      const first = Math.floor((x + 14.03 - 26400) / 4000);
      for (let i = first; i <= first + 1; i++) {
        const slot = slots[i & 1];
        const id = i >= 0 && i < north.length ? i : -1;
        if (slot.id !== id)
          void replace(
            slot,
            id,
            "ridges/" + id + ".jpg",
            22400 + 4000 * id,
            north[id],
          );
        fade(slot, dt * 2);
      }
    },
  };
}
export const ridgeShader = `
uniform sampler2D ridgeMap0,ridgeMap1;
uniform vec3 ridgeRect0,ridgeRect1;
vec3 ridgePhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7183.36,0.);
 vec2 size=vec2(8000.,10000.);
 // Take gradients before divergent branches. Scaling by 2^(-.5)
 // preserves the half-level mip bias on slanted terrain.
 vec2 dx=dFdx(p)*.70710678/size,dy=dFdy(p)*.70710678/size;
 float fade=1.-smoothstep(2450.,3900.,length(p-cameraPosition.xz));
 vec3 colour=base;
 if(fade>0.){
   vec2 a=p-ridgeRect0.xy,b=p-ridgeRect1.xy;
   vec2 ea=min(a,size-a),eb=min(b,size-b);
   vec2 w=smoothstep(vec2(0.),vec2(400.),vec2(min(ea.x,ea.y),min(eb.x,eb.y)))*vec2(ridgeRect0.z,ridgeRect1.z);
   float sum=w.x+w.y;
   if(sum>0.){
     vec3 detail=vec3(0.);
     if(w.x>0.)detail+=textureGrad(ridgeMap0,a/size,dx,dy).rgb*w.x;
     if(w.y>0.)detail+=textureGrad(ridgeMap1,b/size,dx,dy).rgb*w.y;
     detail/=sum;
     // The regional photo resolves about 14 m per texel. Recover local
     // contrast without changing hue or magnifying survey mismatches.
     vec3 luma=vec3(.213,.715,.072);
     float local=dot(detail,luma),regional=dot(base,luma);
     float contrast=clamp((local-regional)/(.045+regional),-.48,.62);
     detail*=1.+.58*contrast;
     colour=mix(base,detail,fade*min(1.,sum));
   }
 }
 // Restore contrast lost to haze in the aerial survey before applying
 // the atmosphere from the rider's viewpoint.
 float light=dot(colour,vec3(.213,.715,.072));
 vec3 natural=mix(vec3(light),colour,1.18);
 return max(vec3(.004),natural*(.79+min(.43,light*2.1))-vec3(.002,.003,.005));
}`;
