"""Select edge midpoints that resolve a measured gully or crest in High."""
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
from ridge_light import elevation, NORTH
from mountain_shape import smooth


def crests():
    # Coordinates on the regional 28.06 m grid. Match the alternating
    # diagonals used outside the road corridor in mountain-blend.js.
    z, x = np.mgrid[256:769, 768:2177]
    mask = (x % 128 != 0) & (z % 128 != 0) & ((x + z) % 2 + x % 2 > 0)
    z, x = z[mask], x[mask]
    road = np.fromfile("assets/stage/road.bin", "<f4").reshape(-1, 3)
    tree = cKDTree(road[:, :2])
    distance = tree.query(np.column_stack([x, z]) * 28.06)[0]
    active = (distance > 600) & (distance < 5000)
    z, x, distance = z[active], x[active], distance[active]
    total = np.zeros_like(distance)
    weight = total.copy()
    for i, north in enumerate(NORTH):
        u = x * 28.06 + 14.03 - 22400 - 4000 * i
        v = z * 28.06 + 14.03 - north
        edge = np.minimum.reduce([u, 8000 - u, v, 10000 - v])
        valid = edge > 0
        gain = smooth(edge[valid] / 480)
        total[valid] += gain * map_coordinates(
            elevation(i), [v[valid] / 5 - .5, u[valid] / 5 - .5], order=1, mode="nearest"
        )
        weight[valid] += gain
    terrain = np.fromfile("assets/stage/terrain.bin", "<i2").reshape(640, 1280)
    dx = x % 2
    dz = (z % 2) * np.where((x // 2 + z // 2) % 2, -1, 1)
    base = (terrain[(z-dz)//2, (x-dx)//2] + terrain[(z+dz)//2, (x+dx)//2]) * .5
    valid = weight > 0
    residual = total / np.maximum(weight, 1e-9) - base
    blend = np.minimum(1., weight) * smooth((distance-600)/160) * smooth((5000-distance)/600)
    change = np.rint(np.clip(residual * blend * 4, -127, 127)).astype(np.int16)
    keep = np.abs(change) >= 10
    # Pack the two seven-bit local coordinates and tile coordinates plus
    # a signed byte of quarter-metre displacement.
    records = (x[keep] | (z[keep] << 12) | ((change[keep].astype(np.int64) & 255) << 24))
    test = valid & (blend >= .99)
    before = residual[test]
    after = before - np.where(keep[test], change[test] * .25, 0)
    print("Samples", len(before), "kept", len(records), "RMS before / after",
          np.sqrt(np.mean(before**2)), np.sqrt(np.mean(after**2)))
    assert np.linalg.norm(after) < np.linalg.norm(before)
    return records.astype("<u4")


if __name__ == "__main__":
    crests().tofile("assets/stage/crests.bin")
