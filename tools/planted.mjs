// World positions already occupied by the roadside and woodland passes.
import fs from "node:fs";
import "./node-stage.mjs";
const { treeAt, terrainHeight } = await import("../src/render/scenery/woodland.js");
const ground = terrainHeight(
  new Uint16Array(fs.readFileSync("assets/stage/near.bin").buffer),
);
const list = [];
for (let s = 0; s < 65000; s += 4)
  for (const side of [-1, 1]) {
    const t = treeAt(s, side, ground);
    if (t) list.push([t.x, t.z]);
  }
const f = fs.readFileSync("assets/stage/groves.bin");
for (let i = 0; i < f.length;) {
  const x = f.readUInt16LE(i) * 192,
    z = f.readUInt16LE(i + 2) * 192,
    n = f.readUInt16LE(i + 4);
  i += 6;
  for (let j = 0; j < n; j++, i += 3) list.push([x + f[i], z + f[i + 1]]);
}
process.stdout.write(JSON.stringify(list));
