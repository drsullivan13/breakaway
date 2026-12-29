import { readFileSync, readdirSync } from "node:fs";
import { basename } from "node:path";

// Resolve historic, flat imports against today's renderer for comparison runs.
export function viewSource(previous) {
  const source = readFileSync(previous ?? "src/view.js", "utf8");
  if (!previous) return source;
  const files = new Map(
    readdirSync("src", { recursive: true }).map((file) => [
      basename(file),
      file,
    ]),
  );
  return source.replace(
    /(from\s+["'])\.\/([\w-]+\.js)(["'])/g,
    (_, start, file, end) => start + "./" + (files.get(file) ?? file) + end,
  );
}
