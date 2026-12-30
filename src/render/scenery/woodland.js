import { clearSlope } from "../terrain/hillside.js";
import { clearTree } from "../../stage/road-clearance.js";
import { at, direction, section, verge } from "../../race.js";

export const sunVector = [-20, 15, 14];
export const cols = 96,
  rows = 1024,
  sections = 407,
  span = 12;

// The game and the offline shadow bake must agree even when other roadside
// props change. Use a separate repeatable sequence per roadside station.
export function treeAt(s, side, surface) {
  // Stagger the town trees behind the barriers, with space for buildings
  // and spectators. Share the placement with the offline canopy bake.
  const town = s < 460;
  const id = section(s),
    cover = town ? 3 : verge[id + (side > 0 ? 2 : 0)];
  if (s >= 65000 || cover < 2 || (town && s % 8 !== (side < 0 ? 0 : 4))) return;
  let seed = (Math.imul(s + side, 0x9e3779b1) ^ 0xab1dd373) >>> 0;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  if (!town && verge[id + 5] === 1 && rand() > 0.3) return;
  const station = s + (rand() - 0.5) * 3.1;
  const course = direction(station),
    offset = side * (town ? 14 + rand() * 14 : 6.65 + rand() * 7.5);
  const x = at(station, 0) + offset * Math.cos(course);
  const z = at(station, 1) - offset * Math.sin(course);
  if (town ? !clearSlope(x, z, 5) : !clearTree(station, x, z)) return;
  const kind =
    cover === 4
      ? Math.floor(rand() * 2)
      : cover === 3
        ? 2 + Math.floor(rand() * 2)
        : Math.floor(rand() * 4);
  const height = 7.6 + rand() * 10.5;
  const width = height * ((kind < 2 ? 0.41 : 0.54) + 0.24 * rand());
  const turn = rand() * Math.PI;
  return {
    s: station,
    x,
    z,
    y: (surface(x, z) ?? at(station)) - 0.9,
    kind,
    height,
    width,
    turn,
    flip: rand() < 0.5 ? -1 : 1,
    light: 0.69 + rand() * 0.31,
    warmth: rand(),
  };
}
export function terrainHeight(data, map = new Map()) {
  for (let i = 0; i < data.length; i += 2403)
    map.set(data[i] * 1000 + data[i + 1], i + 2);
  return (x, z) => {
    const a = Math.floor(x / 192),
      b = Math.floor(z / 192);
    let i = map.get(1000 * a + b);
    if (i === undefined) return null;
    let u = (x - a * 192) / 4,
      v = (z - b * 192) / 4;
    i += Math.floor(u) + 49 * Math.floor(v);
    u %= 1;
    v %= 1;
    return (
      ((1 - v) * ((1 - u) * data[i] + u * data[i + 1]) +
        v * ((1 - u) * data[i + 49] + u * data[i + 50])) /
      20
    );
  };
}
