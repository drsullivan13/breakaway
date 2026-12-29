"""Recover likely village tree crowns from IGN LiDAR HD above-ground heights."""

import json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from scipy.ndimage import gaussian_filter, maximum_filter
from scipy.spatial import cKDTree
import shapely as sh
import struct
from pathlib import Path
from subprocess import run
import numpy as np
from ridges import TILE_SIZE

cache = Path("../scratch/mnh")
cache.mkdir(exist_ok=True, parents=True)


def heights(i, j):
    path = cache / f"{i}-{j}.bil"
    if not path.exists():
        x, z = 768 * i + 14.03, 768 * j + 14.03
        scale = TILE_SIZE / 7183.36
        box = [
            (x - 7183.36) * scale,
            (542 * 7183.36 - z - 768) * scale,
            (x + 768 - 7183.36) * scale,
            (542 * 7183.36 - z) * scale,
        ]
        url = (
            "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap"
            "&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93"
            "&STYLES=&CRS=EPSG:3857&BBOX="
            + ",".join(map(str, box))
            + "&WIDTH=768&HEIGHT=768&FORMAT=image/x-bil%3Bbits%3D32"
        )
        raw = run(
            ["curl", "-fsSL", "--retry", "2", "--max-time", "45", url],
            check=True,
            capture_output=True,
        ).stdout
        if len(raw) != 768**2 * 4:
            raise ValueError((i, j, len(raw), raw[:500]))
        path.write_bytes(raw)
    return np.fromfile(path, "<f4").reshape(768, 768)


homes = [
    h
    for group in json.load(open("assets/stage/places.json"))["homes"].values()
    for h in group
    if 950 < h[0] < 50500
]
tiles = sorted(
    {
        (int((h[1] + dx) // 768), int((h[2] + dz) // 768))
        for h in homes
        for dx in (-120, 120)
        for dz in (-120, 120)
    }
)


def peaks(tile):
    a, b = tile
    photo = Path(f"public/valley/{a}-{b}.jpg")
    if not photo.exists():
        return []
    raw = heights(a, b)
    # Ignore isolated returns and smooth before searching for local maxima.
    h = gaussian_filter(np.where((raw >= 0) & (raw < 40), raw, 0), 1.05)
    z, x = np.nonzero((h == maximum_filter(h, 7)) & (h > 3.1))
    ok = (x >= 4) & (x < 764) & (z >= 4) & (z < 764)
    z, x = z[ok], x[ok]
    # Aerial colour check within a four metre square around each maximum.
    pixels = np.asarray(Image.open(photo))
    rgb = pixels[
        2 * z[:, None, None] + np.arange(-3, 5)[None, :, None],
        2 * x[:, None, None] + np.arange(-3, 5)[None, None, :],
    ].astype(float)
    r, g, blue = rgb.mean(axis=(1, 2)).T
    green = (g - r > 2) & (g - blue > 4)
    crown = np.minimum(25, np.maximum(raw[z, x], h[z, x]))
    return list(zip(768 * a + x[green], 768 * b + z[green], crown[green]))


def bake():
    road = np.fromfile("assets/stage/road.bin", "<f4").reshape(-1, 3)[:, :2]
    route = cKDTree(road)
    buildings = []
    for _, x, z, _, w, d, yaw, _ in homes:
        u = np.array([np.cos(yaw), -np.sin(yaw)]) * w / 2
        v = np.array([np.sin(yaw), np.cos(yaw)]) * d / 2
        buildings.append(
            sh.Polygon(
                [
                    np.array([x, z]) + i * u + j * v
                    for i, j in [(1, 1), (1, -1), (-1, -1), (-1, 1)]
                ]
            )
        )
    existing = cKDTree(
        json.loads(
            run(["node", "tools/planted.mjs"], check=True, capture_output=True).stdout
        )
    )
    near = set(map(tuple, np.fromfile("assets/stage/near.bin", "<u2").reshape(-1, 2403)[:, :2]))
    with ThreadPoolExecutor(3) as pool:
        data = np.array([p for group in pool.map(peaks, tiles) for p in group])
    xy = data[:, :2]
    distance, index = route.query(xy)
    width = np.clip(data[:, 2] * 0.64, 3.5, 12.0)
    mask = (
        (distance > 10 + width * 0.5) & (distance < 146) & (existing.query(xy)[0] > 5.5)
    )
    mask &= (index > 195) & (index < 10100)
    ids = np.nonzero(mask)[0]
    (order, j), dist = sh.STRtree(buildings).query_nearest(
        sh.points(xy[ids]), return_distance=True, all_matches=False
    )
    ids = ids[order]
    ids = ids[(dist > width[ids] * 0.38 + 1) & (dist < 104)]
    positions = cKDTree(xy[ids])
    keep = []
    blocked = set()
    for k in np.argsort(-data[ids, 2], kind="stable"):
        if k in blocked:
            continue
        i = ids[k]
        x, z, h = data[i]
        if (x // 192, z // 192) not in near:
            continue
        keep.append(
            (int(index[i] * 5), int(x), int(z), round(10 * h), round(10 * width[i]))
        )
        blocked.update(positions.query_ball_point(xy[i], max(4, width[i] * 0.68)))
    keep.sort()
    print("Total", len(keep), "near km 48.1", sum(47950 < s < 48250 for s, *_ in keep))
    assert len(keep) > 250
    Path("assets/stage/gardens.bin").write_bytes(b"".join(struct.pack("<HHHBB", *p) for p in keep))


if __name__ == "__main__":
    bake()
