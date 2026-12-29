// Share the stage panorama and live weather with existing material passes.
// Explicit mip levels keep small curved highlights stable as a rider turns.
export function skyReflection(material, sky, weather, finish) {
  const prior = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + finish;
  material.onBeforeCompile = function (shader, renderer) {
    prior.call(this, shader, renderer);
    shader.uniforms.stageSky = { value: sky };
    shader.uniforms.stageWeather = weather;
    shader.fragmentShader =
      `
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    ` +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        finish + "\n#include <opaque_fragment>",
      );
  };
}
