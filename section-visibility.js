// Section children are fixed after Batch.finish(). Only revisit a static
// group when its draw or shadow range changes.
function rangeGroup() {
  const meshes = [];
  let visible, shadow;
  function update(show, cast) {
    if (visible === show && shadow === cast) return;
    visible = show;
    shadow = cast;
    for (const mesh of meshes) {
      mesh.visible = show;
      if (cast !== undefined) mesh.castShadow = cast;
    }
  }
  return { meshes, update };
}

export function sectionVisibility(batch, start, materials, soft) {
  const instances = rangeGroup(),
    paving = rangeGroup(),
    buildings = rangeGroup();
  const rocks = [],
    crowds = [];
  for (const mesh of batch.children) {
    if (mesh.selectRocks) rocks.push(mesh);
    else if (mesh.isInstancedMesh) instances.meshes.push(mesh);
    else if (mesh.updateCrowd) crowds.push(mesh);
    else if (mesh.material === materials.paving) paving.meshes.push(mesh);
    else if (
      mesh.material === materials.wall ||
      mesh.material === materials.slate
    )
      buildings.meshes.push(mesh);
  }
  return (s, rear, backdrop, camera, light) => {
    const ahead = start - s;
    const show = ahead < (soft ? 95 : 210) && -ahead < (rear ? 320 : 170);
    const cast = ahead < 29;
    instances.update(show, cast);
    paving.update(ahead < (soft ? 88 : 155) && -ahead < (rear ? 320 : 176));
    buildings.update(
      ahead < (soft ? 175 : 320) && !(backdrop && start < 960 && s < 960),
      ahead < 52 && -ahead < 212,
    );
    batch.updatePlants?.(s, rear);
    for (const mesh of crowds) mesh.updateCrowd(s);
    // Selection writes castShadow itself, so always use the section range
    // to decide whether to check the light frustum again.
    for (const mesh of rocks) {
      mesh.visible = show;
      if (show) mesh.selectRocks(camera, cast ? light : null);
    }
  };
}
