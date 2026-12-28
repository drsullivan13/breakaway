import { readFileSync } from "node:fs";

// Node tests run from the game root so relative URLs match the web server.
export async function fetchAsset(path) {
  return new Response(readFileSync(path));
}
