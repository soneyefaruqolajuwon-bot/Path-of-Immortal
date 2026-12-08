"""Extra characters for the Svalbard long-form -> ../assets/*.svg (builds on the Svalbard Short's and the Arctic long-form's)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("sv_assets", os.path.join(HERE, "..", "..", "svalbard-short", "tools", "make_assets.py"))
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
A, K = S.A, S.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, CX, HY, HR, SKIN = K.GM, K.INK, K.hand, K.handdot, K.CX, K.HY, K.HR, K.SKIN


def flag_eu(x, y, w, h):
    cx, cy, R, r = x + w / 2, y + h / 2, h * 0.33, h * 0.055
    stars = ""
    for k in range(12):
        sx, sy = cx + R * math.cos(k * math.pi / 6), cy + R * math.sin(k * math.pi / 6)
        pts = " ".join(f"{sx + (r if i % 2 == 0 else r * 0.42) * math.cos(-math.pi / 2 + i * math.pi / 5):.1f},{sy + (r if i % 2 == 0 else r * 0.42) * math.sin(-math.pi / 2 + i * math.pi / 5):.1f}" for i in range(10))
        stars += f'<polygon points="{pts}" fill="#FFCC00"/>'
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#003399"/>' + stars


CAPT = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.7:.0f} Q{CX - HR * 1.1:.0f},{HY - HR * 1.35:.0f} {CX:.0f},{HY - HR * 1.4:.0f} Q{CX + HR * 1.1:.0f},{HY - HR * 1.35:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.7:.0f} Z" fill="#FFFFFF" stroke="{INK}" stroke-width="5"/>'
        f'<rect x="{CX - HR * 0.98:.0f}" y="{HY - HR * 0.82:.0f}" width="{HR * 1.96:.0f}" height="{HR * 0.24:.0f}" fill="#1F2E55" stroke="{INK}" stroke-width="3"/>'
        f'<circle cx="{CX:.0f}" cy="{HY - HR * 0.7:.0f}" r="{HR * 0.13:.0f}" fill="#E0B43A" stroke="{INK}" stroke-width="3"/>'
        f'<path d="M{CX - HR * 0.2:.0f},{HY - HR * 0.6:.0f} Q{CX + HR * 0.5:.0f},{HY - HR * 0.42:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.6:.0f}" fill="{INK}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>')
TOPHAT = (f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 1.9:.0f}" width="{HR * 1.24:.0f}" height="{HR * 1.2:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 0.98:.0f}" width="{HR * 1.24:.0f}" height="{HR * 0.2:.0f}" fill="#8A1C1C"/>'
          f'<rect x="{CX - HR * 1.05:.0f}" y="{HY - HR * 0.8:.0f}" width="{HR * 2.1:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#1E1E22" stroke="{INK}" stroke-width="4"/>')


def main():
    ra = -40; rx, ry = hand("rarm", ra); ta = -70; tx, ty = hand("rarm", ta)
    GM.caped_person("eu_talk", flag_eu, dict(coat="#1F2E55", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile", tie="#FFCC00"), arms_extra=K.HAIR + handdot(tx, ty))
    GM.caped_person("ru_talk", A.flag_rus, dict(coat="#3B4A3A", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile"), arms_extra=A.N.USHANKA + handdot(tx, ty))
    GM.caped_person("ru_capt", A.flag_rus, dict(coat="#1F2E55", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile"), arms_extra=CAPT + handdot(tx, ty))
    GM.caped_person("no_insp", A.flag_nor, dict(coat="#00205B", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=A.NAVYCAP + A.scroll(rx, ry, "INSPECT") + handdot(rx, ry))
    GM.caped_person("us_biz", K.flag_usa, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#B22234"), arms_extra=TOPHAT + S.pickaxe(rx, ry) + handdot(rx, ry))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
