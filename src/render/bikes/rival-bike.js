import * as T from "three";
import { gears } from "../../sim/gearing.js";

// Reserve one bike for the rider nearest the camera. Hold the current
// choice over small changes in line or distance.
export function bikeSelection() {
  let previous = -1;
  return (visible, p, sense, shoulder, selected, view) => {
    let best = Infinity,
      id = -1;
    for (const q of visible) {
      if (q === p || !selected[q.id]) continue;
      const gap = (view ? view.gaps[q.id] : q.s - p.s) * sense;
      if (gap > 3.3 + (previous === q.id ? 0.4 : 0)) continue;
      const dx = q.x - p.x - shoulder * 0.68;
      const score =
        gap +
        (view ? view.bike[q.id] : 0.27 * dx * dx) -
        (previous === q.id ? 0.62 : 0);
      if (score < best) {
        best = score;
        id = q.id;
      }
    }
    previous = id;
    return id;
  };
}

// The extra frame has one mutable tail for the cage and chain. The regular
// bike keeps its own gear, while both use the same cached shift layouts.
export function rivalBike(g, m, first, variants, original) {
  const source = g.carbonFrame,
    frame = new T.BufferGeometry();
  const chains = gears.map((_, i) => g.driveChain.userData.select(i));
  chains.push(g.driveChain);
  const count = source.attributes.position.count;
  const capacity =
    count + Math.max(...chains.map((c) => c.attributes.position.count));
  const attrs = ["position", "normal"];
  for (const name of [...attrs, "color"]) {
    const data = new Float32Array(capacity * 3);
    data.set(source.attributes[name].array);
    frame.setAttribute(name, new T.BufferAttribute(data, 3));
  }
  const col = frame.attributes.color;
  const mask = new Uint8Array(capacity);
  mask.set(source.attributes.teamPaint.array);
  frame.setAttribute("teamPaint", new T.BufferAttribute(mask, 1));
  for (let i = count; i < capacity; i++) col.setXYZ(i, 0.37, 0.4, 0.45);
  const base = source.index.count;
  const indices = new Uint16Array(
    base + Math.max(...chains.map((c) => c.index.count)),
  );
  indices.set(source.index.array);
  frame.setIndex(new T.BufferAttribute(indices, 1));
  frame.userData.shadowIndices = base;
  let last = -1;
  frame.userData.setGear = (gear) => {
    const key = gears[gear] ? gear : gears.length;
    if (last === key) return;
    last = key;
    const chain = chains[key],
      cage = variants[key] ?? original;
    for (let i = 0; i < attrs.length; i++) {
      const name = attrs[i],
        target = frame.attributes[name];
      target.array.set(cage[i], first * 3);
      target.array.set(chain.attributes[name].array, count * 3);
      target.clearUpdateRanges();
      target.addUpdateRange(first * 3, (capacity - first) * 3);
      target.needsUpdate = true;
    }
    for (let i = 0; i < chain.index.count; i++)
      indices[base + i] = count + chain.index.array[i];
    frame.index.clearUpdateRanges();
    frame.index.addUpdateRange(base, chain.index.count);
    frame.index.needsUpdate = true;
    frame.setDrawRange(0, base + chain.index.count);
  };
  frame.userData.setGear();
  g.rivalFrame = frame;
  m.rivalFrame = teamFinish(m.carbonFrame);
}

// Share rims between riders without tinting the tyres or alloy spokes.
export function teamFinish(material) {
  const finish = material.clone();
  finish.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "attribute float teamPaint;\n" +
      shader.vertexShader.replace(
        "#include <normal_vertex>",
        `
      #include <normal_vertex>
      // The cylindrical tubes face a dark road below and open sky above.
      // Shade once at each vertex, including the lower-detail pack bikes.
      float upBike = dot(normalize(transformedNormal), viewMatrix[1].xyz);
      vec3 enamel = instanceColor.rgb * mix(vec3(.51,.48,.47),vec3(1.13,1.18,1.27), .5+.5*upBike);
      vColor.rgb = mix(color.rgb, enamel, teamPaint);
    `,
      );
  };
  return finish;
}
