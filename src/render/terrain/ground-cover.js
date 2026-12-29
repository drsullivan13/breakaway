// The shoulder and the terrain share a world-space nine-metre tile.
// Below the alpine transition, spend the unused stone lookup on a
// second, rotated turf scale. Keep gradients outside the branch so
// adjacent pixels can take different paths without corrupting mip levels.
export const groundCover = `
vec3 groundCover(sampler2D turf, sampler2D rock, vec2 uv, vec3 base, float stone, float altitude, float depth){
  vec2 dx=dFdx(uv), dy=dFdy(uv);
  if(stone>0.)return mix(base,textureGrad(rock,uv,dx,dy).rgb,stone);
  if(depth>=36. || altitude>=1650.)return base;
  float weight=(1.-smoothstep(1450.,1650.,altitude))*(1.-smoothstep(10.,36.,depth));
  const mat2 turn=mat2(2.73,1.81,-1.81,2.73);
  float grain=textureGrad(turf,turn*uv,turn*dx*.68,turn*dy*.68).g;
  // Centre the modulation on the linear green mean of the grass scan.
  vec3 detail=clamp(1.+(grain-.23)*vec3(3.5,2.65,4.2),.44,1.72);
  return base*mix(vec3(1.),detail,weight);
}
`;
