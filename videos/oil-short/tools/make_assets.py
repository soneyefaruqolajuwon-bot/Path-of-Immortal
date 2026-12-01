"""SVG kit for the oil-curse Short -> ../assets/*.svg. People who act for a country wear its flag as a cape (house rule);
ordinary people (shopkeeper, customers) wear plain clothes. Hands are drawn on top of every prop."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
PR, INK, svg = GM.PR, GM.INK, GM.PR.svg
star_pts = PR.star_pts
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN, SKIN2, SKIN3 = "#F2C9A0", "#D9A57A", "#8D5A3B"


def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y, c=SKIN): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{c}" stroke="{INK}" stroke-width="4"/>'
def flag_sgp(x, y, w, h):
    cx, cy, r = x + w * 0.24, y + h * 0.25, h * 0.15
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h / 2}" fill="#EF3340"/><rect x="{x}" y="{y + h / 2}" width="{w}" height="{h / 2}" fill="#FFFFFF"/>'
    s += f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="{r:.0f}" fill="#FFF"/><circle cx="{cx + r * 0.35:.0f}" cy="{cy:.0f}" r="{r * 0.85:.0f}" fill="#EF3340"/>'
    for i in range(5):
        a = -math.pi / 2 + i * 2 * math.pi / 5; s += f'<polygon points="{star_pts(cx + r * 1.1 + r * 0.55 * math.cos(a), cy + r * 0.55 * math.sin(a), r * 0.18)}" fill="#FFF"/>'
    return s
def flag_ven(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#FFCC00", "#00247D", "#CF142B")))
    for i in range(8):
        a = math.pi * (0.15 + 0.7 * i / 7); s += f'<polygon points="{star_pts(x + w / 2 - h * 0.28 * math.cos(a), y + h * 0.62 - h * 0.25 * math.sin(a), h * 0.035)}" fill="#FFF"/>'
    return s
def flag_bwa(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#75AADB"/><rect x="{x}" y="{y + h * 0.375:.1f}" width="{w}" height="{h * 0.25:.1f}" fill="#FFFFFF"/>'
            f'<rect x="{x}" y="{y + h * 0.42:.1f}" width="{w}" height="{h * 0.16:.1f}" fill="#000000"/>')
TEARS = (f'<path d="M{CX - HR * 0.38:.0f},{HY + HR * 0.05:.0f} q-12,40 0,64 q12,-24 0,-64 Z" fill="#7FD3FF" stroke="{INK}" stroke-width="3"/>'
         f'<path d="M{CX + HR * 0.38:.0f},{HY + HR * 0.05:.0f} q-12,40 0,64 q12,-24 0,-64 Z" fill="#7FD3FF" stroke="{INK}" stroke-width="3"/>'
         f'<path d="M{CX - HR * 0.55:.0f},{HY - HR * 0.42:.0f} L{CX - HR * 0.2:.0f},{HY - HR * 0.3:.0f} M{CX + HR * 0.55:.0f},{HY - HR * 0.42:.0f} L{CX + HR * 0.2:.0f},{HY - HR * 0.3:.0f}" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>')
HAIR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX - HR:.0f},{HY - HR * 1.1:.0f} {CX:.0f},{HY - HR * 1.05:.0f} Q{CX + HR:.0f},{HY - HR * 1.1:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Z" fill="#2A2A2E"/>'
CAP = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.5:.0f} Q{CX:.0f},{HY - HR * 1.5:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.5:.0f} Z" fill="#3E5A2A" stroke="{INK}" stroke-width="5"/>'
       f'<path d="M{CX - HR * 0.9:.0f},{HY - HR * 0.52:.0f} Q{CX:.0f},{HY - HR * 0.2:.0f} {CX + HR * 0.9:.0f},{HY - HR * 0.52:.0f} Z" fill="{INK}"/><polygon points="{star_pts(CX, HY - HR * 0.95, HR * 0.18)}" fill="#F4D03F"/>')
def bag(x, y, col, label):
    return (f'<path d="M{x - 26:.0f},{y + 6:.0f} q0,-26 26,-26 q26,0 26,26" fill="none" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="{x - 40:.0f}" y="{y + 6:.0f}" width="80" height="86" rx="6" fill="{col}" stroke="{INK}" stroke-width="5"/><text x="{x:.0f}" y="{y + 62:.0f}" font-family="Montserrat" font-weight="800" font-size="26" text-anchor="middle" fill="#FFF">{label}</text>')


def plain(name, o, extra=""):
    parts, _ = PR.chibi(o)
    open(os.path.join(OUT, f"{name}.svg"), "w").write(svg(300, 520, f'<g transform="translate(0,80)">{"".join(parts)}{extra}</g>'))


def main():
    os.makedirs(OUT, exist_ok=True)
    # Singapore's leader in tears (1965)
    hx, hy = hand("rarm", -112)
    GM.caped_person("sg_cry", flag_sgp, dict(coat="#F4F1EA", pants="#2B2B33", head=SKIN2, rarm=-112, larm=150, face="flat", tie="#2B2B33"), arms_extra=HAIR + TEARS + handdot(hx, hy, SKIN2))
    GM.caped_person("sg_proud", flag_sgp, dict(coat="#F4F1EA", pants="#2B2B33", head=SKIN2, rarm=-50, larm=150, face="smile", tie="#2B2B33"), arms_extra=HAIR)
    # Venezuelan shopper with two bags (hands on top of the handles)
    ra, la = 70, 110; rx, ry = hand("rarm", ra); lx, ly = hand("larm", la)
    GM.caped_person("ve_shopper", flag_ven, dict(coat="#C9A227", pants="#2B2B33", head=SKIN2, rarm=ra, larm=la, face="smile", shades=True), arms_extra=HAIR + bag(rx + 4, ry - 6, "#E63946", "x2") + bag(lx - 4, ly - 6, "#3A86FF", "x2") + handdot(rx, ry - 20, SKIN2) + handdot(lx, ly - 20, SKIN2))
    # a Venezuelan leader turning his back on the people, money bag in hand
    ra = 40; rx, ry = hand("rarm", ra)
    mb = f'<path d="M{rx - 34:.0f},{ry + 6:.0f} Q{rx - 48:.0f},{ry + 80:.0f} {rx:.0f},{ry + 82:.0f} Q{rx + 48:.0f},{ry + 80:.0f} {rx + 34:.0f},{ry + 6:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="5"/><text x="{rx:.0f}" y="{ry + 62:.0f}" font-family="Montserrat" font-weight="800" font-size="34" text-anchor="middle" fill="{INK}">$</text>'
    GM.caped_person("ve_leader", flag_ven, dict(coat="#3E5A2A", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="flat", crossbelt=True), arms_extra=CAP + mb + handdot(rx, ry, SKIN2))
    # Botswana holding a big diamond up (hand on top)
    ra = -60; rx, ry = hand("rarm", ra)
    dia = f'<g transform="translate({rx:.0f},{ry - 50:.0f})"><polygon points="-40,-20 -20,-44 20,-44 40,-20 0,36" fill="#BFF3FF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-40,-20 H40 M-20,-44 L-8,-20 L0,36 L8,-20 L20,-44" stroke="#5AB8D6" stroke-width="3" fill="none"/></g>'
    GM.caped_person("bw_diamond", flag_bwa, dict(coat="#2E3B55", pants="#2B2B33", head=SKIN3, rarm=ra, larm=150, face="smile"), arms_extra=dia + handdot(rx, ry, SKIN3))
    # shopkeeper + customers (plain clothes)
    plain("shopkeeper", dict(coat="#F4F1EA", pants="#3A3A40", rarm=-40, larm=150, face="smile", tie="#B5523B"), f'<rect x="{CX - 50}" y="{FEET - S * 0.45:.0f}" width="100" height="{S * 0.3:.0f}" rx="10" fill="#B5523B" stroke="{INK}" stroke-width="4"/>')
    for i, (coat, face) in enumerate((("#3A86FF", "smile"), ("#2A9D8F", "smile"), ("#E63946", "smile"))):
        plain(f"cust{i}", dict(coat=coat, pants="#2B2B33", rarm=150 if i % 2 else 30, larm=30 if i % 2 else 150, face=face))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
