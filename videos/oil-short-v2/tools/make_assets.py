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


def flag_nor(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#BA0C2F"/><rect x="{x + w * 0.29:.1f}" y="{y}" width="{w * 0.18:.1f}" height="{h}" fill="#FFF"/><rect x="{x}" y="{y + h * 0.39:.1f}" width="{w}" height="{h * 0.22:.1f}" fill="#FFF"/>'
            f'<rect x="{x + w * 0.33:.1f}" y="{y}" width="{w * 0.1:.1f}" height="{h}" fill="#00205B"/><rect x="{x}" y="{y + h * 0.44:.1f}" width="{w}" height="{h * 0.12:.1f}" fill="#00205B"/>')
CHEF = f'<rect x="{CX - HR * 0.7:.0f}" y="{HY - HR * 1.2:.0f}" width="{HR * 1.4:.0f}" height="{HR * 0.7:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX - HR * 0.45:.0f}" cy="{HY - HR * 1.35:.0f}" r="{HR * 0.4:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX + HR * 0.45:.0f}" cy="{HY - HR * 1.35:.0f}" r="{HR * 0.4:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.55:.0f}" r="{HR * 0.45:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/>'
TOPHAT = (f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 1.75:.0f}" width="{HR * 1.24:.0f}" height="{HR * 1.05:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 0.95:.0f}" width="{HR * 1.24:.0f}" height="{HR * 0.18:.0f}" fill="#C9A227"/>'
          f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.72:.0f}" rx="{HR * 1.05:.0f}" ry="{HR * 0.16:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>')
MONO = f'<circle cx="{CX + HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.22:.0f}" fill="none" stroke="#C9A227" stroke-width="5"/><path d="M{CX + HR * 0.55:.0f},{HY + HR * 0.1:.0f} q10,40 -6,70" stroke="#C9A227" stroke-width="3" fill="none"/>'
MUST = f'<path d="M{CX - HR * 0.45:.0f},{HY + HR * 0.28:.0f} Q{CX:.0f},{HY + HR * 0.05:.0f} {CX + HR * 0.45:.0f},{HY + HR * 0.28:.0f} Q{CX:.0f},{HY + HR * 0.18:.0f} {CX - HR * 0.45:.0f},{HY + HR * 0.28:.0f} Z" fill="#E8E8E8" stroke="{INK}" stroke-width="3"/>'
def plate(x, y, food):
    return (f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="62" ry="16" fill="#FFF" stroke="{INK}" stroke-width="5"/>' + food)


def main():
    os.makedirs(OUT, exist_ok=True)
    GM.caped_person("sg_proud", flag_sgp, dict(coat="#F4F1EA", pants="#2B2B33", head=SKIN2, rarm=-50, larm=150, face="smile", tie="#2B2B33"), arms_extra=HAIR)
    # Venezuelan shopper with two bags (hands on top of the handles)
    ra, la = 70, 110; rx, ry = hand("rarm", ra); lx, ly = hand("larm", la)
    GM.caped_person("ve_shopper", flag_ven, dict(coat="#C9A227", pants="#2B2B33", head=SKIN2, rarm=ra, larm=la, face="smile", shades=True), arms_extra=HAIR + bag(rx + 4, ry - 6, "#E63946", "x2") + bag(lx - 4, ly - 6, "#3A86FF", "x2") + handdot(rx, ry - 20, SKIN2) + handdot(lx, ly - 20, SKIN2))
    # Venezuela's president (1974) holding up a signed decree (hand on top of the scroll)
    ra = -40; rx, ry = hand("rarm", ra)
    scroll = (f'<g transform="translate({rx - 40:.0f},{ry - 72:.0f}) rotate(6)"><rect x="-46" y="-62" width="92" height="124" fill="#F4EBD3" stroke="{INK}" stroke-width="5"/>'
              f'<rect x="-54" y="-70" width="108" height="16" rx="8" fill="#D9C79A" stroke="{INK}" stroke-width="4"/><rect x="-54" y="54" width="108" height="16" rx="8" fill="#D9C79A" stroke="{INK}" stroke-width="4"/>'
              f'<text x="0" y="-22" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="middle" fill="{INK}">DECREE</text>'
              f'<path d="M-30,0 H30 M-30,14 H30 M-30,28 H14" stroke="#8A7A5A" stroke-width="4"/><path d="M-20,44 q10,-14 18,0 t20,-4" stroke="#1F3B73" stroke-width="4" fill="none"/></g>')
    GM.caped_person("ve_pres", flag_ven, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile", tie="#CF142B"), arms_extra=HAIR + scroll + handdot(rx, ry, SKIN2))
    # Venezuelan leaving with a suitcase (hand on top of the handle)
    ra = 70; rx, ry = hand("rarm", ra)
    case = f'<rect x="{rx - 40:.0f}" y="{ry - 4:.0f}" width="80" height="62" rx="8" fill="#8B5A2B" stroke="{INK}" stroke-width="5"/><path d="M{rx - 16:.0f},{ry - 4:.0f} v-12 h32 v12" fill="none" stroke="{INK}" stroke-width="5"/>'
    GM.caped_person("ve_leave", flag_ven, dict(coat="#3A86FF", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="flat"), arms_extra=HAIR + case + handdot(rx, ry - 12, SKIN2))
    # the rich uncle paying every check (hand on top of the cash)
    ra = -30; rx, ry = hand("rarm", ra)
    cash = f'<g transform="translate({rx - 34:.0f},{ry - 30:.0f}) rotate(-12)"><rect x="-44" y="-26" width="88" height="52" rx="6" fill="#7BC47F" stroke="{INK}" stroke-width="5"/><circle cx="0" cy="0" r="14" fill="none" stroke="#2E7D32" stroke-width="4"/><text x="0" y="8" font-family="Montserrat" font-weight="800" font-size="22" text-anchor="middle" fill="#2E7D32">$</text></g>'
    plain("uncle", dict(coat="#5B2A86", pants="#2B2B33", rarm=ra, larm=150, face="smile", tie="#C9A227"), TOPHAT + MONO + MUST + cash + handdot(rx, ry))
    # the lazy chef with a sad plate, and Singapore's chef with a great one (hands on top of the plates)
    ra = -35; rx, ry = hand("rarm", ra); rx0 = rx; rx = rx - 50
    sad = f'<path d="M{rx - 22:.0f},{ry - 18:.0f} q14,-16 30,0 q-14,10 -30,0 Z" fill="#7C8A4E" stroke="{INK}" stroke-width="4"/><path d="M{rx - 6:.0f},{ry - 40:.0f} q6,-10 0,-18 M{rx + 12:.0f},{ry - 38:.0f} q6,-10 0,-18" stroke="#7C8A4E" stroke-width="4" fill="none"/>'
    plain("chef_lazy", dict(coat="#F4F1EA", pants="#3A3A40", rarm=ra, larm=150, face="flat"), CHEF + plate(rx - 6, ry - 6, sad) + handdot(rx0, ry))
    good = (f'<ellipse cx="{rx - 6:.0f}" cy="{ry - 22:.0f}" rx="40" ry="18" fill="#E9A23B" stroke="{INK}" stroke-width="4"/><circle cx="{rx - 22:.0f}" cy="{ry - 32:.0f}" r="9" fill="#E63946" stroke="{INK}" stroke-width="3"/><circle cx="{rx + 8:.0f}" cy="{ry - 34:.0f}" r="9" fill="#5FAF4E" stroke="{INK}" stroke-width="3"/>'
            f'<path d="M{rx - 14:.0f},{ry - 50:.0f} q6,-12 0,-22 M{rx + 4:.0f},{ry - 52:.0f} q6,-12 0,-22" stroke="#CCCCCC" stroke-width="4" fill="none"/>')
    GM.caped_person("sg_chef", flag_sgp, dict(coat="#F4F1EA", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=CHEF + plate(rx - 6, ry - 6, good) + handdot(rx0, ry, SKIN2))
    # a Norwegian holding the piggy bank (hand on top)
    ra = -20; rx, ry = hand("rarm", ra)
    pig = (f'<g transform="translate({rx - 86:.0f},{ry + 10:.0f})"><ellipse cx="0" cy="0" rx="56" ry="40" fill="#F7A8C4" stroke="{INK}" stroke-width="5"/><circle cx="50" cy="-6" r="16" fill="#F7A8C4" stroke="{INK}" stroke-width="5"/>'
           f'<rect x="-14" y="-44" width="28" height="7" rx="3" fill="{INK}"/><rect x="-40" y="30" width="12" height="16" fill="#F7A8C4" stroke="{INK}" stroke-width="4"/><rect x="24" y="30" width="12" height="16" fill="#F7A8C4" stroke="{INK}" stroke-width="4"/><circle cx="54" cy="-8" r="3" fill="{INK}"/></g>')
    GM.caped_person("no_pig", flag_nor, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HAIR.replace("#2A2A2E", "#E3C46B") + pig + handdot(rx, ry))
    for i, (coat, face) in enumerate((("#3A86FF", "smile"), ("#2A9D8F", "smile"), ("#E63946", "smile"))):
        plain(f"cust{i}", dict(coat=coat, pants="#2B2B33", rarm=-35 if i == 1 else 30, larm=150, face=face))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
