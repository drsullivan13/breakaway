import { download, unpack } from "../packed.js";

// One sample per five metres, including both ends of the 65 km stage.
const samples = 13001;
const roadBytes = samples * 3 * Float32Array.BYTES_PER_ELEMENT;
const vergeBytes = samples * 6;

function route(road, verge, places) {
  if (
    road.byteLength !== roadBytes ||
    verge.byteLength !== vergeBytes ||
    !places.homes
  )
    throw Error("Incomplete stage route");
  return { road: new Float32Array(road), verge: new Int8Array(verge), places };
}

export function restoreRoute(buffer) {
  const end = roadBytes + vergeBytes;
  if (buffer.byteLength <= end) throw Error("Truncated stage route");
  const places = JSON.parse(
    new TextDecoder().decode(new Uint8Array(buffer, end)),
  );
  // Undo three delta passes on the bit patterns, never on floating-point
  // values. Each channel follows its own previous sample in the XYZ triples.
  const words = new Int32Array(buffer.slice(0, roadBytes));
  for (let pass = 0; pass < 3; pass++)
    for (let i = 3; i < words.length; i++) words[i] += words[i - 3];
  return route(words.buffer, buffer.slice(roadBytes, end), places);
}

export async function loadRoute() {
  if (typeof DecompressionStream === "function") {
    try {
      return restoreRoute(await unpack("route.pack"));
    } catch (error) {
      console.warn("Using original stage files", error);
    }
  }
  const [road, verge, places] = await Promise.all([
    download("road.bin").then((r) => r.arrayBuffer()),
    download("verge.bin").then((r) => r.arrayBuffer()),
    download("places.json").then((r) => r.json()),
  ]);
  return route(road, verge, places);
}

// A finish worker has its own module scope. Seed it before importing race.js
// so it can use the main race's read-only tables and compiled Blood module.
let prepared;
export function prepareFinish(stage) {
  prepared = stage;
}

export async function loadStage() {
  if (prepared) {
    const stage = prepared;
    prepared = undefined;
    return { ...stage, instance: await WebAssembly.instantiate(stage.module) };
  }
  const [route, physics] = await Promise.all([
    loadRoute(),
    fetch("physics.wasm")
      .then((r) => r.arrayBuffer())
      .then((bytes) => WebAssembly.instantiate(bytes)),
  ]);
  return { ...route, ...physics };
}
