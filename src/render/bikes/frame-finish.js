import { skyReflection } from "../sky-reflection.js";
import * as T from "three";

// One mask shared by the two close bikes. Keep the lettering on the tube
// surface so there are no extra decals to sort, shadow or depth-bias.
function lettering() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.font = "italic 900 56px sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  const name = "V E L O C E";
  ctx.translate(256, 34);
  ctx.scale(480 / ctx.measureText(name).width, 1);
  ctx.fillText(name, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 2;
  return map;
}

export function frameFinish(materials, sky, weather) {
  const logo = lettering();
  for (const m of [materials.carbonFrame, materials.rivalFrame]) {
    const prior = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + "-enamel";
    m.onBeforeCompile = function (shader, renderer) {
      prior.call(this, shader, renderer);
      shader.uniforms.bikeInk = { value: logo };
      const attr = shader.vertexShader.includes("attribute float teamPaint;")
        ? ""
        : "attribute float teamPaint;";
      shader.vertexShader =
        attr +
        "\nvarying vec4 bikeLocal;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      bikeLocal=vec4(position,teamPaint);
    `,
        );
      shader.fragmentShader =
        `
      varying vec4 bikeLocal;
      uniform sampler2D bikeInk;
    ` +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      vec2 tube=bikeLocal.yz-vec2(.32,.03);
      vec2 axis=normalize(vec2(.392,-.472));
      float along=dot(tube,axis);
      float across=dot(tube,vec2(-axis.y,axis.x));
      vec2 printUV=vec2(along-.319,across)/vec2(.424,.057);
      printUV.x*=sign(bikeLocal.x);
      float label=texture2D(bikeInk,printUV+.5).a;
      float base=bikeLocal.w;
      float front=step(-.12,bikeLocal.z);
      float stay=step(.19,bikeLocal.z);
      float stripeY=bikeLocal.y+abs(bikeLocal.x)*.56;
      float stripe=abs(stripeY-mix(.53,.475,stay));
      float aa=max(.001,fwidth(stripe)*.55);
      float band=1.-smoothstep(.036-aa,.036+aa,stripe);
      float pin=1.-smoothstep(.008-aa,.008+aa,abs(stripe-.058));
      float blade=max(stay,(1.-front)*step(.43,-bikeLocal.z)*step(.076,abs(across)));
      float ink=max(label,blade*max(band,pin));
      vec3 printColor=mix(vec3(.94,.95,.99),vec3(.006,.01,.019),smoothstep(.08,.21,dot(diffuseColor.rgb,vec3(.21,.72,.07))));
      diffuseColor.rgb=mix(diffuseColor.rgb,printColor,base*ink);
    `,
        );
    };
    skyReflection(
      m,
      sky,
      weather,
      `
      // Skip the panorama on the saddle, bars and drivetrain. The
      // lacquer reflects dark ground, a narrow horizon and open sky.
      if(base>.5){
        vec3 eye=normalize(vViewPosition);
        vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
        vec3 environment=vec3(.034,.038,.047);
        if(rayBike.y>0.)
          environment=mix(environment,reflectedSky(rayBike,2.8)*1.8,smoothstep(.0,.18,rayBike.y));
        float edge=1.-clamp(dot(normal,eye),0.,1.);
        float rim=edge*edge;
        float gloss=.125+.55*rim*rim+.06*min(stageWeather,1.);
        float horizon=1.-smoothstep(.0,.12,abs(rayBike.y-.04));
        outgoingLight=mix(outgoingLight,environment,gloss)+horizon*vec3(.09,.11,.13);
      }
    `,
    );
  }
}
