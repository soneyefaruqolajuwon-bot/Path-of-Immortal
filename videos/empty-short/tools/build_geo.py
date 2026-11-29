"""World land, China split by the Hu Line, Canada + the contiguous US and Canada's ~60-mile border strip, plus stylised night lights.
Natural Earth 10m (public domain). Night lights = ~150 major cities (approx. metro populations, millions) + small scattered lights in the
densely farmed regions, kept on land; plus a uniform scatter used for the "people are everywhere" assumption shot."""
import json, os, sys, math
import numpy as np
import shapefile
from shapely.geometry import box, shape, Point, LineString
from shapely.ops import unary_union, split
from shapely import affinity
from shapely.prepared import prep
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "point-roberts", "tools"))
from build_geo import rings  # noqa: E402
HERE = os.path.dirname(os.path.abspath(__file__)); CB = os.path.join(HERE, "..", "..", "canberra", ".cache")
CITIES = [(139.7,35.7,37),(77.2,28.6,32),(121.5,31.2,29),(90.4,23.8,23),(-46.6,-23.5,22),(-99.1,19.4,22),(31.2,30.0,22),(116.4,39.9,21),(72.9,19.1,21),(135.5,34.7,19),
 (106.5,29.6,17),(67.0,24.9,17),(15.3,-4.3,16),(3.4,6.5,15),(29.0,41.0,16),(-58.4,-34.6,15),(88.4,22.6,15),(121.0,14.6,14),(113.3,23.1,14),(117.2,39.1,14),(74.3,31.5,13),
 (-43.2,-22.9,13),(77.6,13.0,13),(114.1,22.5,13),(37.6,55.8,12.6),(80.3,13.1,11.5),(-74.1,4.7,11),(2.35,48.86,11),(106.8,-6.2,11),(-77.0,-12.0,11),(100.5,13.75,11),
 (78.5,17.4,10.5),(127.0,37.6,10),(136.9,35.2,9.5),(-0.1,51.5,9.5),(104.1,30.7,9.5),(118.8,32.1,9.5),(51.4,35.7,9.5),(106.7,10.8,9),(13.2,-8.8,9),(-74.0,40.7,18.8),
 (-118.2,34.05,12.5),(-87.6,41.9,8.9),(114.3,30.6,8.5),(108.9,34.3,8.5),(72.6,23.0,8.5),(101.7,3.1,8.4),(120.2,30.3,8),(114.2,22.3,7.6),(123.4,41.8,7.5),(46.7,24.7,7.5),
 (44.4,33.3,7.5),(-70.7,-33.45,6.9),(72.8,21.2,7.8),(-3.7,40.4,6.7),(120.6,31.3,7.5),(73.9,18.5,7),(126.6,45.8,6.5),(-95.4,29.8,6.4),(-96.8,32.8,6.5),(-79.4,43.7,6.4),
 (39.3,-6.8,7.4),(-80.2,25.8,6.2),(-43.9,-19.9,6.1),(103.8,1.35,6),(-75.2,39.95,5.7),(-84.4,33.75,5.5),(130.4,33.6,5.5),(32.5,15.6,6.2),(2.2,41.4,5.6),(28.0,-26.2,6.2),
 (30.3,59.9,5.5),(120.4,36.1,6.2),(121.6,38.9,6),(-77.0,38.9,5.3),(96.2,16.8,5.6),(29.9,31.2,5.5),(117.0,36.65,5.3),(-103.3,20.7,5.3),(-4.0,5.35,5.5),(32.9,39.9,5.3),
 (91.8,22.35,5.3),(145.0,-37.8,5.1),(151.2,-33.9,5.2),(-100.3,25.7,5.1),(36.8,-1.3,5.1),(105.85,21.0,5.1),(-47.9,-15.8,4.8),(18.4,-33.9,4.8),(39.2,21.5,4.8),(69.2,34.5,4.5),
 (-7.6,33.6,3.8),(38.75,9.0,5.2),(12.5,41.9,4.3),(13.4,52.5,3.6),(7.0,51.4,5),(9.2,45.5,3.1),(-73.6,45.5,4.3),(-122.4,37.8,6.4),(-112.1,33.45,4.9),(-122.3,47.6,4.0),
 (-71.1,42.4,4.9),(-83.0,42.3,4.3),(8.5,12.0,4.3),(3.9,7.4,3.8),(-0.2,5.6,2.6),(3.05,36.75,2.9),(-17.45,14.7,3.3),(80.9,26.85,3.9),(75.8,26.9,4.1),(80.3,26.45,3.2),
 (85.1,25.6,2.6),(79.1,21.15,3.0),(73.1,31.4,3.6),(85.3,27.7,1.5),(79.85,6.9,0.8),(121.5,25.05,7.2),(129.0,35.1,3.4),(125.75,39.0,3.1),(113.65,34.75,7.4),(113.0,28.2,5.6),
 (102.7,25.05,5),(117.3,31.85,5),(119.3,26.1,4.8),(118.1,24.5,4),(108.4,22.8,4.5),(87.6,43.8,4.3),(103.8,36.05,3.3),(69.3,41.3,2.6),(76.9,43.25,2),(49.9,40.4,2.4),
 (30.5,50.45,3.0),(21.0,52.2,1.8),(23.7,37.98,3.1),(16.4,48.2,2.0),(4.9,52.4,2.5),(4.35,50.85,2.1),(-9.1,38.7,3.0),(-2.2,53.5,2.8),(82.9,55.0,1.6),(60.6,56.8,1.5),
 (-123.1,49.3,2.6),(-114.1,51.05,1.6),(-113.5,53.55,1.4),(115.9,-31.95,2.1),(153.0,-27.5,2.6),(174.8,-36.85,1.7),(-66.9,10.5,3),(-78.5,-0.2,2),(-82.4,23.1,2.1),(-75.6,6.25,4),
 (-51.2,-30.0,4.1),(-34.9,-8.05,4.2),(-38.5,-12.97,3.9),(-38.5,-3.7,4.1),(-60.0,-3.1,2.3),(47.5,-18.9,3.7),(32.6,0.35,3.8),(28.3,-15.4,3.2),(31.05,-17.8,2.2),(9.7,4.05,4),
 (11.5,3.85,4.3),(-8.0,12.65,2.9),(-1.5,12.4,3.2),(39.8,21.4,2.2),(55.3,25.25,3.5),(58.4,23.6,1.6),(51.7,32.65,2.2),(59.6,36.3,3.3)]
DENSE = [((75, 22, 90, 30.5), 320), ((106, 22, 122, 40), 420), ((105, -8.6, 114.5, -6.0), 140), ((30.6, 24, 31.8, 31.3), 70), ((-5, 43, 30, 55), 320), ((130, 31, 141, 40), 90),
         ((-95, 29, -70, 45), 220), ((3, 5, 10, 12.5), 140), ((88, 21, 92.5, 26), 120), ((70, 28, 76, 33.5), 90), ((76, 8, 82, 20), 160), ((100, 13, 108, 22), 90), ((-48, -24, -40, -18), 60)]


def country(iso):
    r = shapefile.Reader(os.path.join(CB, "ne_10m_admin_0_countries.shp")); f = [i for i, n in enumerate(r.fields[1:]) if n[0] == "ADM0_A3"][0]
    for sr in r.iterShapeRecords():
        if sr.record[f] == iso: return shape(sr.shape.__geo_interface__)


def main():
    L = []
    for s in shapefile.Reader(os.path.join(CB, "ne_10m_land.shp")).shapes():
        g = shape(s.__geo_interface__); L.extend(getattr(g, "geoms", [g]))
    land = prep(unary_union([g for g in L if g.area > 0.5]))
    rng = np.random.default_rng(4)
    dense = []
    for (x0, y0, x1, y1), n in DENSE:
        k = 0
        while k < n:
            p = (rng.uniform(x0, x1), rng.uniform(y0, y1))
            if land.contains(Point(p)): dense.append([round(p[0], 2), round(p[1], 2)]); k += 1
    uni = []
    while len(uni) < 700:
        lon, lat = rng.uniform(-170, 180), math.degrees(math.asin(rng.uniform(-0.82, 0.97)))
        if land.contains(Point(lon, lat)): uni.append([round(lon, 2), round(lat, 2)])
    chn = country("CHN"); chn_main = max(getattr(chn, "geoms", [chn]), key=lambda p: p.area)
    hu = LineString([(98.49, 25.02), (127.49, 50.25)]); ext = affinity.scale(hu, 3, 3)
    parts = split(chn_main, ext).geoms; east = max(parts, key=lambda p: p.centroid.x); west = min(parts, key=lambda p: p.centroid.x)
    can, usa = country("CAN"), country("USA")
    usa_c = max(getattr(usa, "geoms", [usa]), key=lambda p: p.area)
    k = math.cos(math.radians(49))
    strip = affinity.scale(affinity.scale(usa_c, k, 1, origin=(0, 0)).buffer(0.9), 1 / k, 1, origin=(0, 0)).intersection(can)   # ~100 km (≈60 mi) band
    clip = box(-180, -60, 180, 84)
    data = {"wide": rings(L, clip, tol=0.15, min_area=0.4, nd=2),
            "chnE": rings([east], clip, tol=0.03, nd=3), "chnW": rings([west], clip, tol=0.03, nd=3),
            "can": rings(list(getattr(can, "geoms", [can])), box(-142, 41, -50, 84), tol=0.05, min_area=0.3, nd=2),
            "usa": rings([usa_c], box(-130, 24, -60, 50), tol=0.05, nd=2),
            "strip": rings(list(getattr(strip, "geoms", [strip])), box(-142, 41, -50, 60), tol=0.03, min_area=0.02, nd=2),
            "cities": [list(c) for c in CITIES], "dense": dense, "uni": uni}
    out = os.path.join(HERE, "..", "src", "geo_data.js")
    open(out, "w").write("// generated by tools/build_geo.py from Natural Earth 10m (public domain); night lights are stylised\nconst GEO = " + json.dumps(data, separators=(",", ":")) + ";\n")
    print(out, os.path.getsize(out) // 1024, "KB", {k: len(v) for k, v in data.items()})


if __name__ == "__main__":
    main()
