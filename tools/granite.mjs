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
  for (const k of [0, 3, 5]) {
    const p = d.meshes[k].primitives[0],
      a = p.attributes,
      v = read(a.POSITION, 3),
      uv = read(a.TEXCOORD_0, 2),
      norm = read(a.NORMAL, 3),
      idx = new Uint32Array(read(p.indices, 1)),
      box = d.accessors[a.POSITION];
    const [faces, err] = S.simplifyWithAttributes(
      idx,
      v,
      3,
      uv,
      2,
      [0.15, 0.15],
      null,
      lod * 3,
      1,
      ["Permissive", "Prune"],
    );
    const [remap, n] = S.compactMesh(faces);
    console.log(k, n, faces.length / 3, err);
    let verts = new Float32Array(n * 8);
    for (let i = 0; i < remap.length; i++)
      if (remap[i] < n) {
        const off = remap[i] * 8;
        for (let j = 0; j < 3; j++) {
          const scale = (box.max[j] - box.min[j]) * 0.5;
          verts[off + j] = (v[i * 3 + j] - box.min[j]) / scale - 1;
          verts[off + j + 3] = norm[i * 3 + j] * scale;
        }
        verts[off + 6] = uv[i * 2];
        verts[off + 7] = 1 - uv[i * 2 + 1];
      }
    data.push(
      Buffer.from(new Uint32Array([n, faces.length]).buffer),
      Buffer.from(verts.buffer),
      Buffer.from(faces.buffer),
    );
  }
fs.writeFileSync("../granite.bin", Buffer.concat(data));
