"""Bake two linear detail channels from Poly Haven CC0 scans."""
import io
import urllib.request
from pathlib import Path
from PIL import Image
import numpy as np

def scan(asset, kind):
    name = f'{asset}_{kind}'
    local = Path('../scratch') / (name+'.jpg')
    url = f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{asset}/{name}_1k.jpg'
    raw = local.read_bytes() if local.exists() else urllib.request.urlopen(url).read()
    source = Image.open(io.BytesIO(raw)).convert('RGB')
    return np.asarray(source.resize((512,512),Image.Resampling.LANCZOS), dtype=float)

def light(asset):
    albedo = scan(asset,'diff') @ [.213,.715,.072]
    normals = scan(asset,'nor_gl') @ [-.70,-.49,.52]
    # Retain cracks and clumps at intermediate distances. Neutral mid-grey
    # at the last mip keeps the IGN image's large-scale lighting intact.
    value = albedo + .78*normals
    return np.clip(128+47*(value-value.mean())/value.std(),0,255).round().astype('u1')

np.stack([light('aerial_grass_rock'),light('aerial_rocks_02')],axis=-1).tofile('assets/stage/pasture.bin')
