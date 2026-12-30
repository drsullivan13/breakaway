import * as T from "three";

// One embossed fabric pattern in local garment coordinates for every team.
// Use curved tension lines from each side seam, leaving the spine under
// tension. The haunches of the rear pockets pull down at their centres.
export function fabricNormals() {
  const width = 512,
    height = 256;
  const field = new Float32Array(width * height);
  function crease(x, y, run, dy, bow, spread, depth) {
    const reach = Math.abs(run);
    for (let i = 0; i <= reach; i++) {
      const t = i / reach,
        col = x + Math.sign(run) * i;
      const centre = y + dy * t + bow * 4 * t * (1 - t);
      const w = spread * (1 - 0.53 * t);
      const h = depth * Math.sin(Math.PI * t) ** 0.7;
      for (
        let row = Math.max(0, Math.floor(centre - w * 3));
        row <= Math.min(height - 1, centre + w * 3);
        row++
      ) {
        const u = (row - centre) / w;
        field[row * width + col] += h * (1 - 1.65 * u * u) * Math.exp(-u * u);
      }
    }
  }
  for (const sign of [-1, 1]) {
    const flank = 256 + sign * 111;
    for (const [y, run, dy, bow, w, h] of [
      [14, 77, 29, 9, 4, 0.95],
      [32, 47, 21, 6, 2, 0.95],
      [60, 66, 9, 6, 5, 0.85],
      [85, 48, 6, 5, 2.5, 0.78],
      [99, 88, 15, 7, 3.7, 1.04],
      [117, 72, 14, 5, 2, 1.3],
      [137, 83, 2, 6, 3, 1.35],
      [143, 75, -1, 7, 1.6, 0.86],
      [159, 93, -3, 4, 2, 1.15],
      [205, 67, 14, 6, 3, 1.4],
      [236, 88, -2, -6, 2, 1.2],
    ]) {
      crease(flank, y + sign * 3, -sign * run, dy + sign * 6, bow, w, h);
    }
  }
  for (const x of [151, 221, 291]) {
    crease(x, 169, 70, 0, 3, 1.4, 1.65);
    crease(x, 176, 70, 0, 6, 4, 0.84);
  }
  const bytes = new Uint8Array(width * height * 4);
  for (let i = 0; i < field.length; i++) {
    const x = (field[i - 1] || 0) - (field[i + 1] || 0);
    const y = (field[i + width] || 0) - (field[i - width] || 0);
    const k = 127 / Math.hypot(2, x, y);
    bytes[i * 4] = 128 + x * k;
    bytes[i * 4 + 1] = 128 + y * k;
    bytes[i * 4 + 2] = 128 + 2 * k;
    bytes[i * 4 + 3] = 255;
  }
  const texture = new T.DataTexture(bytes, width, height);
  texture.flipY = true;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// Each motif is repeated around the arm so the player sees it from both
// chase cameras. The same tile ID is used for the chest and both sleeves.
export function sleeveSheet(teams) {
  const sheet = document.createElement("canvas");
  sheet.width = 1024;
  sheet.height = 768;
  const c = sheet.getContext("2d");
  const hex = (value) => "#" + value.toString(16).padStart(6, "0");
  teams.forEach(([name, main, accent], i) => {
    c.save();
    c.translate((i % 4) * 256, Math.floor(i / 4) * 128);
    c.beginPath();
    c.rect(0, 0, 256, 128);
    c.clip();
    c.fillStyle = hex(main);
    c.fillRect(0, 0, 256, 128);
    c.fillStyle = hex(accent);
    c.fillRect(0, 0, 256, i % 3 === 1 ? 40 : 12);
    c.fillRect(0, 16, 256, 3);
    if (i % 3 === 2) c.fillRect(0, 53, 256, 27);
    // The two outside faces of the shared lathe are at U=.25 and .75.
    for (const x of [64, 192]) {
      c.save();
      c.translate(x, 67);
      c.rotate(Math.PI);
      c.fillStyle = hex(i % 3 === 2 ? main : accent);
      c.font = "italic 900 19px Arial";
      c.textAlign = "center";
      c.fillText(name, 0, 6, 84);
      c.fillRect(-20, 11, 40, 2);
      c.restore();
    }
    for (const y of [12, 18, 94]) {
      c.strokeStyle = "#0b122949";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(256, y);
      c.stroke();
      c.fillStyle = "#ffffff69";
      for (let col = 0; col < 256; col += 4) c.fillRect(col, y + 1, 2, 1);
    }
    for (let x = 0; x < 256; x += 5) {
      c.fillStyle = "#ffffff0d";
      c.fillRect(x, 0, 1, 128);
    }
    const g = c.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#080d2544");
    g.addColorStop(0.17, "#00000000");
    g.addColorStop(0.48, "#ffffff14");
    g.addColorStop(0.8, "#11132516");
    g.addColorStop(1, "#11132565");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 128);
    c.restore();
  });
  return sheet;
}

// The lathe runs from shoulder (-Y) to cuff (+Y). Begin with a sleeve
// hanging straight down, then take the short rotation to the arm axis.
// Mapping directly from +Y makes the print spin at a vertical arm.
const gravity = new T.Vector3(0, -1, 0);
const hanging = new T.Quaternion(1, 0, 0, 0);
export function sleeveRotation(rotation, axis) {
  return rotation.setFromUnitVectors(gravity, axis).multiply(hanging);
}

// The two ends of a UV wrap have different texture coordinates but
// share one surface normal. Sleeve and torso rings use opposite strides.
export function garmentNormals(mesh, stride, offset) {
  mesh.computeVertexNormals();
  const n = mesh.attributes.normal;
  const average = new T.Vector3();
  for (let i = 0; i + offset < n.count; i += stride) {
    const j = i + offset;
    average
      .set(n.getX(i) + n.getX(j), n.getY(i) + n.getY(j), n.getZ(i) + n.getZ(j))
      .normalize();
    n.setXYZ(i, average.x, average.y, average.z);
    n.setXYZ(j, average.x, average.y, average.z);
  }
}

export function jerseyShell(low) {
  const segments = low ? 24 : 40;
  let pos = [],
    idx = [],
    uv = [];
  const rows = [
    [0, 0.142, 0.098],
    [0.045, 0.163, 0.125],
    [0.088, 0.165, 0.122],
    [0.125, 0.166, 0.124],
    [0.154, 0.163, 0.124],
    [0.17, 0.16, 0.128],
    [0.176, 0.156, 0.12],
    [0.18, 0.154, 0.121],
    [0.23, 0.151, 0.125],
    [0.315, 0.169, 0.13],
    [0.38, 0.2, 0.134],
    [0.43, 0.211, 0.129],
    [0.473, 0.198, 0.107],
    [0.503, 0.147, 0.08],
    [0.52, 0.073, 0.064],
  ];
  rows.forEach(([y, w, d], i) => {
    for (let j = 0; j <= segments; j++) {
      let t = (j / segments - 0.5) * Math.PI * 2,
        k = pos.length / 3;
      // Seams across the rear pockets and the shoulder blades are part of
      // the silhouette, while the fine fabric pattern is drawn on the atlas.
      const rear = Math.max(0, Math.cos(t));
      // Three gathered pockets. Anchor the elastic to the vertical seams
      // and let the openings stand proud of the lumbar panel.
      const bay = Math.abs(t) < 1.32 ? Math.cos((t * Math.PI) / 0.88) ** 2 : 0;
      const lip = i === 5 ? 1 : i === 4 ? 0.36 : 0;
      const sag = bay * (i === 5 || i === 6 ? 0.006 : i === 4 ? 0.002 : 0);
      const bulge =
        bay *
        (0.007 * lip + 0.0025 * Math.max(0, 1 - Math.abs(y - 0.098) / 0.065));
      const seam = 0.002 * Math.cos(t * 7.14) * Math.max(0, 1 - y / 0.18);
      const spine =
        -0.012 * Math.exp(-t * t * 7) * Math.exp(-((y - 0.39) ** 2) * 90);
      const ripple =
        0.004 * Math.sin(53 * y + Math.abs(t) * 5) * Math.sin(y * 6);
      // Gather the jersey at the side seams and tension it over the
      // shoulder blades. Keep the number and pocket panels flat.
      const side = Math.sin(t);
      const gather =
        y > 0.18 && y < 0.47
          ? side *
            side *
            (0.006 * Math.sin(54 * y + 4 * t) +
              0.004 * Math.cos(31 * y - 6 * t))
          : 0;
      // Rounded shoulder blades flank the spine. The cloth bridges
      // them at the collar and falls away below the rib cage.
      const shoulder = Math.exp(-(((y - 0.395) / 0.083) ** 2));
      const blade = Math.exp(-(((Math.abs(t) - 0.61) / 0.37) ** 2));
      const waist = Math.exp(-(((y - 0.223) / 0.066) ** 2));
      pos.push(
        side * (w + bulge + gather - 0.009 * waist),
        y - sag,
        (d + bulge + gather) * Math.cos(t) +
          0.027 * Math.sin(y * 6) +
          rear * (seam + spine + ripple + 0.021 * blade * shoulder),
      );
      uv.push(j / segments, y / 0.52);
      if (i && j)
        idx.push(
          k - segments - 2,
          k - segments - 1,
          k - 1,
          k - 1,
          k - segments - 1,
          k,
        );
    }
  });
  const shell = new T.BufferGeometry();
  shell.userData.segments = segments;
  shell.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  shell.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  shell.setIndex(idx);
  garmentNormals(shell, segments + 1, segments);
  return shell;
}
