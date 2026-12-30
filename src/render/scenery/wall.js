import * as T from "three";
import { paneMask } from "./facade.js";
import { climate } from "../effects.js";

export function villageWall(map, grain, low) {
  const size = low ? 64 : 128;
  const panes = new T.DataTexture(
    paneMask(size),
    size * 3,
    size * 3,
    T.RedFormat,
  );
  panes.magFilter = T.LinearFilter;
  panes.minFilter = T.LinearMipmapLinearFilter;
  panes.generateMipmaps = panes.needsUpdate = true;
  const wall = new T.MeshLambertMaterial({
    map,
    side: T.DoubleSide,
    vertexColors: true,
  });
  wall.onBeforeCompile = (shader) => {
    shader.uniforms.wallPanes = { value: panes };
    shader.uniforms.wallWeather = climate;
    if (!low) shader.uniforms.wallGrain = { value: grain };
    shader.vertexShader =
      "varying vec2 facadeUV;\n" +
      shader.vertexShader.replace(
        "#include <uv_vertex>",
        "#include <uv_vertex>\n facadeUV=uv;",
      );
    // Use the untransformed UV for the mask on both JPEG and KTX2.
    // Project plaster in metres rather than repeating it with each window.
    shader.fragmentShader =
      `
      varying vec2 facadeUV;
      uniform sampler2D wallPanes, wallGrain;
      uniform float wallWeather;
    ` +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      vec3 wallN=transformDirectionByInverseViewMatrix(normal,viewMatrix);
      vec3 viewDir=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-viewDir,normal),viewMatrix);
      float panes=texture2D(wallPanes,facadeUV).r;
      float facing=clamp(dot(normal,viewDir),0.,1.);
      float glint=1.-facing;
      float vertical=1.-smoothstep(.1,.4,abs(wallN.y));
      panes*=vertical*(1.-smoothstep(.19,.53,diffuseColor.g));
      ${
        low
          ? ""
          : `
        vec3 world=cameraPosition-vViewPosition*mat3(viewMatrix);
        vec2 uvStone=vec2(dot(world.xz,vec2(-wallN.z,wallN.x)),world.y);
        float stone=texture2D(wallGrain,uvStone/4.8).g;
        float mortar=clamp((stone-.08)*3.6,-.22,.26);
        outgoingLight*=1.+mortar*(1.-panes)*vertical;
      `
      }
      vec3 sky=mix(vec3(.29,.49,.78),vec3(.57,.64,.71),min(wallWeather,1.));
      vec3 glass=mix(vec3(.028,.043,.031),sky,smoothstep(.02,.29,ray.y));
      float frame=smoothstep(.0,.16,panes);
      outgoingLight=mix(outgoingLight,glass,frame*panes*(.21+.51*glint*glint));
      #include <opaque_fragment>
    `,
      );
  };
  wall.customProgramCacheKey = () => (low ? "window" : "window-plaster");
  return wall;
}
