"""Refresh IGN mountain imagery. Run from the game directory."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import run

# Same survey grid and strip origins as ridge.js. Neighbours overlap by 4000 m.
NORTH = [7300, 7900, 9000, 9700, 9800, 10500, 10400, 10600]
TILE_SIZE = 20037508.342789244 / 2048


def download(index, directory=Path("public/ridges")):
    x = 22400 + 4000 * index
    z = NORTH[index]
    scale = 28.06 * 256
    box = (
        (x / scale - 1) * TILE_SIZE,
        (542 - (z + 10000) / scale) * TILE_SIZE,
        ((x + 8000) / scale - 1) * TILE_SIZE,
        (542 - z / scale) * TILE_SIZE,
    )
    url = (
        "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap"
        "&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:3857&BBOX="
        + ",".join(map(str, box))
        + "&WIDTH=2560&HEIGHT=3200&FORMAT=image/jpeg"
    )
    result = run(
        ["curl", "-fLsS", "--retry", "2", "--max-time", "90", url],
        check=True,
        capture_output=True,
    )
    if not result.stdout.startswith(b"\xff\xd8") or not result.stdout.endswith(
        b"\xff\xd9"
    ):
        raise ValueError(f"Invalid JPEG for strip {index}")
    (directory / f"{index}.jpg").write_bytes(result.stdout)


if __name__ == "__main__":
    Path("public/ridges").mkdir(exist_ok=True)
    with ThreadPoolExecutor(2) as pool:
        list(pool.map(download, range(len(NORTH))))
