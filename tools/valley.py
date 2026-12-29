"""Bake IGN roadside DEM and orthophoto tiles. Run from the game directory."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess, sys
import numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates

path = Path(sys.argv[1] if len(sys.argv) > 1 else "../scratch/ign-local")
path.mkdir(exist_ok=True, parents=True)
tiles = np.fromfile("assets/stage/near.bin","<u2").reshape(-1,2403)[:,:2].astype(int)
road = np.fromfile("assets/stage/road.bin","<f4").reshape(-1,3)
tree = cKDTree(road[:,:2])
groups = sorted({(x//4,z//4) for x,z in tiles})
step = 20037508.342789244 / 2048
origin = np.array([-step,542*step])
metre = step / (28.06 * 256)
def fetch(x,z,image):
    # The road grid has cell centres half a regional pixel from the map origin.
    # DEM requests include the shared endpoint on both axes.
    spacing = .5 if image else 4.
    size = 1536 if image else 193
    bounds = np.array([x,z])*768 + 14.03 - (0 if image else 2)
    lo = origin + bounds * [metre,-metre]
    hi = lo + (spacing*size)*np.array([metre,-metre])
    box = ",".join("%.4f"%v for v in [lo[0],hi[1],hi[0],lo[1]])
    layer = "ORTHOIMAGERY.ORTHOPHOTOS" if image else "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES"
    fmt = "image/jpeg" if image else "image/x-bil;bits=32"
    url = ("https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap"
           f"&LAYERS={layer}&STYLES=&CRS=EPSG:3857&BBOX={box}&WIDTH={size}&HEIGHT={size}&FORMAT={fmt}")
    dest = (Path("public/valley") if image else path)/f"{x}-{z}.{'jpg' if image else 'bil'}"
    if dest.exists():return
    data=subprocess.check_output(["curl","-fsSL","--retry","2","--max-time","50",url])
    if image:
        assert data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9'),data[:120]
    else:
        assert len(data)==size*size*4,data[:120]
        assert np.isfinite(np.frombuffer(data,'<f4')).all()
    dest.write_bytes(data)
    print(dest,len(data),flush=True)
def download(g):
    for image in [False,True]:fetch(*g,image)

def manifest():
    import json
    keys = [int(x)*1000+int(z) for x,z in groups]
    Path('src/render/terrain/valley-blocks.js').write_text("export const blocks="+json.dumps(keys)+";\n")

def bake():
    from scipy.ndimage import gaussian_filter1d
    # Shared samples are written once to a single survey lattice. The same
    # coordinate is read by both adjacent tiles when building near.bin.
    origin = tiles.min(axis=0)*48
    dim = (tiles.max(axis=0)+1)*48-origin+1
    field = np.full(tuple(dim[::-1]), np.nan, dtype=np.float32)
    for a,b in groups:
        dem = np.fromfile(path/f"{a}-{b}.bil",'<f4').reshape(193,193)
        assert dem.min()>200 and dem.max()<3500,(a,b,dem.min(),dem.max())
        x,z = np.array([a,b])*192-origin
        x0,z0=max(0,-x),max(0,-z)
        x1,z1=min(193,dim[0]-x),min(193,dim[1]-z)
        field[z+z0:z+z1,x+x0:x+x1]=dem[z0:z1,x0:x1]
    # Preserve the calibrated stage profile. Remove the local vertical
    # difference between the ground survey and the playable route.
    centre = map_coordinates(field,(road[:,:2]/4-origin).T[::-1],order=1)
    assert np.isfinite(centre).all()
    correction=gaussian_filter1d(road[:,2]-centre,5)
    print('Road minus IGN (metres)',np.percentile(road[:,2]-centre,[0,5,50,95,100]))
    coarse = np.fromfile('assets/stage/terrain.bin','<i2').reshape(-1,1280)
    def smooth(x):
        x=np.clip(x,0,1)
        return x*x*(3-2*x)
    graded=np.full_like(field,np.nan)
    for a,b in tiles:
        z,x=np.mgrid[:49,:49]*4
        x+=a*192
        z+=b*192
        y=field[z//4-origin[1],x//4-origin[0]]
        assert np.isfinite(y).all()
        d,i=tree.query(np.stack([x,z],axis=-1))
        # A wide enough bed for the diagonal of an 8 m performance-mode
        # triangle. Retain steeper cut faces once clear of the shoulder.
        bed=road[i,2]-.55-.028*d
        target=y+correction[i]*(1-smooth((d-14)/50))
        h=bed+np.clip(target-bed,-1.25*d,1.25*d)*smooth((d-11)/14)
        # At a hairpin the nearest lane can change by a full storey in one
        # grid cell. Fit a continuous slope between the two road beds.
        close=(d>4.5)&(d<23)
        distances,ids=tree.query(np.stack([x[close],z[close]],axis=-1),k=18)
        separate=np.abs(ids-i[close,None])>10
        second=np.argwhere(separate.any(axis=1)).ravel()
        pick=separate[second].argmax(axis=1)
        far_dist=distances[second,pick]
        near_dist=d[close][second]
        other=ids[second,pick]
        delta=road[other,2]-road[i[close][second],2]
        weight=.5*smooth(1-(far_dist-near_dist)/15)*smooth((near_dist-4.5)/4)
        weight*=smooth((23-far_dist)/6)*smooth((abs(delta)-2)/3)
        target=h[close]
        target[second]+=weight*delta
        h[close]=target
        # Exactly match the triangulation of the regional mesh at the rim.
        u,v=x/56.12,z/56.12
        A,B=u.astype(int),v.astype(int)
        u-=A
        v-=B
        far=((1-np.maximum(u,v))*coarse[B,A]+np.minimum(u,v)*coarse[B+1,A+1]
             +np.maximum(0,u-v)*coarse[B,A+1]+np.maximum(0,v-u)*coarse[B+1,A])
        h+=(far-1.4-h)*smooth((d-44)/70)
        graded[z//4-origin[1],x//4-origin[0]]=h

    # Tight switchbacks share triangle vertices across two different road
    # levels. Enforce the lower deck clearance in both mesh resolutions.
    s=np.arange(0,65000.01,.5)
    def sample(k,offset=0):
        return np.interp(s+offset,np.arange(len(road))*5,road[:,k])
    dx,dz=sample(0,5)-sample(0,-5),sample(1,5)-sample(1,-5)
    norm=np.hypot(dx,dz)
    cross=np.linspace(-4.3,4.3,19)[:,None]
    x=(sample(0)-cross*dz/norm)/4-origin[0]
    z=(sample(1)+cross*dx/norm)/4-origin[1]
    max_y=sample(2)-.29
    for stride in (1,2):
        col=(x/stride).astype(int)*stride
        row=(z/stride).astype(int)*stride
        u=(x-col)/stride
        v=(z-row)/stride
        i,j=col+stride,row+stride
        surf=((1-np.maximum(u,v))*graded[row,col]+np.minimum(u,v)*graded[j,i]
              +np.maximum(0,u-v)*graded[row,i]+np.maximum(0,v-u)*graded[j,col])
        hit=surf>max_y
        print("Clearance corrections",stride,np.count_nonzero(hit))
        # Project onto the clearance plane. Each triangle corner moves
        # according to its weight, so a tiny overlap cannot flatten a cliff.
        weights=[1-np.maximum(u[hit],v[hit]),np.minimum(u[hit],v[hit]),
                 np.maximum(0,u[hit]-v[hit]),np.maximum(0,v[hit]-u[hit])]
        excess=(surf[hit]-max_y[np.where(hit)[1]])/sum(w*w for w in weights)
        limits=[]
        for (r,c),w in zip(((row,col),(j,i),(row,i),(j,col)),weights):
            limits.append((r[hit],c[hit],graded[r[hit],c[hit]]-w*excess))
        for r,c,limit in limits:
            np.minimum.at(graded,(r,c),limit)
    out=[]
    for a,b in tiles:
        x,z=np.array([a,b])*48-origin
        h=graded[z:z+49,x:x+49]
        assert np.isfinite(h).all()
        out.append(np.r_[a,b,np.round(h.ravel()*20)])
    np.asarray(out,dtype='<u2').tofile('assets/stage/near.bin')

if __name__=='__main__':
    Path("public/valley").mkdir(exist_ok=True)
    with ThreadPoolExecutor(3) as pool:list(pool.map(download,groups))
    manifest()
    bake()
