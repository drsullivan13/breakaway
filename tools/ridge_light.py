"""Bake elevation detail into the IGN strip textures from tools/ridges.py."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import run
import numpy as np
from scipy.ndimage import gaussian_filter
from ridges import NORTH, TILE_SIZE, download

cache = Path("../scratch/heights")
cache.mkdir(parents=True, exist_ok=True)


def elevation(index):
    path = cache / f"{index}.bil"
    if not path.exists():
        x, z = 22400 + 4000 * index, NORTH[index]
        scale = TILE_SIZE / (28.06 * 256)
        box = [
            (x - 7183.36) * scale,
            (542 * 7183.36 - z - 10000) * scale,
            (x - 7183.36 + 8000) * scale,
            (542 * 7183.36 - z) * scale,
        ]
        url = (
            "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap"
            "&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLES=&CRS=EPSG:3857&BBOX="
            + ",".join(map(str, box))
            + "&WIDTH=1600&HEIGHT=2000&FORMAT=image/x-bil%3Bbits%3D32"
        )
        raw = run(
            ["curl", "-fsSL", "--retry", "2", "--max-time", "90", url],
            check=True,
            capture_output=True,
        ).stdout
        if len(raw) != 12800000:
            raise ValueError((index, len(raw), raw[:100]))
        path.write_bytes(raw)
    data = np.fromfile(path, "<f4").reshape(2000, 1600)
    # Some server resampling blocks end by repeating their first row.
    # The two interior samples may be displaced as well. Reconstruct
    # the block from its unchanged endpoints before taking derivatives.
    repeats = np.flatnonzero(np.all(data[3:] == data[:-3], axis=1)) + 3
    repeats = repeats[repeats + 1 < len(data)]
    for offset in range(1, 4):
        data[repeats - 3 + offset] = data[repeats - 3] * (1 - offset / 4) + data[
            repeats + 1
        ] * (offset / 4)
    return gaussian_filter(data, (1.25, 0.95))


def shading(h):
    if not np.isfinite(h).all() or h.min() < 0 or h.max() > 3400:
        raise ValueError("Missing or invalid survey elevations")
    # Sun direction matches the world-space directional light. Cover
    # short shadow rays only. Larger mountain shadows live in relief.bin.
    dz, dx = np.gradient(h, 5.0)
    beam = (20 * dx + 15 - 14 * dz) / np.sqrt(821 * (1 + dx * dx + dz * dz))
    horizon = np.zeros_like(h)
    for distance in (1, 2, 3, 5, 8, 12, 17, 23, 31):
        south = round(distance * 0.7)
        area = np.s_[:-south, distance:]
        horizon[area] = np.maximum(
            horizon[area], (h[south:, :-distance] - h[area]) / (5.0 * distance)
        )
    diffuse = np.maximum(0, beam) * np.clip((0.84 - horizon) / 0.18, 0, 1)
    # Remove the regional component so it isn't counted twice. Account
    # for sky exposure at rocky lips and the floors of narrow ravines.
    fine = diffuse - gaussian_filter(diffuse, 5)
    shelf = gaussian_filter(diffuse, 5) - gaussian_filter(diffuse, 16)
    curve = (h - gaussian_filter(h, 3)) / 15 + (h - gaussian_filter(h, 12)) / 60
    signal = 0.96 * fine + 0.65 * shelf + 0.84 * curve
    return np.clip(1 + signal, 0.52, 1.38)


def bake(index):
    src = cache / f"{index}.jpg"
    output = Path(f"public/ridges/{index}.jpg")
    if not src.exists():
        download(index, cache)
    gain = shading(elevation(index))
    print(index, gain.mean(), gain.std(), flush=True)
    # Keep the entire strip aligned to the input grid. Encode gain as
    # half intensity to retain values above unity through resampling.
    raw = np.rint(gain * 32767).astype(">u2").tobytes()
    for dest, dims, quality in [
        (output, "2560x3200", "81"),
        (Path("compact") / output, "1024x1280", "87"),
    ]:
        run(
            [
                "convert",
                "-limit",
                "thread",
                "1",
                str(src),
                "-filter",
                "Lanczos",
                "-resize",
                dims + "!",
                "(",
                "-size",
                "1600x2000",
                "-depth",
                "16",
                "-endian",
                "MSB",
                "gray:-",
                "-filter",
                "Mitchell",
                "-resize",
                dims + "!",
                ")",
                "-compose",
                "Multiply",
                "-composite",
                "-evaluate",
                "Multiply",
                "2",
                "-sampling-factor",
                "4:2:0",
                "-quality",
                quality,
                str(dest),
            ],
            input=raw,
            check=True,
        )


if __name__ == "__main__":
    with ThreadPoolExecutor(2) as pool:
        for _ in pool.map(bake, range(len(NORTH))):
            pass
