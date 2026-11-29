"""SVG kit for the 95%-on-10% Short -> ../assets/*.svg. People who act for a country wear its flag as a cape (house rule); hands on top of props."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
PR, INK = GM.PR, GM.INK
star_pts = PR.star_pts
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN = "#F2C9A0"
def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{SKIN}" stroke="{INK}" stroke-width="4"/>'
def flag_chn(x, y, w, h):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#DE2910"/><polygon points="{star_pts(x + w * 0.17, y + h * 0.27, h * 0.15)}" fill="#FFDE00"/>'
    for a, b in ((0.33, 0.1), (0.4, 0.2), (0.4, 0.35), (0.33, 0.45)): out += f'<polygon points="{star_pts(x + w * a, y + h * b, h * 0.05)}" fill="#FFDE00"/>'
    return out
def flag_can(x, y, w, h):
    cx, cy, r = x + w / 2, y + h * 0.52, h * 0.3
    leaf = f'<polygon points="{star_pts(cx, cy - r * 0.1, r)}" fill="#D52B1E"/><rect x="{cx - r * 0.06:.0f}" y="{cy + r * 0.4:.0f}" width="{r * 0.12:.0f}" height="{r * 0.5:.0f}" fill="#D52B1E"/>'
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/><rect x="{x}" y="{y}" width="{w * 0.25}" height="{h}" fill="#D52B1E"/><rect x="{x + w * 0.75}" y="{y}" width="{w * 0.25}" height="{h}" fill="#D52B1E"/>' + leaf
GLASSES = (f'<circle cx="{CX - HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/>'
           f'<circle cx="{CX + HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/><line x1="{CX - HR * 0.14:.0f}" y1="{HY - HR * 0.05:.0f}" x2="{CX + HR * 0.14:.0f}" y2="{HY - HR * 0.05:.0f}" stroke="{INK}" stroke-width="5"/>')
HAIR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX - HR:.0f},{HY - HR * 1.1:.0f} {CX:.0f},{HY - HR * 1.05:.0f} Q{CX + HR:.0f},{HY - HR * 1.1:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Z" fill="#1A1A1E"/>'
TOQUE = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 2.0:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.4:.0f} Z" fill="#D52B1E" stroke="{INK}" stroke-width="5"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.25:.0f}" r="{HR * 0.22:.0f}" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/><rect x="{CX - HR:.0f}" y="{HY - HR * 0.55:.0f}" width="{HR * 2:.0f}" height="{HR * 0.25:.0f}" rx="8" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>'


def main():
    os.makedirs(OUT, exist_ok=True)
    # Hu Huanyong, the geographer, holding a pencil up (hand on top of the pencil)
    ra = -35; rx, ry = hand("rarm", ra)
    pencil = f'<g transform="rotate(-30 {rx:.0f} {ry:.0f})"><rect x="{rx - 9:.0f}" y="{ry - 95:.0f}" width="18" height="100" fill="#F4D03F" stroke="{INK}" stroke-width="4"/><polygon points="{rx - 9:.0f},{ry - 95:.0f} {rx + 9:.0f},{ry - 95:.0f} {rx:.0f},{ry - 120:.0f}" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/></g>'
    GM.caped_person("hu", flag_chn, dict(coat="#3A4A5A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HAIR + GLASSES + pencil + handdot(rx, ry))
    GM.caped_person("hu_point", flag_chn, dict(coat="#3A4A5A", pants="#2B2B33", head=SKIN, rarm=-60, larm=150, face="panic"), arms_extra=HAIR + GLASSES)
    GM.caped_person("canada", flag_can, dict(coat="#7A1F1F", pants="#2B2B33", head=SKIN, rarm=-40, larm=150, face="smile"), arms_extra=TOQUE)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
