import {
  bikeSegments,
  segmentBuffer,
  segmentGeometry,
  uploadSegments,
} from "./rider-silhouette.js";
import * as T from "three";

// A road-only silhouette. Both caster and receiver use the same orthographic
// light space so the tyre contacts stay fixed on climbs, descents and turns.
const size = 512,
  span = 16,
  stride = 5;
export function shadowField(sun) {
  const normal = new T.Vector3(...sun).normalize();
  const across = new T.Vector3(normal.z, 0, -normal.x).normalize();
  const up = normal.clone().cross(across);
  const field = new T.Matrix4().makeBasis(across, up, normal).transpose();
  const data = segmentBuffer(stride);
  const local = new T.Matrix4(),
    m = local.elements;
  let count = 0;
  function reset(x, y, z) {
    count = 0;
    // Snap in sun space so the mask doesn't swim as the camera pans.
    const step = span / size;
    const snap = (a) =>
      -step * Math.round((a.x * x + a.y * y + a.z * z) / step);
    field.setPosition(snap(across), snap(up), 0);
  }
  function segment(x, y, z, u, v, w, r) {
    const a = data.array;
    let i = count++ * stride;
    a[i++] = m[0] * x + m[4] * y + m[8] * z + m[12];
    a[i++] = m[1] * x + m[5] * y + m[9] * z + m[13];
    a[i++] = m[0] * u + m[4] * v + m[8] * w + m[12];
    a[i++] = m[1] * u + m[5] * v + m[9] * w + m[13];
    a[i] = r;
  }
  function limb(a, b, r) {
    segment(a.x, a.y, a.z, b.x, b.y, b.z, r);
  }
  function begin(matrix) {
    local.multiplyMatrices(field, matrix);
  }
  function bike(matrix, front, body) {
    begin(matrix);
    bikeSegments(segment, front, body);
  }
  return {
    field,
    reset,
    data,
    begin,
    segment,
    bike,
    limb,
    get count() {
      return count;
    },
  };
}

export function riderShadows(sun) {
  const batch = shadowField(sun);
  const target = new T.WebGLRenderTarget(size, size, {
    format: T.RedFormat,
    depthBuffer: false,
  });
  const scene = new T.Scene(),
    camera = new T.Camera();
  scene.background = new T.Color(0);
  const geometry = segmentGeometry(batch.data, [
    ["ends", 4, 0],
    ["radius", 1, 4],
  ]);
  const material = new T.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    blending: T.CustomBlending,
    blendEquation: T.MaxEquation,
    blendSrc: T.OneFactor,
    blendDst: T.OneFactor,
    vertexShader: `
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2 / span},0.,1.);
      }`,
    fragmentShader: `
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  function render(renderer) {
    uploadSegments(geometry, batch);
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
  }
  function receive(road) {
    const previous = road.onBeforeCompile;
    const key = road.customProgramCacheKey();
    road.customProgramCacheKey = () => key + "-peloton";
    road.onBeforeCompile = function (shader, renderer) {
      previous.call(this, shader, renderer);
      shader.uniforms.riderMap = { value: target.texture };
      shader.uniforms.sunField = { value: batch.field };
      shader.vertexShader =
        "uniform mat4 sunField; varying vec2 sunUV;\n" +
        shader.vertexShader.replace(
          /void main\(\)\s*\{/,
          "void main() { sunUV=(sunField*vec4(position,1.)).xy/" +
            span +
            ".+vec2(.5);",
        );
      shader.fragmentShader =
        `
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      ` + shader.fragmentShader;
    };
  }
  return { batch, render, receive };
}
