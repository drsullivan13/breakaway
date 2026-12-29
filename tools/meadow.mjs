import { chromium } from "playwright-core";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage();
  page.on("console", (m) => console.log(m.text().slice(0, 140)));
  for (const file of ["three.module.js", "three.core.js"]) {
    const path = "node_modules/three/build/" + file;
    await page.route("**/" + path, (route) =>
      route.fulfill({ path: "../" + path, contentType: "text/javascript" }),
    );
  }
  await page.route("**/scans/**", (r) =>
    r.fulfill({ path: "." + new URL(r.request().url()).pathname }),
  );
  await page.goto("http://localhost:3000/places.json");
  const png = await page.evaluate(async () => {
    const T = await import("/node_modules/three/build/three.module.js");
    const renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(2048, 768);
    const camera = new T.OrthographicCamera(-1, 1, 1.42, -0.08, 0.1, 30);
    camera.position.z = 4;
    const loader = new T.TextureLoader();
    let seed = 17;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const models = await Promise.all(
      [
        "grass_medium_01",
        "grass_medium_02",
        "fern_02",
        "nettle_plant",
        "flower_heliophila",
        "flower_stinkkruid",
        "weed_plant_02",
      ].map(async (name) => {
        const data = await (await fetch("/scans/" + name + ".gltf")).json();
        const raw = await (
          await fetch("/scans/" + name + ".bin")
        ).arrayBuffer();
        const map = await loader.loadAsync(
            "/scans/textures/" + name + "_diff_1k.jpg",
          ),
          alphaMap = await loader.loadAsync(
            "/scans/textures/" + name + "_alpha_1k.png",
          );
        map.flipY = alphaMap.flipY = false;
        map.colorSpace = T.SRGBColorSpace;
        function read(index, size) {
          const a = data.accessors[index],
            v = data.bufferViews[a.bufferView],
            ty =
              a.componentType === 5126
                ? Float32Array
                : a.componentType === 5125
                  ? Uint32Array
                  : Uint16Array;
          return new T.BufferAttribute(
            new ty(
              raw,
              (v.byteOffset || 0) + (a.byteOffset || 0),
              a.count * size,
            ),
            size,
          );
        }
        return data.meshes.map((m) => {
          const p = m.primitives[0],
            g = new T.BufferGeometry();
          g.setAttribute("position", read(p.attributes.POSITION, 3));
          g.setAttribute("normal", read(p.attributes.NORMAL, 3));
          g.setAttribute("uv", read(p.attributes.TEXCOORD_0, 2));
          g.setIndex(read(p.indices, 1));
          g.computeBoundingBox();
          const box = g.boundingBox,
            dim = box.getSize(new T.Vector3()),
            center = box.getCenter(new T.Vector3());
          g.translate(-center.x, -box.min.y, -center.z);
          const scale = 1 / Math.max(dim.y, dim.x * 0.54, dim.z * 0.54);
          g.scale(scale, scale, scale);
          const col = [];
          for (let i = 0; i < g.attributes.position.count; i++) {
            let h = g.attributes.position.getY(i);
            let v = 0.22 + Math.min(1, h * 1.4);
            col.push(v, v, v);
          }
          g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
          return new T.Mesh(
            g,
            new T.MeshLambertMaterial({
              map,
              alphaMap,
              alphaTest: 0.32,
              side: T.DoubleSide,
              vertexColors: true,
            }),
          );
        });
      }),
    );
    for (let k = 0; k < 8; k++) {
      const scene = new T.Scene();
      scene.add(new T.HemisphereLight(0xfffaff, 0xb6ad85, 2.2));
      const lamp = new T.DirectionalLight(0xffefc4, 2.5);
      lamp.position.set(-3, 5, 2);
      scene.add(lamp);
      function plant(id, x, scale, z) {
        let l = models[id],
          m = l[Math.floor(rand() * l.length)].clone();
        m.rotation.y = rand() * 6.28;
        m.scale.setScalar(scale);
        m.position.set(x, 0.02, z);
        scene.add(m);
      }
      for (let j = 0; j < 24; j++) {
        let x = (rand() - 0.5) * 1.54;
        plant(
          k % 2,
          x,
          (0.42 + rand() * 0.58) * (1 - 0.64 * Math.abs(x)),
          rand() * 0.33 - 0.5,
        );
      }
      for (let j = 0; j < 6; j++) {
        let x = (rand() - 0.5) * 0.86;
        plant(
          [0, 1, 2, 3, 4, 5, 6, 2][k],
          x,
          (0.92 + rand() * 0.4) * (1 - 0.66 * Math.abs(x)),
          0.2 * rand(),
        );
      }
      for (let j = 0; j < 12; j++)
        plant(1, (rand() - 0.5) * 1.52, 0.2 + rand() * 0.22, 0.4);
      renderer.setScissorTest(true);
      renderer.setScissor((k % 4) * 512, k < 4 ? 384 : 0, 512, 384);
      renderer.setViewport((k % 4) * 512, k < 4 ? 384 : 0, 512, 384);
      renderer.render(scene, camera);
    }
    return renderer.domElement.toDataURL().split(",")[1];
  });
  fs.writeFileSync("../assets/textures/meadow.png", Buffer.from(png, "base64"));
} finally {
  await b.close();
}
