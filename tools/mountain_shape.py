"""Use the same RGE ALTI coordinates as ridge_light for mountain geometry."""

import numpy as np
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
from ridge_light import elevation, NORTH


def smooth(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def field():
    stage = np.fromfile("assets/stage/road.bin", "<f4").reshape(-1, 3)
    # Off the graded road, terrain.bin originally sampled every other DEM cell.
    regional = np.fromfile("assets/source/dem.bin", "<i2").reshape(1280, 2560)[::2, ::2]
    current = np.fromfile("assets/stage/terrain.bin", "<i2").reshape(640, 1280)
    result = current.copy()
    z, x = np.mgrid[100:380, 380:1060] * 56.12
    dst = np.s_[100:380, 380:1060]
    distance = cKDTree(stage[:, :2]).query(np.stack([x, z], axis=-1))[0]
    weight = np.zeros_like(x)
    heights = np.zeros_like(x)
    for i, north in enumerate(NORTH):
        # Road coordinates reference the centres of the 28.06 m DEM cells.
        u = x + 14.03 - 22400 - 4000 * i
        v = z + 14.03 - north
        edge = np.minimum.reduce([u, 8000 - u, v, 10000 - v])
        mask = edge > 0
        src = elevation(i)
        gain = smooth(edge[mask] / 480)
        heights[mask] += gain * map_coordinates(
            src, [v[mask] / 5 - 0.5, u[mask] / 5 - 0.5], order=1, mode="nearest"
        )
        weight[mask] += gain
    surveyed = heights / np.maximum(weight, 1.0e-9)
    blend = np.minimum(1.0, weight) * smooth((distance - 300) / 240)
    area = blend > 0
    assert np.all((surveyed[area] > 300) & (surveyed[area] < 3400))
    updated = regional[dst] + blend * (surveyed - regional[dst])
    result[dst][area] = np.rint(updated[area])
    assert np.array_equal(result[dst][distance <= 300], current[dst][distance <= 300])
    print(
        "Updated grid vertices",
        area.sum(),
        "changed from regional",
        np.sum(result[dst][area] != regional[dst][area]),
    )
    return result


if __name__ == "__main__":
    field().astype("<i2").tofile("assets/stage/terrain.bin")
