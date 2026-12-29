import * as T from "three";
import { uploadSpan } from "../instance-updates.js";
import { wheelRadius } from "../../sim/gearing.js";

// One unit is the angular distance between neighbouring spokes. Once
// more than half a period passes in a frame, a sharp pattern can appear
// to rotate backwards. Blend to its mean coverage before that happens.
export function spokeTravel(speed, interval, count) {
  return Math.min(
    0.5,
    Math.max(0, (speed * interval * count) / (2 * Math.PI * wheelRadius)),
  );
}

// Use the same wheel transform as the rim, including steering and roll.
// A ring avoids the singularity at the axle. A single pass draws both
// sides of all near wheels, with the opaque frame and tyres in depth.
// Race bikes submit the steered front wheel followed by the rear wheel.
// Standalone wheel previews can supply an independent speed per instance.
export function spokeLayer(low, wheelsPerBike = 1) {
  const capacity = 128;
  const geometry = new T.RingGeometry(0.05, 1, low ? 16 : 32).rotateY(
    Math.PI / 2,
  );
  const params = new T.InstancedBufferAttribute(
    new Float32Array((capacity / wheelsPerBike) * 3),
    3,
    false,
    wheelsPerBike,
  ).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute("spokeParams", params);
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      attribute vec3 spokeParams;
      varying vec2 wheel;
      varying vec2 spacing;
      varying vec2 sunlight;
      varying float rimRadius;
      void main(){
        vec3 point = position*spokeParams.x;
        wheel = point.yz;
        rimRadius=spokeParams.x;
        spacing = spokeParams.yz;
        // Transform the fixed sun into the rotating wheel's plane.
        vec3 sun = normalize(vec3(-20.,15.,14.));
        sunlight = vec2(dot(instanceMatrix[1].xyz,sun),dot(instanceMatrix[2].xyz,sun));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
      varying vec2 wheel;
      varying vec2 spacing;
      varying vec2 sunlight;
      varying float rimRadius;
      // Integral of a repeated interval centred on each integer.
      float integral(float x,float width){
        x+=.5*width;
        return floor(x)*width+min(fract(x),width);
      }
      void main(){
        float radius=max(length(wheel),.013);
        float frequency=spacing.x/6.28318530718;
        vec2 tangent=vec2(-wheel.y,wheel.x)/radius;
        vec2 dx=dFdx(wheel),dy=dFdy(wheel);
        float pixel=length(vec2(dot(tangent,dx),dot(tangent,dy)));
        float travel=spacing.y;
        // Account for the projected area of a round spoke when the
        // wheel is viewed obliquely. Limit the gain for edge-on views.
        float area=abs(dx.x*dy.y-dx.y*dy.x);
        float gain=clamp(pixel*inversesqrt(max(area,1.e-10)),1.,1.85);
        float width=min(.72,.00225*frequency*gain/radius);
        float span=max(.0001,length(vec2(pixel*frequency/radius,.65*travel)));
        float coverage=width;
        if(travel<.5 && span<1.){
          float phase=atan(wheel.y,wheel.x)*frequency;
          // Alternating leading and trailing spokes leave a 21 mm
          // hub flange on opposite tangents, meeting the regular rim holes.
          float offset=(asin(min(.98,.021/radius))-asin(.021/rimRadius))*frequency;
          vec2 pair=.5*vec2(phase+offset,phase-1.-offset);
          float h=.25*span;
          float pattern=(integral(pair.x+h,.5*width)-integral(pair.x-h,.5*width)
                         +integral(pair.y+h,.5*width)-integral(pair.y-h,.5*width))/(2.*h);
          float fade=max(smoothstep(.22,.50,travel),smoothstep(.53,1.,span));
          coverage=mix(pattern,width,fade);
        }
        float specular=pow(abs(dot(tangent,sunlight)),8.);
        vec3 alloy=mix(vec3(.006,.008,.012),vec3(.32,.36,.41),specular);
        gl_FragColor=vec4(alloy,clamp(coverage,0.,1.));
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, capacity);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.count = 0;
  let previous,
    interval = 1 / 60;
  function reset(time) {
    mesh.count = 0;
    if (previous == null || time < previous) interval = 1 / 60;
    else if (time > previous) interval = time - previous;
    previous = time;
  }
  function add(matrix, speed, carbon) {
    if (mesh.count % wheelsPerBike === 0) {
      const slot = mesh.count / wheelsPerBike;
      const count = carbon ? 24 : 20;
      const travel = Math.fround(spokeTravel(speed, interval, count));
      // Within one layer each spoke count identifies a single rim radius.
      if (params.getY(slot) !== count || params.getZ(slot) !== travel) {
        params.setXYZ(slot, carbon ? 0.289 : low ? 0.317 : 0.282, count, travel);
        uploadSpan(params, slot, slot + 1);
      }
    }
    mesh.setMatrixAt(mesh.count++, matrix);
  }
  function finish() {
    mesh.visible = mesh.count > 0;
    if (!mesh.visible) return;
    uploadSpan(mesh.instanceMatrix, 0, mesh.count);
  }
  return { mesh, reset, add, finish };
}
