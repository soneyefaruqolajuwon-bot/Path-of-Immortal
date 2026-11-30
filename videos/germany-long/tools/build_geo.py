"""Geometry for "Germany Is Younger Than the United States" (Natural Earth 10m, public domain).
The 300-piece mosaic is an illustrative stand-in for the Holy Roman Empire's 300+ states (not their real borders); merges follow the
script's numbers (~3 dozen in 1806, 39 in 1815). The 1871 German Empire, Prussia and the Austrian Empire are approximated from modern
admin-1 units; the US 'German ancestry' band is simplified from census maps."""
import json, os, sys
import numpy as np
import shapefile
from shapely.geometry import box, shape, MultiPoint, Point
from shapely.ops import unary_union, voronoi_diagram
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "point-roberts", "tools"))
from build_geo import rings  # noqa: E402
HERE = os.path.dirname(os.path.abspath(__file__)); CB = os.path.join(HERE, "..", "..", "canberra", ".cache")
def parts(g): return list(getattr(g, "geoms", [g]))
def big(g): return max(parts(g), key=lambda p: p.area)
_C = {}
def country(iso):
    if not _C:
        r = shapefile.Reader(os.path.join(CB, "ne_10m_admin_0_countries.shp")); f = [i for i, n in enumerate(r.fields[1:]) if n[0] == "ADM0_A3"][0]
        for sr in r.iterShapeRecords(): _C[sr.record[f]] = shape(sr.shape.__geo_interface__)
    return _C[iso]
_A = None
def adm1(a3, names):
    global _A
    if _A is None:
        ar = shapefile.Reader(os.path.join(CB, "adm1", "ne_10m_admin_1_states_provinces.shp")); fl = [n[0] for n in ar.fields[1:]]
        ia, inm, ip = fl.index("adm0_a3"), fl.index("name"), fl.index("postal")
        _A = [(r.record[ia], r.record[inm], r.record[ip], shape(r.shape.__geo_interface__)) for r in ar.iterShapeRecords()]
    return unary_union([g for a, n, p, g in _A if a == a3 and (n in names or p in names)])
def kmeans(P, k, seed):
    rng = np.random.default_rng(seed); C = P[rng.choice(len(P), k, replace=False)]
    for _ in range(30):
        lab = np.argmin(((P[:, None, :] - C[None]) ** 2).sum(-1), 1)
        C = np.array([P[lab == j].mean(0) if (lab == j).any() else C[j] for j in range(k)])
    return lab


def main():
    L = []
    for s in shapefile.Reader(os.path.join(CB, "ne_10m_land.shp")).shapes():
        g = shape(s.__geo_interface__); L.extend(parts(g))
    WB = box(-135, 18, 50, 74); EU = box(-12, 35, 32, 62)
    deu, fra, aut, cze, dnk = (country(c) for c in ("DEU", "FRA", "AUT", "CZE", "DNK"))
    usa48 = big(country("USA")); can = country("CAN")
    emp = unary_union([deu, adm1("POL", ["West Pomeranian", "Pomeranian", "Warmian-Masurian", "Lubusz", "Lower Silesian", "Opole", "Greater Poland", "Kuyavian-Pomeranian"]),
                       adm1("RUS", ["Kaliningrad"]), adm1("FRA", ["Bas-Rhin", "Haute-Rhin", "Moselle"])]).buffer(0.03).buffer(-0.03)
    south = adm1("DEU", ["Bayern", "Baden-Württemberg"]).union(adm1("FRA", ["Bas-Rhin", "Haute-Rhin", "Moselle"])).buffer(0.02).buffer(-0.02)
    north = emp.difference(south)
    prussia06 = emp.intersection(box(10.6, 51.2, 23, 56)).union(adm1("POL", ["Lower Silesian", "Opole"])).buffer(0.02).buffer(-0.02)
    ausemp = unary_union([aut, cze, country("HUN"), country("SVK"), country("SVN"), country("HRV")]).buffer(0.03).buffer(-0.03)
    hre = unary_union([deu, aut, cze, country("BEL"), country("LUX")]).buffer(0.02).buffer(-0.02); hre = big(hre).simplify(0.02)
    rng = np.random.default_rng(7); pts = []; x0, y0, x1, y1 = hre.bounds
    while len(pts) < 300:
        p = (rng.uniform(x0, x1), rng.uniform(y0, y1))
        if hre.contains(Point(p)): pts.append(p)
    P = np.array(pts); vor = voronoi_diagram(MultiPoint(pts), envelope=box(x0 - 2, y0 - 2, x1 + 2, y1 + 2))
    cells, cpt = [], []
    for c in vor.geoms:
        g = c.intersection(hre)
        if g.is_empty: continue
        g = big(g); i = int(np.argmin(((P - np.array(g.representative_point().coords[0])) ** 2).sum(1))); cells.append(g); cpt.append(i)
    lab36, lab39 = kmeans(P, 36, 3), kmeans(P, 39, 5)
    c36 = [int(lab36[i]) for i in cpt]; c39 = [int(lab39[i]) for i in cpt]
    ac = unary_union([aut, cze]); lc = unary_union([country("BEL"), country("LUX")])
    kind = []   # 0 German lands, 1 Austrian lands, 2 Low Countries
    for g in cells:
        q = g.representative_point(); kind.append(1 if ac.contains(q) else 2 if lc.contains(q) else 0)
    zoll = [1 if k == 0 and not (6.5 < g.representative_point().x < 11.2 and g.representative_point().y > 52.3) else 0 for k, g in zip(kind, cells)]
    def unions(labs, k):
        out = []
        for j in range(k):
            g = unary_union([cells[n] for n in range(len(cells)) if labs[n] == j])
            for p in parts(g):
                if p.area > 0.0005: out.append([j] + [round(float(v), 3) for v in np.asarray(p.exterior.coords)[:-1].ravel()])
        return out
    tex = big(adm1("USA", ["TX"]))
    GER = ["WA", "OR", "ID", "MT", "WY", "ND", "SD", "NE", "KS", "CO", "MN", "IA", "WI", "IL", "IN", "OH", "MI", "MO", "PA"]
    ROUTE = ["NY", "PA", "OH", "IN", "IL"]
    st = {}
    for p in sorted(set(GER + ROUTE + ["NJ"])): st[p] = rings(parts(adm1("USA", [p])), WB, tol=0.03, min_area=0.02, nd=2)
    data = {"wide": rings(L, WB, tol=0.05, min_area=0.08, nd=2), "eu": rings(L, EU, tol=0.02, min_area=0.01, nd=3),
            "usa": rings([usa48], WB, tol=0.04, nd=2), "can": rings(parts(can), WB, tol=0.06, min_area=0.3, nd=2),
            "deu": rings(parts(deu), EU, tol=0.02, min_area=0.01, nd=3), "fra": rings(parts(fra), EU, tol=0.02, min_area=0.05, nd=3),
            "aut": rings(parts(aut), EU, tol=0.02, nd=3), "dnk": rings(parts(dnk), EU, tol=0.02, min_area=0.02, nd=3),
            "emp": rings(parts(emp), EU, tol=0.02, min_area=0.02, nd=3), "south": rings(parts(south), EU, tol=0.02, min_area=0.02, nd=3),
            "north": rings(parts(north), EU, tol=0.02, min_area=0.02, nd=3), "prussia06": rings(parts(prussia06), EU, tol=0.02, min_area=0.02, nd=3),
            "ausemp": rings(parts(ausemp), EU, tol=0.03, min_area=0.02, nd=3), "hre": rings([hre], EU, nd=3),
            "cells": [[round(float(v), 3) for v in np.asarray(g.exterior.coords)[:-1].ravel()] for g in cells],
            "cc": [[round(g.representative_point().x, 3), round(g.representative_point().y, 3)] for g in cells],
            "kind": kind, "zoll": zoll, "c36": c36, "c39": c39, "u36": unions(c36, 36), "u39": unions(c39, 39),
            "tex": rings([tex], WB, tol=0.02, nd=3), "st": st, "ger": GER, "route": ROUTE}
    out = os.path.join(HERE, "..", "src", "geo_data.js")
    open(out, "w").write("// generated by tools/build_geo.py from Natural Earth 10m (public domain); mosaic and historical borders are illustrative approximations\nconst GEO = " + json.dumps(data, separators=(",", ":")) + ";\n")
    print(out, os.path.getsize(out) // 1024, "KB", {k: len(v) for k, v in data.items()})


if __name__ == "__main__":
    main()
