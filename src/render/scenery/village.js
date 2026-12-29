import { facade } from "./facade.js";
import { shopfront } from "./shopfront.js";
import { portetHall } from "./portet.js";
import * as T from "three";

// One repeat represents 3.2 m of staggered slate. Roof tint varies by house.
export function slates() {
  const n = 256,
    pixels = new Uint8Array(n * n * 4);
  // Bake overlapping edges and mineral streaks into the mip chain once.
  // A fixed seed keeps roof wear independent of the village layout.
  let seed = 1729;
  const noise = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const streaks = new Float32Array(n);
  for (let x = 0; x < n; x++)
    streaks[x] = 13 * Math.sin(x * Math.PI / 32) + 15 * noise();
  for (let row = 0; row < 16; row++) {
    for (let tile = 0; tile < 8; tile++) {
      const value = 146 + 92 * noise();
      const warm = noise() < 0.16;
      for (let j = 0; j < 32; j++) {
        const x = (tile * 32 + j + (row % 2) * 16) & 255;
        const vein = streaks[x] + 17 * noise();
        for (let i = 0; i < 16; i++) {
          const k = 4 * ((row * 16 + i) * n + x);
          const light = i === 0 ? 1.27 : i >= 13 ? 0.36 : 1.12 - i * 0.026;
          const v = Math.min(255, (value + vein + 22 * noise()) * light *
            (j < 2 ? 0.52 : 1));
          pixels[k] = warm ? v : v * 0.91;
          pixels[k + 1] = v * 0.96;
          pixels[k + 2] = warm ? v * 0.82 : v;
          pixels[k + 3] = 255;
        }
      }
    }
  }
  const tex = new T.DataTexture(pixels, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return new T.MeshLambertMaterial({
    map: tex,
    vertexColors: true,
    side: T.DoubleSide,
  });
}

const masonry = [3, 0.012, 0.03, 0.165, 0.94];
const plain = [3, 0.012, 0.21, 0.158, 0.42];
const bell = [3, 0.38, 0.63, 0.62, 0.91];
const sidings = [0, 1, 2, 4, 5, 6, 7, 8];
const palette = [0xf6ede2, 0xd9cdb9, 0xe0e3da, 0xf6e1cb, 0xd2dade];
const slate = [0x626978, 0x474e5a, 0x646979, 0x535c66, 0x766c63, 0x975039];

function geometry() {
  const pos = [],
    colors = [],
    uv = [],
    indices = [];
  const rgb = new T.Color();
  let x, z, cs, sn;
  function origin(cx, cz, yaw) {
    x = cx;
    z = cz;
    cs = Math.cos(yaw);
    sn = Math.sin(yaw);
  }
  function face(points, tint, rect, shade) {
    const k = pos.length / 3;
    rgb.set(tint);
    const [l, b, r, t] = rect;
    for (let i = 0; i < points.length; i++) {
      const [a, y, c] = points[i];
      pos.push(x + cs * a + sn * c, y, z + cs * c - sn * a);
      const light = shade?.[i] ?? 1;
      colors.push(rgb.r * light, rgb.g * light, rgb.b * light);
      uv.push(
        points.length === 3 && i === 2
          ? (l + r) * 0.5
          : i === 1 || i === 2
            ? r
            : l,
        i < 2 ? b : t,
      );
    }
    indices.push(k, k + 1, k + 2);
    if (points.length === 4) indices.push(k, k + 2, k + 3);
  }
  function add(batch, mat) {
    if (!indices.length) return;
    const g = new T.BufferGeometry();
    for (const [key, arr, n] of [
      ["position", pos, 3],
      ["uv", uv, 2],
      ["color", colors, 3],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(arr, n));
    g.setIndex(indices);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    batch.add(m);
  }
  return { origin, face, add };
}

// Vertical atlas coordinates are measured upwards from the bottom of each panel.
function tile([id, u, v, U, V]) {
  const col = id % 3,
    row = 2 - Math.floor(id / 3);
  return [(col + u) / 3, (row + v) / 3, (col + U) / 3, (row + V) / 3];
}
// Share the wall batch so glass stays visible through snow. Offsets
// are measured along the slope, keeping the frames the same size.
function skylights(panel, side, W, D, pitch, top) {
  const count = W >= 7.5 ? 2 : 1;
  const slope = 1 / Math.hypot(1, pitch);
  for (let n = 0; n < count; n++) {
    const centre = count === 1 ? 0 : (n ? 1 : -1) * W * 0.42;
    function pane(half, height, lift, color, shade) {
      const corner = (u, v) => {
        const depth = D * 0.63 - v * slope;
        return [centre + side * u, top - depth * pitch + lift, side * depth];
      };
      panel(
        [corner(-half, -height), corner(half, -height),
          corner(half, height), corner(-half, height)],
        plain, shade, color,
      );
    }
    pane(0.63, 0.81, 0.045, 0x302e2b, [1.8, 1.8, 0.7, 0.7]);
    pane(0.51, 0.68, 0.075, 0xb8d4ed, [0.28, 0.38, 1.4, 1.1]);
  }
}

export function village(...args) {
  for (const _ of buildVillage(...args)) {
    /* synchronous inspection */
  }
}
export function* buildVillage(
  batch,
  homes,
  rand,
  surface,
  at,
  materials,
  soft,
  street,
  start,
) {
  if (!homes?.length && !street) return;
  const wall = geometry(),
    roof = geometry();
  let houses = 0;
  for (const [s, x, z, h, w, d, yaw, church] of homes ?? []) {
    if (++houses % 3 === 0) yield batch;
    // Consume the same two random draws as the roadside generator expects.
    const a = rand(),
      b = rand(),
      tint = palette[Math.floor(a * palette.length)];
    const cover = slate[Math.floor(b * slate.length)];
    const cs = Math.cos(yaw),
      sn = Math.sin(yaw);
    const grade = (u, v) =>
      surface(x + u * cs + v * sn, z - u * sn + v * cs) ?? at(s);
    const W = w / 2,
      D = d / 2;
    const corners = [grade(-W, -D), grade(W, -D), grade(W, D), grade(-W, D)];
    const floor = grade(0, 0) - 0.14;
    const foundation = Math.min(floor - 10, ...corners) - 2.8;
    const eave = floor + h;
    const pitch = church ? 0.86 : Math.min(0.53 + 0.34 * a, 5.5 / D);
    const top = eave + D * pitch;
    const style = church
      ? 3
      : h < 4.7
        ? a < 0.6
          ? 3
          : 7
        : sidings[Math.floor(b * 73 + a * 51) % sidings.length];

    wall.origin(x, z, yaw);
    roof.origin(x, z, yaw);
    const panel = (pts, texture, shade, color = tint) =>
      wall.face(pts, color, tile(texture), shade);
    if (s === 64860 && Math.abs(x - 26526.97) < 0.1) {
      portetHall(panel, roof, foundation, soft);
      continue;
    }
    // Project the road centre into the building frame once per house.
    const dx = soft ? 0 : at(s, 0) - x, dz = soft ? 0 : at(s, 1) - z;
    const across = dx * cs - dz * sn, along = dx * sn + dz * cs;
    // The four local frames run left to right when seen from outside.
    for (let side = 0; side < 4; side++) {
      const span = side % 2 ? d : w;
      const point = (u, y, off = 0) => {
        switch (side) {
          case 0:
            return [u, y, D + off];
          case 1:
            return [W + off, y, -u];
          case 2:
            return [-u, y, -D - off];
          default:
            return [-W - off, y, u];
        }
      };
      const strip = (l, r, y, Y, texture, shade, color, off) =>
        panel(
          [
            point(l, y, off),
            point(r, y, off),
            point(r, Y, off),
            point(l, Y, off),
          ],
          texture,
          shade,
          color,
        );
      const setback = (side % 2 ? across : along) * (side < 2 ? 1 : -1) -
        (side % 2 ? W : D);
      const detailed = !soft && setback > 3.5 && setback < 13 &&
        dx * dx + dz * dz < 26 * 26;
      const front = detailed
        ? (...args) => facade(panel, point, ...args)
        : strip;
      const count = Math.max(1, Math.round(span / 9.5));
      const unit = span / count;
      for (let i = 0; i < count; i++) {
        const l = -span / 2 + i * unit,
          r = l + unit;
        // On a steep bank expose the lower storey on the downhill side.
        const [u0, , v0] = point((l + r) * 0.5, 0);
        const natural = Math.min(
          floor,
          Math.max(floor - 8, grade(u0, v0) - 0.18),
        );
        const sill =
          street && !church
            ? street.threshold(
                s,
                x + u0 * cs + v0 * sn,
                z - u0 * sn + v0 * cs,
                natural,
                eave,
              )
            : natural;
        const height = eave - sill;
        const stories = Math.max(1, Math.min(7, Math.round(height / 3.05)));
        const id = church
          ? 3
          : i === 0 || style === 5
            ? style
            : (style + i * 2) % 9;
        const flip = (side + i) % 2;
        const u = flip ? 0.987 : 0.013,
          U = 1 - u;
        // Keep a continuous buried return. Only the exposed part needs
        // coursed stone, with the darkest band just above the local ground.
        const baseHeight = (u) => {
          const [a, , b] = point(u, 0);
          return grade(a, b);
        };
        const left = baseHeight(l),
          right = baseHeight(r),
          middle = grade(u0, v0);
        const exposure = sill - Math.min(left, middle, right);
        const buried =
          exposure > 0.38 ? Math.max(foundation, sill - exposure - 0.65) : sill;
        if (buried > foundation + 0.001)
          strip(
            l,
            r,
            foundation,
            buried,
            masonry,
            [0.19, 0.19, 0.48, 0.48],
            0xab9b8d,
          );
        if (exposure > 0.38) {
          const rows = Math.ceil((sill - buried) / (soft ? 2.6 : 1.6));
          const cols = Math.ceil(unit / (soft ? 3.8 : 2.6));
          const shadeAt = (height, ground) =>
            0.38 + 0.49 * T.MathUtils.smoothstep(height - ground, -0.05, 0.84);
          for (let col = 0; col < cols; col++) {
            const start = l + (unit * col) / cols,
              end = l + (unit * (col + 1)) / cols;
            const a = baseHeight(start),
              b = baseHeight(end);
            for (let row = 0; row < rows; row++) {
              const y = buried + ((sill - buried) * row) / rows,
                Y = buried + ((sill - buried) * (row + 1)) / rows;
              const offset = 0.05 + 0.105 * ((row + col) % 3);
              strip(
                start,
                end,
                y,
                Y,
                [3, 0.012, offset, 0.232, offset + 0.16],
                [shadeAt(y, a), shadeAt(y, b), shadeAt(Y, b), shadeAt(Y, a)],
                0xded2c3,
              );
            }
          }
          if (!soft && exposure > 0.83)
            strip(
              l,
              r,
              sill - 0.14,
              sill,
              [3, 0.204, 0.57, 0.82, 0.6],
              null,
              0xb8b2a6,
              0.034,
            );
        }
        if (church) {
          strip(l, r, sill, eave, masonry, [0.57, 0.57, 0.83, 0.83]);
          const mid = (l + r) / 2;
          strip(
            mid - 0.72,
            mid + 0.72,
            sill + height * 0.28,
            eave - 1.12,
            bell,
            null,
            0x736762,
            0.045,
          );
        } else {
          const base = stories === 1 ? eave : sill + (height * 2) / stories;
          const storey = height / stories;
          // The terrain can rise several metres across a gable. Reserve
          // the bank-facing part for coursed stone instead of buried doors.
          const bank = Math.max(left, middle, right) - sill;
          const buriedFloors =
            bank > 0.78
              ? Math.min(stories, Math.ceil((bank - 0.65) / storey))
              : 0;
          if (buriedFloors) {
            const end = sill + buriedFloors * storey;
            const cols = Math.ceil(unit / (soft ? 4.6 : 3.8));
            for (let c = 0; c < cols; c++) {
              const L = l + (c * unit) / cols,
                R = l + ((c + 1) * unit) / cols;
              const a = baseHeight(L),
                b = baseHeight(R);
              const light = (y, h) =>
                0.32 + 0.56 * T.MathUtils.smoothstep(y - h, -0.08, 0.95);
              for (let row = 0; row < buriedFloors; row++) {
                const y = sill + row * storey,
                  Y = y + storey;
                const low = 0.02 + 0.052 * ((c + row) % 3);
                strip(
                  L,
                  R,
                  y,
                  Y,
                  [3, 0.012, low, 0.235, low + 0.335],
                  [light(y, a), light(y, b), light(Y, b), light(Y, a)],
                  0xded2c3,
                );
              }
            }
            if (buriedFloors < stories && !soft)
              strip(
                l,
                r,
                end - 0.115,
                end,
                [3, 0.2, 0.57, 0.82, 0.6],
                null,
                0xb8b2a6,
                0.032,
              );
          } else {
            let covered = false;
            if (id === 8 && stories >= 2 && street?.shopClear) {
              covered = shopfront(
                panel,
                point,
                l,
                r,
                sill,
                storey,
                soft,
                Math.floor(a * 3),
                ([u, y, v], [U, , V]) =>
                  street.shopClear(
                    s,
                    x + u * cs + v * sn,
                    z - u * sn + v * cs,
                    x + U * cs + V * sn,
                    z - U * sn + V * cs,
                    y,
                  ),
              );
            }
            const light = stories > 2 ? 1 : 0.76;
            if (covered) {
              // Split the original wall at the awning for contact shade,
              // preserving the continuous UV mapping of the shop window.
              const y = sill + 1.075 * storey;
              const v = 0.012 + (0.976 * 1.075) / 2;
              strip(
                l,
                r,
                sill,
                y,
                [id, u, 0.012, U, v],
                [0.62, 0.62, 0.38, 0.38],
              );
              front(
                l,
                r,
                y,
                base,
                [id, u, v, U, 0.988],
                [0.89, 0.89, light, light],
              );
            } else
              front(
                l,
                r,
                sill,
                base,
                [id, u, 0.012, U, stories === 1 ? 0.485 : 0.988],
                [0.63, 0.63, light, light],
              );
          }
          for (let level = buriedFloors || 2; level < stories; level++)
            strip(
              l,
              r,
              sill + (height * level) / stories,
              sill + (height * (level + 1)) / stories,
              [id, u, 0.52, U, 0.987],
              [1, 1, 0.78, 0.78],
            );
        }
      }
      if (side % 2) {
        panel(
          [point(-D, eave), point(D, eave), point(0, top)],
          [0, 0.17, 0.51, 0.74, 0.596],
          [0.71, 0.71, 0.52],
          style === 4 ? 0xdfb8a5 : style === 1 || style === 3 ? 0xb1aaa1 : tint,
        );
        if (top - eave > 1.65 && !soft) {
          strip(
            -0.51,
            0.51,
            eave + 0.12,
            eave + 1.24,
            plain,
            null,
            0x463934,
            0.035,
          );
          strip(
            -0.43,
            0.43,
            eave + 0.18,
            eave + 1.17,
            bell,
            null,
            0xb4aaa3,
            0.05,
          );
        }
      }
      if (!soft && !(side % 2)) {
        strip(-W, W, eave - 0.16, eave, plain, null, 0x4a3930, 0.045);
      }
    }
    // Closed pitched ends, extended eaves and shaded fascia.
    const lip = 0.31;
    for (const k of [-1, 1]) {
      const left = -k * (W + lip),
        right = -left,
        end = k * (D + lip),
        edge = eave - pitch * lip;
      const width = (w + lip * 2) / 3.2,
        run = Math.hypot(D + lip, top - edge) / 3.2;
      roof.face(
        [
          [left, edge, end],
          [right, edge, end],
          [right, top, 0],
          [left, top, 0],
        ],
        cover,
        [0, 0, width, run],
        [0.69, 0.69, 1.22, 1.22],
      );
      panel(
        [
          [left, edge - 0.16, end],
          [right, edge - 0.16, end],
          [right, edge, end],
          [left, edge, end],
        ],
        plain,
        null,
        0x473932,
      );
    }
    // Choose the slope visible on approach, including end-on houses.
    if (!church && w >= 9 && d >= 6 && h >= 4 && b < 0.83) {
      const approach = Math.max(0, s - 24);
      const u = at(approach, 0) - x, v = at(approach, 1) - z;
      const facing = u * sn + v * cs;
      if (u * u + v * v < 46 * 46 && Math.abs(facing) > D + 5)
        skylights(panel, Math.sign(facing), W, D, pitch, top);
    }
    // Bell towers and chimney stacks stay inside the surveyed rectangle.
    function stack(cx, cy, half, bottom, cap, spire) {
      for (let side = 0; side < 4; side++) {
        const p = (i, y) => [
          cx + half * [1, 1, -1, -1][i % 4],
          y,
          cy + half * [1, -1, -1, 1][i % 4],
        ];
        panel(
          [
            p(side, bottom),
            p(side + 1, bottom),
            p(side + 1, cap),
            p(side, cap),
          ],
          masonry,
          null,
          spire ? tint : 0xad8b75,
        );
        if (spire) {
          const a = p(side, cap),
            b = p(side + 1, cap);
          roof.face(
            [a, b, [cx, cap + half * 2.75, cy]],
            0x404654,
            [0, 0, 1, 2],
          );
        }
      }
      if (!spire)
        roof.face(
          [
            [cx - half, cap, cy + half],
            [cx + half, cap, cy + half],
            [cx + half, cap, cy - half],
            [cx - half, cap, cy - half],
          ],
          0x302d29,
          [0, 0, 0.25, 0.25],
        );
    }
    // Several adjoining church footprints can describe one complex.
    // Only the larger hall receives a steeple.
    if (
      church &&
      homes.some(
        ([, cx, cz, , width, depth, , flag]) =>
          flag && width * depth > w * d && Math.hypot(cx - x, cz - z) < 26,
      )
    )
      continue;
    if (church)
      stack(
        W * 0.54,
        0,
        Math.min(0.4 * W, 0.65 * D, 2.4),
        floor,
        top + 3.2,
        true,
      );
    else if (h > 4.3)
      stack(
        w * (a - 0.5) * 0.74,
        0.15 * D,
        0.32,
        eave - 0.15,
        top + 0.45 + b,
        false,
      );
  }
  if (street) {
    yield batch;
    wall.origin(0, 0, 0);
    street.build(start, (pts, color, texture, shade) =>
      wall.face(pts, color, tile(texture), shade),
    );
  }
  yield batch;
  wall.add(batch, materials.wall);
  roof.add(batch, materials.slate);
}

// Keep the post and the contact patch on the same pavement row.
const lampInset = 0.78;
const innerSlab = [0.175, 0.108, 0.48];
const outerSlab = [1.32, 0.145, 0.7];
const lampHeight = innerSlab[1] + (lampInset - innerSlab[0]) *
  (outerSlab[1] - innerSlab[1]) / (outerSlab[0] - innerSlab[0]);
export function lampAt(s) {
  return s >= 960 && s % 36 === 0;
}

// Use the section's existing cylinder and box batches. Take the upright
// from gravity, retaining the road heading and the smoothed kerb offset.
function postFrame(frame, edge, shift, sign) {
  const e = frame.elements;
  const x = sign * (edge + lampInset);
  const y = lampHeight;
  const px = e[12] + x * e[0] + y * e[4] + (shift?.x ?? 0);
  const py = e[13] + y * e[5];
  const pz = e[14] + x * e[2] + y * e[6] + (shift?.z ?? 0);
  // The lateral axis is already horizontal. Reuse it for the yaw.
  frame.set(e[0], 0, -e[2], px, 0, 1, 0, py, e[2], 0, e[0], pz, 0, 0, 0, 1);
}

export function delineator(shape, frame, edge, shift, sign) {
  postFrame(frame, edge, shift, sign);
  shape("bar", 0x414347, 0, 0.01, 0, 0.137, 0.10, 0.137);
  shape("bar", 0xf5f2ea, 0, 0.46, 0, 0.11, 0.88, 0.11);
  shape("bar", 0xc22514, 0, 0.69, 0, 0.115, 0.19, 0.115);
}

export function streetLamp(shape, frame, edge, shift) {
  postFrame(frame, edge, shift, 1);
  const steel = 0x505860;
  shape("bar", 0x34393c, 0, 0.01, 0, 0.148, 0.092, 0.148);
  shape("bar", 0x434b50, 0, 0.36, 0, 0.096, 0.64, 0.096);
  shape("box", 0x30383c, -0.023, 0.36, 0.082, 0.094, 0.36, 0.024);
  shape("bar", 0x788080, 0, 0.68, 0, 0.099, 0.044, 0.099);
  shape("bar", steel, 0, 3.05, 0, 0.057, 4.75, 0.057);
  shape("bar", steel, -0.46, 5.44, 0, 0.038, 1.02, 0.038, 0, 0, 1.41);
  shape("box", 0x30393e, -1.07, 5.54, 0, 0.59, 0.112, 0.27);
  shape("box", 0xeee4bc, -1.07, 5.475, 0, 0.46, 0.034, 0.216);
}

// Raised kerbs and drains follow the same 2 m sections as the asphalt.
// Vertical returns meet the shoulder even on a steep cross slope.
export function pavement(
  batch,
  start,
  frameAt,
  edgeAt,
  urban,
  material,
  shade,
  street,
  edgeShift,
  delineatorAt,
) {
  // Both pavements and the asphalt share the same 81 survey rows.
  // Rural sections can skip all pavement buffers and the second walk.
  let rows;
  for (let i = 0; i <= 80; i++) {
    if (!urban(start + 2 * i)) continue;
    rows ??= new Uint8Array(81);
    rows[i] = 1;
  }
  if (!rows) return;
  const pos = [],
    colors = [],
    lampDistance = [],
    uv = [],
    indices = [],
    p = new T.Vector3();
  const profile = [
    [0.006, -0.12, 0.32],
    // Spend the former apron seam row on the exposed kerb chamfer.
    [0.006, 0.09, 0.63],
    [0.024, 0.11, 1],
    [0.158, 0.115, 0.84],
    innerSlab,
    outerSlab,
    [1.35, 0.135, 0.69],
    [1.36, -1.5, 0.21],
  ];
  for (const sign of [-1, 1]) {
    let prev = false;
    for (let s = start; s <= start + 160; s += 2) {
      const next = rows[(s - start) / 2];
      if (!prev && !next) continue;
      const post = next && ((sign > 0 && lampAt(s)) || delineatorAt(s, sign));
      const distance = post ? 0 : 2;
      const frame = frameAt(s),
        edge = edgeAt(s);
      const light = 1 - 0.57 * shade(s, sign * (edge + 0.7));
      // Share the sidewalk vertices across driveway transitions. A vertical
      // skirt closes its downhill edge, including between adjacent chunks.
      const width = street?.width(s, sign) ?? 1.35;
      const shift = edgeShift?.get(sign * s);
      profile[6][0] = width;
      profile[6][2] = width > 1.76 ? 0.43 : 0.52;
      profile[7][0] = width + 0.01;
      for (let j = 0; j < profile.length; j++) {
        const [u, y, v] = profile[j],
          i = pos.length / 3;
        p.set(sign * (edge + u), y, 0).applyMatrix4(frame);
        if (shift) {
          p.x += shift.x;
          p.z += shift.z;
        }
        pos.push(p.x, p.y, p.z);
        colors.push(v * 0.72 * light, v * 0.69 * light, v * 0.63 * light);
        // Unfold the vertical face and bevel in metres. Keep the slab
        // coordinates unchanged for grates, streetlights and aprons.
        uv.push(j < 2 ? y - 0.093 : u, s / 2);
        lampDistance.push(distance);
        if (prev && j) {
          const a = i - profile.length;
          indices.push(a - 1, i - 1, i, a - 1, i, a);
        }
      }
      prev = next;
    }
  }
  if (!indices.length) return rows;
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("lampDistance", new T.Uint8BufferAttribute(lampDistance, 1));
  g.setIndex(indices);
  g.computeVertexNormals();
  const m = new T.Mesh(g, material);
  m.receiveShadow = true;
  batch.add(m);
  return rows;
}

export function pavingMaterial(grain) {
  const mat = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.pavingGrain = { value: grain };
    shader.vertexShader =
      "attribute float lampDistance; varying vec3 pathUv;\n" +
      shader.vertexShader.replace(
        "#include <uv_vertex>",
        "#include <uv_vertex>\npathUv=vec3(uv,lampDistance);",
      );
    shader.fragmentShader =
      "uniform sampler2D pavingGrain; varying vec3 pathUv;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
     #include <color_fragment>
     vec2 st=pathUv.xy;
     vec2 fromPost=vec2(st.x-${lampInset},pathUv.z);
     float d2=dot(fromPost,fromPost);
     diffuseColor.rgb*=.36+.45*smoothstep(.012,.045,d2)+.19*smoothstep(.014,.26,d2);
     float grit=texture2D(pavingGrain,st*vec2(.28,.56)).r;
     diffuseColor.rgb*=clamp(.59+grit*2.7,.58,1.2);
     // One-metre kerbstones and two-metre slabs. Resolve mortar and
     // aggregate to their average tone before individual joints alias.
     float slab=st.x<.17?2.:1.;
     vec2 pixel=fwidth(st);
     float span=pixel.y*slab;
     float along=st.y*slab;
     float edge=abs(fract(along+.5)-.5);
     float joint=smoothstep(0.,.008+span,edge);
     float shade=fract(sin(mod(floor(along),125.)*31.73)*4291.);
     float detail=(.46+.5*joint)*(.81+.19*shade);
     diffuseColor.rgb*=mix(detail,.86,smoothstep(.035,.26,span));
     if(st.x<.18){
       // Staining at the gutter, worn top lip and dirt in the back
       // seam share the grain lookup used for the rest of the slab.
       float clear=smoothstep(-.10,-.015,st.x+.075*(grit-.15));
       float lip=1.-smoothstep(.002,.019+pixel.x,abs(st.x-.013));
       float seam=1.-smoothstep(.001,.012+pixel.x,abs(st.x-.167));
       float close=1.-smoothstep(.01,.09,pixel.x);
       diffuseColor.rgb*=mix(vec3(.45,.41,.35),vec3(1.),clear)
           *(1.+close*(.24*lip-.52*seam));
     }
     if(st.x>1.34){
       vec2 cell=vec2((st.x-1.34)*2.,st.y*6.);
       cell.x+=.5*mod(floor(cell.y),2.);
       vec2 seams=abs(fract(cell+.5)-.5);
       vec2 footprint=pixel*vec2(2.,6.);
       vec2 joints=smoothstep(vec2(.012),vec2(.033)+footprint,seams);
       float patina=fract(sin(dot(mod(floor(cell),119.),vec2(4.57,32.17)))*423.7);
       float coarse=(.74+.26*joints.x*joints.y)*(.91+.26*patina);
       diffuseColor.rgb*=vec3(1.02,.99,.942)*mix(coarse,.95,smoothstep(.14,.55,max(footprint.x,footprint.y)));
     }
     // Cast iron frame and eight slots. Resolve the bars into their
     // average tone before the slot spacing falls below two pixels.
     vec2 drain=vec2(st.x-.365,mod(st.y+4.375,9.)-4.5);
     vec2 inset=vec2(.175,.125)-abs(drain);
     vec2 aa=max(.5*pixel,vec2(.0001));
     if(all(greaterThan(inset,-aa))){
       vec2 cover=smoothstep(-aa,aa,inset);
       vec2 grate=smoothstep(-aa,aa,inset-vec2(.023,.012));
       float width=aa.y*32.;
       float slot=abs(fract(drain.y*32.)-.5);
       float bar=smoothstep(.24-width,.24+width,slot);
       bar=mix(bar,.52,smoothstep(.12,.32,width));
       float iron=mix(.34,.054+.21*bar,grate.x*grate.y);
       diffuseColor.rgb*=mix(vec3(1.),vec3(.85,.94,1.)*iron,cover.x*cover.y);
     }
   `,
      );
  };
  return mat;
}
