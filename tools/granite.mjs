import fs from "node:fs";
import { MeshoptSimplifier as S } from "meshoptimizer";
await S.ready;
const name = "rock_moss_set_01",
  d = JSON.parse(fs.readFileSync("scans/" + name + ".gltf")),
  raw = fs.readFileSync("scans/" + name + ".bin");
function read(n, k) {
  const a = d.accessors[n],
    b = d.bufferViews[a.bufferView];
  const T =
    a.componentType === 5126
      ? Float32Array
      : a.componentType === 5123
        ? Uint16Array
        : Uint32Array;
  return new T(
    raw.buffer,
    raw.byteOffset + (b.byteOffset || 0) + (a.byteOffset || 0),
    a.count * k,
  );
}
let data = [];
for (const lod of [360, 64])
  for (const k of [0, 4, 5]) {
    const p = d.meshes[k].primitives[0],
      a = p.attributes,
      v = read(a.POSITION, 3),
      norm = read(a.NORMAL, 3),
      idx = new Uint32Array(read(p.indices, 1)),
      box = d.accessors[a.POSITION];
    // The shader projects granite in world space. Weld the photo UV
    // seams before decimation so they cannot consume the silhouette budget.
    const weld = S.generatePositionRemap(v, 3);
    for (let i = 0; i < idx.length; i++) idx[i] = weld[idx[i]];
    // Evaluate error in the normalized space used for instancing. Reduce
    // the weight of the buried underside without changing the final scan.
    const shape = v.map((x, i) => {
      const axis = i % 3;
      const h = 2 * (x - box.min[axis]) / (box.max[axis] - box.min[axis]) - 1;
      return axis === 1 && h < 0 ? 0.25 * h : h;
    });
    const [faces, err] = S.simplify(idx, shape, 3, lod * 3, 1, ["Permissive", "Prune"]);
    const [remap, n] = S.compactMesh(faces);
    console.log(k, n, faces.length / 3, err);
    // The browser views both arrays directly. Keep every scan aligned
    // to a 32-bit header and within the 16-bit element index range.
    if (n > 65535 || faces.length !== lod * 3 || faces.length % 2)
      throw Error("Unexpected granite mesh size");
    const verts = new Float32Array(n * 6);
    for (let i = 0; i < remap.length; i++)
      if (remap[i] < n) {
        const off = remap[i] * 6;
        for (let j = 0; j < 3; j++) {
          const scale = (box.max[j] - box.min[j]) * 0.5;
          verts[off + j] = (v[i * 3 + j] - box.min[j]) / scale - 1;
          verts[off + j + 3] = norm[i * 3 + j] * scale;
        }
      }
    data.push(
      Buffer.from(new Uint32Array([n, faces.length]).buffer),
      Buffer.from(verts.buffer),
      Buffer.from(new Uint16Array(faces).buffer),
    );
  }
fs.writeFileSync("../assets/stage/granite.bin", Buffer.concat(data));
