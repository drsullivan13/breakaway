import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { restoreRoute } from "../stage-route.js";

const road = readFileSync("road.bin");
const verge = readFileSync("verge.bin");
const places = readFileSync("places.json");
const encoded = Buffer.concat([road, verge, places]);
const words = new Int32Array(
  encoded.buffer,
  encoded.byteOffset,
  road.length / 4,
);
for (let pass = 0; pass < 3; pass++)
  for (let i = words.length - 1; i >= 3; i--) words[i] -= words[i - 3];
const packed = gzipSync(encoded, { level: 9 });
const decoded = restoreRoute(Uint8Array.from(gunzipSync(packed)).buffer);
assert(road.equals(Buffer.from(decoded.road.buffer)));
assert(verge.equals(Buffer.from(decoded.verge.buffer)));
assert.deepEqual(decoded.places, JSON.parse(places));
writeFileSync("route.pack", packed);
console.log("route", encoded.length, packed.length);
