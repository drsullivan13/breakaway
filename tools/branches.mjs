// Bake small sprays of foliage for the radial branch meshes. Keep all
// albedo and opacity sources outside the runtime download.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright-core";
const dir = "../scratch/branches";
fs.mkdirSync(dir, { recursive: true });
for (const [model, kinds] of Object.entries({
  fir_tree_01: ["twig_alpha", "twig_diff", "bark_diff"],
  tree_small_02: ["leaves_alpha", "leaves_diff", "Diffuse"],
})) {
  let info;
  const lookup = () =>
    (info ??= JSON.parse(
      execFileSync("curl", [
        "-fsSL",
        "https://api.polyhaven.com/files/" + model,
      ]),
    ));
  for (const kind of kinds) {
    const fmt = kind.endsWith("alpha") ? "png" : "jpg";
    const path = dir + "/" + model + "_" + kind + "." + fmt;
    if (!fs.existsSync(path))
      execFileSync("curl", [
        "-fsSL",
        lookup()[kind]["1k"][fmt].url,
        "-o",
        path,
      ]);
  }
}
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.route("**/branches/**", (r) =>
    r.fulfill({
      path: dir + "/" + new URL(r.request().url()).pathname.split("/").pop(),
    }),
  );
  await page.goto("http://localhost:3000/places.json");
  const result = await page.evaluate(async () => {
    let seed = 117;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const surface = (w, h = w) => {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      return canvas.getContext("2d", { willReadFrequently: true });
    };
    async function image(name) {
      const img = new Image();
      img.src = "/branches/" + name;
      await img.decode();
      return img;
    }
    async function cut(name) {
      const c = surface(1024);
      c.drawImage(await image(name + "_alpha.png"), 0, 0);
      const a = c.getImageData(0, 0, 1024, 1024).data;
      c.drawImage(await image(name + "_diff.jpg"), 0, 0);
      const rgba = c.getImageData(0, 0, 1024, 1024);
      for (let k = 0; k < a.length; k += 4) rgba.data[k + 3] = a[k];
      c.putImageData(rgba, 0, 0);
      return c.canvas;
    }
    const leaf = await cut("tree_small_02_leaves"),
      fir = await cut("fir_tree_01_twig");
    const atlas = surface(1024),
      c = surface(1024);
    const bark = await image("fir_tree_01_bark_diff.jpg");
    const birch = await image("tree_small_02_Diffuse.jpg");
    atlas.drawImage(bark, 512, 512, 256, 512);
    atlas.drawImage(birch, 768, 512, 256, 512);
    function stem(x, y, X, Y, w) {
      c.strokeStyle = "#514532";
      c.lineCap = "round";
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(X, Y);
      c.stroke();
    }
    function spray(source, sx, sy, w, h, x, y, size, rotation, brightness) {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      if (source === leaf) {
        c.beginPath();
        c.ellipse(
          0,
          ((-size * h) / w) * 0.5,
          size * 0.5,
          ((size * h) / w) * 0.5,
          -0.15,
          0,
          2 * Math.PI,
        );
        c.clip();
      }
      c.filter = "brightness(" + brightness + ")";
      c.drawImage(
        source,
        sx,
        sy,
        w,
        h,
        -size / 2,
        (-size * h) / w,
        size,
        (size * h) / w,
      );
      c.restore();
    }
    for (let variant = 0; variant < 3; variant++) {
      c.clearRect(0, 0, 1024, 1024);
      if (variant === 0) {
        for (let i = 0; i < 21; i++) {
          const t = i / 21,
            sign = i % 2 ? 1 : -1;
          const x = 510 + 13 * Math.sin(t * 8),
            y = 955 - t * 681;
          const extent = (0.67 + 0.32 * rand()) * (410 - 290 * t);
          stem(x, y, x + sign * extent * 0.69, y - 140, 8 * (1 - t) + 1);
          stem(x, y, x, y + 46, 12 * (1 - t) + 2);
          for (let j = 0; j < 6; j++)
            spray(
              fir,
              649,
              26,
              328,
              372,
              x + sign * extent * 0.11 * j,
              y - 24 * j,
              104 + rand() * 88,
              sign * (0.25 + rand() * 1.2),
              0.68 + rand() * 0.69,
            );
        }
      } else {
        const dense = variant === 2;
        const count = dense ? 30 : 21;
        for (let i = 0; i < count; i++) {
          const t = i / count,
            baseY = 930 - t * 617;
          const sign = i % 2 ? 1 : -1,
            extent =
              Math.sin((0.18 + 0.8 * t) * Math.PI) * (182 + rand() * 220);
          const endX = 512 + sign * extent,
            endY = baseY - 110 - rand() * 138;
          stem(510, baseY, 512, baseY + 46, 15 - 12 * t);
          stem(510, baseY, endX, endY, 7 - 4 * t);
          for (let j = 0; j < 6; j++) {
            const f = 0.08 + j * 0.16,
              X = 510 + (endX - 510) * f,
              Y = baseY + (endY - baseY) * f;
            const a = sign * (0.83 + rand() * 0.45) + (j % 2 ? 1 : -1) * 0.76;
            const r = 44 + rand() * 80;
            const u = X + Math.sin(a) * r,
              v = Y - Math.cos(a) * r;
            stem(X, Y, u, v, 3);
            for (let k = 1; k <= 5; k++) {
              const x = X + ((u - X) * k) / 5,
                y = Y + ((v - Y) * k) / 5;
              const size = (dense ? 26 : 21) + rand() * 28;
              spray(
                leaf,
                74,
                745,
                148,
                96,
                x,
                y,
                size,
                a + (k % 2 ? 1 : -1) * 0.85 + 1.57,
                0.48 + rand() * 0.83 + 0.32 * t + 0.2 * f,
              );
            }
          }
        }
      }
      atlas.drawImage(
        c.canvas,
        0,
        0,
        1024,
        1024,
        (variant % 2) * 512 + 10,
        Math.floor(variant / 2) * 512 + 10,
        492,
        492,
      );
    }
    return atlas.canvas.toDataURL().split(",")[1];
  });
  fs.writeFileSync("assets/textures/branches.png", Buffer.from(result, "base64"));
} finally {
  await browser.close();
}
execFileSync("node_modules/basisu/bin/linux/x64/basisu", [
  "-ktx2",
  "-mipmap",
  "-q",
  "210",
  "-output_path",
  "assets/textures",
  "-file",
  "assets/textures/branches.png",
]);
