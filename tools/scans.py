"""Download Poly Haven CC0 source data for the scenery build only."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import check_output
import json

models = ['rock_moss_set_01', 'grass_medium_01', 'grass_medium_02', 'fern_02',
          'nettle_plant', 'flower_heliophila', 'flower_stinkkruid', 'weed_plant_02']


def fetch(url):
    return check_output(['curl', '-fsSL', '--retry', '2', '--max-time', '90', url])


def load(name):
    info = json.loads(fetch('https://api.polyhaven.com/files/' + name))
    source = info['gltf']['1k']['gltf']
    urls = {name + '.gltf': source['url']}
    for key in [name + '.bin', f'textures/{name}_diff_1k.jpg']:
        urls[key] = source['include'][key]['url']
    if name != 'rock_moss_set_01':
        key = f'textures/{name}_alpha_1k.png'
        urls[key] = info['blend']['1k']['blend']['include'][key]['url']
    for relative, url in urls.items():
        path = Path('scans') / relative
        if not path.exists():
            path.write_bytes(fetch(url))


if __name__ == '__main__':
    Path('scans/textures').mkdir(exist_ok=True, parents=True)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(load, models))
    Path('../assets/textures/granite.jpg').write_bytes(fetch('https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/rock_face_03/rock_face_03_diff_1k.jpg'))
