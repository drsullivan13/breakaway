import { canopyLighting } from "../terrain/canopy.js";
import * as T from "three";
import { at, direction, roadSlope } from "../../race.js";
import { span, sunVector } from "../scenery/woodland.js";

// Invert the local road frame along sunlight rays. The first two coordinates
// stay constant at every point on a ray, even on a steep climb.
export function sunFrame(s, matrix = new T.Matrix4()) {
  const d = direction(s),
    c = Math.cos(d),
    t = Math.sin(d);
  const [x, y, z] = sunVector;
  return matrix
    .set(
      c,
      -t,
      x,
      at(s, 0),
      0,
      roadSlope(s),
      y,
      at(s),
      -t,
      -c,
      z,
      at(s, 1),
      0,
      0,
      0,
      1,
    )
    .invert();
}

export function riderLight(texture, low) {
  const frame = new T.Matrix4(),
    point = new T.Vector3();
  const offsets = new Float32Array(18);
  const uniforms = {
    leafProjection: { value: frame },
    leafMap: { value: texture },
    leafCentre: { value: 0 },
    leafStrength: { value: 0 },
    leafOffsets: { value: offsets },
  };
  function update(s, weather) {
    sunFrame(s, frame);
    uniforms.leafCentre.value = s;
    uniforms.leafStrength.value = weather ? 0.31 : 0.89;
    // Correct the linear projection along the bend with nine road samples.
    if (!low)
      for (let i = 0; i < 9; i++) {
        const delta = (i - 4) * 4,
          k = s + delta;
        if (k < 0 || k > 65000) {
          offsets[i * 2] = offsets[i * 2 + 1] = 0;
          continue;
        }
        point.set(at(k, 0), at(k), at(k, 1)).applyMatrix4(frame);
        offsets[i * 2] = point.x;
        offsets[i * 2 + 1] = point.y - delta;
      }
  }
  const installed = new WeakSet();
  function attach(material) {
    if (
      installed.has(material) ||
      !material ||
      !(
        material.isMeshStandardMaterial ||
        material.isMeshLambertMaterial ||
        material.isMeshPhongMaterial
      )
    )
      return;
    installed.add(material);
    const previous = material.onBeforeCompile,
      key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + (low ? "-leaf-fast" : "-leaf");
    material.onBeforeCompile = function (shader, renderer) {
      previous.call(this, shader, renderer);
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader =
        `
        uniform mat4 leafProjection;
        uniform float leafCentre;
        varying vec3 leafCoords;
        ${low ? "" : "uniform vec2 leafOffsets[9];"}
      ` +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
        #include <project_vertex>
        vec3 leafWorld=mvPosition.xyz*mat3(viewMatrix)+cameraPosition;
        vec2 roadXY=(leafProjection*vec4(leafWorld,1.)).xy;
        ${
          low
            ? ""
            : `
          float leafIndex=clamp(4.+roadXY.y*.25,0.,7.999);
          int li=int(leafIndex);
          roadXY-=mix(leafOffsets[li],leafOffsets[li+1],fract(leafIndex));
        `
        }
        leafCoords=vec3(.5+roadXY.x/${span}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${low ? "5.,10." : "9.,15."},abs(roadXY.y)));
      `,
        );
      // The shadow map already darkens self-shadowed surfaces. Combine
      // visibility with min so the canopy cannot darken those twice.
      shader.fragmentShader =
        `
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      ` +
        shader.fragmentShader.replace(
          "#include <lights_fragment_begin>",
          `
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${low ? "1.35" : "0.95"}).r;
        ${canopyLighting}
      `,
        );
    };
  }
  return { attach, update };
}
