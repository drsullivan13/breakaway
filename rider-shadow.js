import { steeringRig } from "./steering.js";
import * as T from "three";

// A road-only silhouette. Both caster and receiver use the same orthographic
// light space so the tyre contacts stay fixed on climbs, descents and turns.
const size = 512,
  span = 16,
  maxRiders = 65,
  stride = 5;
const circle = Array.from({ length: 17 }, (_, i) => [
  Math.sin((i * Math.PI) / 8) * 0.331,
  Math.cos((i * Math.PI) / 8) * 0.331,
]);
export function shadowField(sun) {
  const normal = new T.Vector3(...sun).normalize();
  const across = new T.Vector3(normal.z, 0, -normal.x).normalize();
  const up = normal.clone().cross(across);
  const field = new T.Matrix4().makeBasis(across, up, normal).transpose();
  const data = new T.InstancedInterleavedBuffer(
    new Float32Array(maxRiders * 64 * stride),
    stride,
  );
  data.setUsage(T.DynamicDrawUsage);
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
  function bike(matrix, steer, body) {
    local.multiplyMatrices(field, matrix);
    bikeSegments(segment, steer, body);
  }
  return {
    field,
    reset,
    data,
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
  const geometry = new T.InstancedBufferGeometry();
  geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute(
    "ends",
    new T.InterleavedBufferAttribute(batch.data, 4, 0),
  );
  geometry.setAttribute(
    "radius",
    new T.InterleavedBufferAttribute(batch.data, 1, 4),
  );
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
    geometry.instanceCount = batch.count;
    batch.data.clearUpdateRanges();
    if (batch.count) batch.data.addUpdateRange(0, batch.count * stride);
    batch.data.needsUpdate = true;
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

const front = steeringRig(),
  startPoint = new T.Vector3(),
  endPoint = new T.Vector3();
function turnedSegment(segment, x, y, z, u, v, w, r) {
  const a = front.point(startPoint.set(x, y, z)),
    b = front.point(endPoint.set(u, v, w));
  segment(a.x, a.y, a.z, b.x, b.y, b.z, r);
}
export function bikeSegments(segment, steer, body) {
  front.turn(steer);
  for (const z of [-0.51, 0.51]) {
    for (let i = 1; i < circle.length; i++) {
      const [y, a] = circle[i - 1],
        [v, b] = circle[i];
      if (z < 0)
        turnedSegment(segment, 0, 0.344 + y, z + a, 0, 0.344 + v, z + b, 0.024);
      else segment(0, 0.344 + y, z + a, 0, 0.344 + v, z + b, 0.024);
    }
  }
  segment(0, 0.344, 0.51, 0, 0.32, 0.03, 0.021);
  segment(0, 0.344, 0.51, 0, 0.79, 0.13, 0.018);
  segment(0, 0.32, 0.03, 0, 0.98, 0.17, 0.026);
  segment(0, 0.32, 0.03, 0, 0.78, -0.4, 0.034);
  segment(0, 0.79, 0.13, 0, 0.79, -0.4, 0.024);
  segment(0, 0.344, -0.51, 0, 0.94, -0.37, 0.026);
  turnedSegment(segment, 0, 0.94, -0.37, 0, 0.95, -0.51, 0.019);
  turnedSegment(segment, -0.21, 0.95, -0.51, 0.21, 0.95, -0.51, 0.022);
  segment(
    body.sway,
    body.y - 0.04,
    body.z,
    body.sx,
    body.sy,
    body.sz,
    0.163,
    true,
  );
  segment(
    body.headX,
    body.sy + 0.11,
    body.sz - 0.06,
    body.headX,
    body.sy + 0.11,
    body.sz - 0.19,
    0.114,
    true,
  );
}
