import assert from "node:assert/strict";
import { sectionVisibility } from "../../src/render/section-visibility.js";

const materials = { paving: {}, wall: {}, slate: {} };
const camera = {},
  light = {};
for (const soft of [false, true]) {
  for (const start of [800, 960]) {
    let writes = 0,
      frames = 0,
      fans = 0,
      plants = 0;
    const instance = new Proxy(
      { isInstancedMesh: true },
      {
        set(object, key, value) {
          writes++;
          object[key] = value;
          return true;
        },
      },
    );
    const rock = {
      isInstancedMesh: true,
      selectRocks(view, sun) {
        assert.equal(view, camera);
        this.light = sun;
        this.castShadow = false;
      },
    };
    const paving = { material: materials.paving, castShadow: true };
    const wall = { material: materials.wall },
      slate = { material: materials.slate };
    const batch = {
      children: [
        instance,
        rock,
        paving,
        wall,
        slate,
        {
          updateCrowd() {
            fans++;
          },
        },
      ],
      updatePlants() {
        plants++;
      },
    };
    const update = sectionVisibility(batch, start, materials, soft);
    Object.defineProperty(batch, "children", {
      get() {
        throw new Error("Frame rescanned section");
      },
    });
    for (const rear of [false, true])
      for (const ahead of [
        -320, -212, -176, -170, -160, 0, 29, 52, 88, 95, 155, 175, 210, 320,
      ])
        for (const offset of [-0.01, 0, 0.01])
          for (const backdrop of [false, true, false]) {
            const s = start - ahead + offset;
            const distance = start - s;
            const show =
              distance < (soft ? 95 : 210) && -distance < (rear ? 320 : 170);
            rock.light = undefined;
            const prior = writes;
            const changed =
              instance.visible !== show ||
              instance.castShadow !== distance < 29;
            update(s, rear, backdrop, camera, light);
            frames++;
            if (!changed) assert.equal(writes, prior);
            assert.equal(instance.visible, show);
            assert.equal(instance.castShadow, distance < 29);
            assert.equal(rock.visible, show);
            assert.equal(
              rock.light,
              show ? (distance < 29 ? light : null) : undefined,
            );
            assert.equal(
              paving.visible,
              distance < (soft ? 88 : 155) && -distance < (rear ? 320 : 176),
            );
            assert.equal(paving.castShadow, true);
            for (const mesh of [wall, slate]) {
              assert.equal(
                mesh.visible,
                distance < (soft ? 175 : 320) &&
                  !(s < 960 && start < 960 && backdrop),
              );
              assert.equal(mesh.castShadow, distance < 52 && -distance < 212);
            }
          }
    assert.equal(fans, frames);
    assert.equal(plants, frames);
  }
}
console.log(
  "Section visibility passed forward, rear, shadow and panorama transitions.",
);
