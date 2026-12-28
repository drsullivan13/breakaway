// Offline inspection of the race rider from the crank side. The camera,
// studio floor and light frustum only exist in this test bundle.
import fs from "node:fs";
import { build } from "esbuild";
import { launchBrowser } from "./browser.mjs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { driveRatio } from "../render/bikes/drivetrain.js";
const climb = process.argv.includes("--climb");
const shifts = process.argv.includes("--shifts");
const drive = shifts || process.argv.includes("--drive");
const frames = climb ? 108 : drive ? 120 : 48;
const out = climb
  ? "../scratch/weight"
  : shifts
    ? "../scratch/gears"
    : drive
      ? "../scratch/drive"
      : "../scratch/crank";
fs.mkdirSync(out, { recursive: true });
const source = fs.readFileSync("view.js", "utf8").replace(
  "    renderer.render(scene, cam);",
  `
    place(s,p.x);
    if(!scene.userData.floor){
      const floor=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshStandardMaterial({color:0x687686,roughness:.9}));
      floor.receiveShadow=true;
      // The studio adds a moving floor and its own fill light.
      scene.matrixWorldAutoUpdate=true;
      scene.add(floor);
      scene.userData.floor=floor;
      scene.background=new T.Color(0x344356);
      scene.fog=new T.FogExp2(0x344356,.055);
      const fill=new T.DirectionalLight(0xfff7ed,1.8);
      fill.position.set(2,1,.5).applyQuaternion(base.quaternion);scene.add(fill);
      Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2});
      sun.shadow.camera.updateProjectionMatrix();
      sun.shadow.normalBias=.002;
    }
    const floor=scene.userData.floor;
    floor.position.copy(base.position);
    floor.quaternion.copy(base.quaternion);
    floor.rotateX(-Math.PI/2);
    for(const child of scene.children)
       child.visible=child===bikes || child===bikes.spokes.mesh || child===legs.mesh || child===arms.mesh || child===floor || !!child.isLight || child===sun.target;
    const a=window.angle;
    cam.position.set(3.8*Math.cos(a),1.14,3.8*Math.sin(a)).applyMatrix4(base.matrix);
    cam.up.set(0,1,0).applyQuaternion(base.quaternion);
    cam.lookAt(new V(0,.855,0).applyMatrix4(base.matrix));
    if(window.zoom){
      const u=window.zoom;
      cam.lookAt(new V(0,.855-.481*u,.219*u).applyMatrix4(base.matrix));
    }
    cam.fov=29-17*(window.zoom||0);cam.updateProjectionMatrix();
    renderer.render(scene,cam);`,
);
const bundle = await build({
  stdin: { contents: source, resolveDir: process.cwd() },
  bundle: true,
  write: false,
  external: ["./race.js"],
  format: "esm",
});
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 840, height: 600 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 450));
  });
  await page.route("**/engine.js", (r) =>
    r.fulfill({
      body: bundle.outputFiles[0].text,
      contentType: "text/javascript",
    }),
  );
  await page.goto("http://localhost:3000");
  await page.evaluate(
    async ({ drive, driveRatio, shifts, climb }) => {
      const { create } = await import("../engine.js"),
        { race } = await import("../race.js");
      const { advanceCranks, ridingStance } =
        await import("../cycling-motion.js");
      const { gears } = await import("../gearing.js");
      const screen = document.createElement("canvas");
      const ctx = screen.getContext("2d");
      let previous = 0;
      const r = race();
      r.group.splice(1);
      r.p.s = 7000;
      r.p.v = 7;
      const draw = await create("high", 7000);
      window.angle = 0;
      draw(r, 1, false);
      window.snap = (i) => {
        window.angle = 0.3 + 0.67 * Math.sin((i * Math.PI) / 48);
        r.p.phase = (i * Math.PI) / 8;
        r.p.s = 7000 + r.p.phase * driveRatio * 0.344;
        r.time = i / 24;
        if (drive) {
          // 90 rpm at one third speed. After 1.25 turns the feet are level.
          const angle = (i * Math.PI) / 30;
          r.p.phase = Math.min(angle, Math.PI * 2.5);
          r.p.s = 7000 + angle * driveRatio * 0.344;
          r.p.watts = i < 75 ? 310 : 0;
          r.p.drive = Math.min(1, Math.max(0, (85 - i) / 10));
          r.time = i / 90;
          window.angle = 0.15 + 0.21 * Math.cos((i * Math.PI) / 119);
          window.zoom = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, i / 62));
        }
        if (shifts) {
          // Four controlled road speeds exercise automatic shifts, including
          // both front rings. Keep the rider and camera in one local frame.
          const v = [3.6, 5.7, 9.6, 14.6][Math.floor(i / 30)];
          r.time = i / 60;
          r.p.v = v;
          r.p.watts = 310;
          r.p.drive = 1;
          r.p.phase = previous;
          r.p.s = 7000;
          advanceCranks(r.p, 1 / 60, 0, 0);
          previous = r.p.phase;
          window.zoom = 0.95;
          window.angle = 0.22 + 0.14 * Math.cos((i * Math.PI) / 119);
        }
        if (climb) {
          r.p.s = 7000;
          r.p.v = 5.6;
          r.p.phase = previous;
          r.p.watts = i >= 15 && i < 83 ? 510 : 280;
          r.time = i / 30;
          ridingStance(r.p, 0.09, 1 / 30);
          advanceCranks(r.p, 1 / 30, 0.09, 0);
          previous = r.p.phase;
          window.angle = 1.57 - 0.85 * Math.sin((i * Math.PI) / 107);
        }
        draw(
          r,
          climb ? 1 / 30 : shifts ? 1 / 60 : drive ? 1 / 90 : 1 / 24,
          false,
        );
        if (shifts) {
          const canvas = document.querySelector("canvas");
          screen.width = canvas.width;
          screen.height = canvas.height;
          ctx.drawImage(canvas, 0, 0);
          ctx.scale(screen.width / 840, screen.height / 600);
          const { front, rear } = gears[r.p.gear];
          ctx.fillStyle = "#0b1524ed";
          ctx.fillRect(18, 18, 346, 52);
          ctx.font = "700 23px sans-serif";
          ctx.fillStyle = "#ffda16";
          ctx.fillText(front + " × " + rear, 32, 52);
          ctx.font = "600 18px sans-serif";
          ctx.fillStyle = "white";
          ctx.fillText(
            vLabel(r.p.v) + " km/h     " + Math.round(r.p.rpm) + " rpm",
            156,
            51,
          );
          function vLabel(v) {
            return (v * 3.6).toFixed(1);
          }
          return screen.toDataURL("image/jpeg", 0.97).split(",")[1];
        }
        return document
          .querySelector("canvas")
          .toDataURL("image/jpeg", 0.97)
          .split(",")[1];
      };
    },
    { drive, driveRatio, shifts, climb },
  );
  await page.waitForLoadState("networkidle");
  for (let i = 0; i < frames; i++) {
    const jpg = await page.evaluate((i) => window.snap(i), i);
    assert.deepEqual(errors, []);
    fs.writeFileSync(out + "/" + i + ".jpg", Buffer.from(jpg, "base64"));
  }
} finally {
  await browser.close();
}
execFileSync("ffmpeg", [
  "-loglevel",
  "error",
  "-y",
  "-framerate",
  drive || climb ? "30" : "24",
  "-i",
  out + "/%d.jpg",
  "-frames:v",
  String(frames),
  "-pix_fmt",
  "yuv420p",
  "-c:v",
  "libx264",
  "-crf",
  "15",
  "-movflags",
  "+faststart",
  climb
    ? "../Breakaway-stance.mp4"
    : shifts
      ? "../Breakaway-gears.mp4"
      : drive
        ? "../Breakaway-drive.mp4"
        : "../Breakaway-stroke.mp4",
]);
