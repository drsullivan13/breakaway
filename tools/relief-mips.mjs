import { readFileSync, writeFileSync } from "node:fs";
import { reliefMips } from "./relief-mips.js";
for (const name of ["woodlight", "crags", "pasture"]) {
  const data = readFileSync("assets/stage/" + name + ".bin");
  const channels = name === "pasture" ? 2 : 1;
  if (data.length !== 512 * 512 * channels)
    throw Error("Unexpected dimensions for " + name);
  const levels = reliefMips(data, 512, channels, name === "woodlight");
  writeFileSync(
    "dist/" + name + ".mip",
    Buffer.concat(levels.map((level) => level.data)),
  );
}
