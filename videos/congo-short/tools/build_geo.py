"""Natural Earth 10m (public domain): world land (wide + detail), Congo / Mississippi / St Lawrence / Columbia rivers, Great Lakes, DR Congo."""
import json, os
import numpy as np, shapefile
from shapely.geometry import shape, box
from shapely.ops import unary_union
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, "..", "..")
CB, FB, CL = (os.path.join(V, d, ".cache") for d in ("canberra", "france-brazil", "canada-long"))
def rings(g, tol, minA=0.0):
    out = []
    for p in getattr(g, "geoms", [g]):
        if p.is_empty or p.area < minA: continue
        p = p.simplify(tol, preserve_topology=True)
        for r in [p.exterior, *p.interiors]:
            out.append([round(v, 3) for v in np.asarray(r.coords).ravel()])
    return out
land = unary_union([shape(s) for s in shapefile.Reader(os.path.join(CB, "ne_10m_land.shp")).shapes()])
wide = rings(land.intersection(box(-180, -60, 180, 84)), 0.18, 0.4)
det = rings(land.intersection(box(-130, -40, 60, 62)), 0.035, 0.02)
riv = {}
want = {"Congo": "congo", "Lualaba": "congo", "Mississippi": "miss", "Ohio": "trib", "Missouri": "trib", "Saint Lawrence": "stl", "Columbia": "col", "Kasai": "trib2"}
for rec in shapefile.Reader(os.path.join(FB, "ne_10m_rivers_lake_centerlines.shp")).shapeRecords():
    k = want.get(rec.record["name"]);
    if not k: continue
    g = shape(rec.shape.__geo_interface__)
    for ln in getattr(g, "geoms", [g]): riv.setdefault(k, []).append([round(v, 3) for v in np.asarray(ln.simplify(0.02).coords).ravel()])
lakes = []
for rec in shapefile.Reader(os.path.join(CL, "ne_10m_lakes.shp")).shapeRecords():
    if rec.record["name"] in ("Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario"):
        lakes += rings(shape(rec.shape.__geo_interface__), 0.02)
cod = []
for rec in shapefile.Reader(os.path.join(CB, "ne_10m_admin_0_countries.shp")).shapeRecords():
    if rec.record["ADM0_A3"] == "COD": cod = rings(shape(rec.shape.__geo_interface__), 0.03)
out = os.path.join(HERE, "..", "src", "geo_data.js")
open(out, "w").write("const GEO = " + json.dumps({"wide": wide, "det": det, "riv": riv, "lakes": lakes, "cod": cod}, separators=(",", ":")) + ";\n")
print(os.path.getsize(out) // 1024, "KB", {k: len(v) for k, v in riv.items()}, len(lakes), len(cod))
