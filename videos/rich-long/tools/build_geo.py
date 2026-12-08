"""Natural Earth 10m (public domain) for 'Why are some countries rich and others poor?' (Mercator, lon/lat rings).
band = illustrative 'mild + within ~100 km of a coast or navigable river' land (after Mellinger, Sachs & Gallup 2000)."""
import json, os
import numpy as np, shapefile
from shapely.geometry import shape, box
from shapely.ops import unary_union
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, "..", "..")
CB, FB, CL = (os.path.join(V, d, ".cache") for d in ("canberra", "france-brazil", "canada-long"))
def rings(g, tol, minA=0.0):
    out = []
    for p in getattr(g, "geoms", [g]):
        if p.is_empty or p.geom_type != "Polygon" or p.area < minA: continue
        p = p.simplify(tol, preserve_topology=True)
        for r in [p.exterior, *p.interiors]:
            out.append([round(v, 3) for v in np.asarray(r.coords).ravel()])
    return out
def lines(g, tol):
    return [[round(v, 3) for v in np.asarray(l.simplify(tol).coords).ravel()] for l in getattr(g, "geoms", [g])]
land = unary_union([shape(s) for s in shapefile.Reader(os.path.join(CB, "ne_10m_land.shp")).shapes()]).intersection(box(-180, -58, 180, 84))
G = {"wide": rings(land, 0.15, 0.3), "det": rings(land, 0.03, 0.01)}
LANDLOCKED = ["ETH", "SDS", "UGA", "RWA", "BDI", "CAF", "TCD", "NER", "MLI", "BFA", "ZMB", "ZWE", "MWI", "BWA", "LSO", "SWZ"]
WANT = {"BOL": "bol", "CHL": "chl", "PER": "per", "KOR": "kor", "PRK": "prk", "CHE": "che", "SGP": "sgp", "COD": "cod", "TUR": "tur", "KEN": "ken", "UGA": "uga", "RWA": "rwa", "ESP": "esp", "CHN": "chn", "MEX": "mex", "USA": "usa", "NLD": "nld", "DEU": "deu", "FRA": "fra", "ITA": "ita", "AUT": "aut"}
ll = []
for rec in shapefile.Reader(os.path.join(CB, "ne_10m_admin_0_countries.shp")).shapeRecords():
    a3 = rec.record["ADM0_A3"]; g = shape(rec.shape.__geo_interface__)
    if a3 in WANT: G[WANT[a3]] = rings(g, 0.02 if a3 not in ("SGP",) else 0.002, 0.0)
    if a3 in LANDLOCKED: ll.append(g)
print("landlocked found", len(ll))
G["landlocked"] = rings(unary_union(ll), 0.03)
for rec in shapefile.Reader(os.path.join(CB, "adm1", "ne_10m_admin_1_states_provinces.shp")).shapeRecords():
    if rec.record["adm0_a3"] == "CHL" and rec.record["name"] == "Antofagasta": G["antof"] = rings(shape(rec.shape.__geo_interface__), 0.02)
lk = {"Lago Titicaca": "titicaca", "Lake Superior": "glakes", "Lake Michigan": "glakes", "Lake Huron": "glakes", "Lake Erie": "glakes", "Lake Ontario": "glakes"}
for rec in shapefile.Reader(os.path.join(CL, "ne_10m_lakes.shp")).shapeRecords():
    k = lk.get(rec.record["name"])
    if k: G.setdefault(k, []).extend(rings(shape(rec.shape.__geo_interface__), 0.01))
RV = {"Congo": "congo", "Lualaba": "congo", "Mississippi": "miss", "Ohio": "trib", "Missouri": "trib", "Saint Lawrence": "stl", "Rhine": "rhine", "Rhein": "rhine", "Danube": "nav", "Donau": "nav", "Volga": "nav", "Yangtze": "nav", "Chang Jiang": "nav", "Rhône": "nav"}
riv, nav = {}, []
for rec in shapefile.Reader(os.path.join(FB, "ne_10m_rivers_lake_centerlines.shp")).shapeRecords():
    k = RV.get(rec.record["name"])
    if not k: continue
    g = shape(rec.shape.__geo_interface__); nav.append(g)
    if k != "nav": riv.setdefault(k, []).extend(lines(g, 0.02))
G["riv"] = riv
# the 'aha' band: mild latitudes, within ~1 degree (~60 mi) of a coast or a navigable river
L = land.simplify(0.1)
near = unary_union([L.boundary.buffer(0.9, 6)] + [g.buffer(0.9, 6) for g in nav])
mild = unary_union([box(-180, 23.5, 180, 60), box(-180, -50, 180, -23.5)])
band = L.intersection(near).intersection(mild)
band = band.difference(box(-180, 59, -10, 84))   # no Greenland/Arctic Canada coast
G["band"] = rings(band, 0.08, 0.05)
print("band area share of land", round(band.area / L.area, 3))
out = os.path.join(HERE, "..", "src", "geo_data.js")
open(out, "w").write("const GEO = " + json.dumps(G, separators=(",", ":")) + ";\n")
print(os.path.getsize(out) // 1024, "KB", {k: len(v) for k, v in G.items() if k != "riv"}, {k: len(v) for k, v in riv.items()})
