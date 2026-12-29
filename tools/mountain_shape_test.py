"""Compare both full-detail triangulations with the IGN survey between vertices."""

import numpy as np
from scipy.spatial import cKDTree
from ridge_light import elevation, NORTH

stage = np.fromfile("assets/stage/road.bin", "<f4").reshape(-1, 3)
tree = cKDTree(stage[:, :2])
original = np.fromfile("assets/source/dem.bin", "<i2").reshape(1280, 2560)[::2, ::2]
updated = np.fromfile("assets/stage/terrain.bin", "<i2").reshape(640, 1280)


def sample(grid, step, alternating):
    a, b = x / (56.12 * step), z / (56.12 * step)
    i, j = a.astype(int), b.astype(int)
    u, v = a - i, b - j
    flip = ((i + j) % 2 == 1) & alternating
    i *= step
    j *= step
    A, B, C, D = (
        grid[j, i],
        grid[j + step, i],
        grid[j, i + step],
        grid[j + step, i + step],
    )
    return np.where(
        flip,
        np.maximum(0, 1 - u - v) * A
        + np.minimum(v, 1 - u) * B
        + np.minimum(u, 1 - v) * C
        + np.maximum(0, u + v - 1) * D,
        (1 - np.maximum(u, v)) * A
        + np.maximum(v - u, 0) * B
        + np.maximum(u - v, 0) * C
        + np.minimum(u, v) * D,
    )


# Use a regular subset of IGN samples, skipping the overlapping strip
# edges and the route corridor where the game grades the road bed.
errors = [[], []]
for k, north in enumerate(NORTH):
    h = elevation(k)
    row, col = np.mgrid[135:1865:7, 400:1200:7]
    x = 22400 + k * 4000 + 5 * col + 2.5 - 14.03
    z = north + 5 * row + 2.5 - 14.03
    mask = tree.query(np.stack([x, z], axis=-1))[0] > 750
    for step in [1, 2]:
        before = sample(original, step, False)[mask]
        after = sample(updated, step, True)[mask]
        target = h[row, col][mask]
        errors[step - 1].append(np.stack([before - target, after - target]))
for group in errors:
    e = np.concatenate(group, axis=1)
    rms = np.sqrt((e**2).mean(axis=1))
    print("Samples", e.shape[1], "RMS metres", rms)
    assert rms[1] < rms[0]
