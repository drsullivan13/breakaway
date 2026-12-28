import { readFileSync, readdirSync } from "node:fs";

// Historical comparisons use today's renderer dependencies. Resolve the
// old flat imports only for supplied snapshots, never for the live build.
export function viewSource(previous) {
  const source = readFileSync(previous ?? "view.js", "utf8");
  if (!previous) return source;
  const moved = new Map();
  for (const dir of ["render/riders", "render/bikes"])
    for (const file of readdirSync(dir)) moved.set(file, dir);
  return source.replace(
    /(from\s+["'])\.\/([\w-]+\.js)(["'])/g,
    (path, start, file, end) => {
      const dir = moved.get(file);
      return dir ? `${start}./${dir}/${file}${end}` : path;
    },
  );
}
