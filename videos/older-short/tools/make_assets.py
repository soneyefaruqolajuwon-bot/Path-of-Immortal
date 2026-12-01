"""SVG kit for the 'older than America' Short -> ../assets/*.svg. Every country is a person wearing its flag as a cape;
hands are drawn on top of every prop (house rule)."""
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
def flag_usa(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 13:.1f}" width="{w}" height="{h / 13 + 0.5:.1f}" fill="{"#B22234" if i % 2 == 0 else "#FFFFFF"}"/>' for i in range(13))
    s += f'<rect x="{x}" y="{y}" width="{w * 0.42:.1f}" height="{h * 7 / 13:.1f}" fill="#3C3B6E"/>'
    for i in range(4):
        for j in range(3):
            s += f'<polygon points="{star_pts(x + w * 0.06 + i * w * 0.1, y + h * 0.07 + j * h * 0.15, h * 0.035)}" fill="#FFF"/>'
    return s
def flag_gbr(x, y, w, h):
    cx, cy = x + w / 2, y + h / 2
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#012169"/>'
            f'<path d="M{x},{y} L{x + w},{y + h} M{x + w},{y} L{x},{y + h}" stroke="#FFF" stroke-width="{h * 0.2:.0f}"/>'
            f'<path d="M{x},{y} L{x + w},{y + h} M{x + w},{y} L{x},{y + h}" stroke="#C8102E" stroke-width="{h * 0.07:.0f}"/>'
            f'<path d="M{cx:.0f},{y} V{y + h} M{x},{cy:.0f} H{x + w}" stroke="#FFF" stroke-width="{h * 0.3:.0f}"/>'
            f'<path d="M{cx:.0f},{y} V{y + h} M{x},{cy:.0f} H{x + w}" stroke="#C8102E" stroke-width="{h * 0.17:.0f}"/>')
def flag_npl(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#003893"/><rect x="{x + 10}" y="{y + 10}" width="{w - 20}" height="{h - 20}" fill="#DC143C"/>'
            f'<path d="M{x + w * 0.3:.0f},{y + h * 0.28:.0f} a26,26 0 0 0 52,0 a26,18 0 0 1 -52,0 Z" fill="#FFF"/><circle cx="{x + w * 0.3 + 26:.0f}" cy="{y + h * 0.66:.0f}" r="22" fill="#FFF"/>')
def flag_mar(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#C1272D"/><polygon points="{star_pts(x + w / 2, y + h * 0.48, h * 0.24)}" fill="none" stroke="#006233" stroke-width="7"/>'
def flag_smr(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h / 2}" fill="#FFFFFF"/><rect x="{x}" y="{y + h / 2}" width="{w}" height="{h / 2}" fill="#5EB6E4"/>'
def flag_and(x, y, w, h): return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#10069F", "#FEDF00", "#D50032")))
HAIR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX - HR:.0f},{HY - HR * 1.1:.0f} {CX:.0f},{HY - HR * 1.05:.0f} Q{CX + HR:.0f},{HY - HR * 1.1:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Z" fill="#2A2A2E"/>'
PARTYHAT = (f'<polygon points="{CX - HR * 0.45:.0f},{HY - HR * 0.8:.0f} {CX + HR * 0.45:.0f},{HY - HR * 0.8:.0f} {CX + HR * 0.1:.0f},{HY - HR * 2.0:.0f}" fill="#F4D03F" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
            f'<path d="M{CX - HR * 0.3:.0f},{HY - HR * 1.1:.0f} L{CX + HR * 0.33:.0f},{HY - HR * 1.15:.0f} M{CX - HR * 0.12:.0f},{HY - HR * 1.5:.0f} L{CX + HR * 0.24:.0f},{HY - HR * 1.55:.0f}" stroke="#E63946" stroke-width="7"/><circle cx="{CX + HR * 0.1:.0f}" cy="{HY - HR * 2.02:.0f}" r="12" fill="#E63946" stroke="{INK}" stroke-width="4"/>')
TOPHAT = (f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 1.75:.0f}" width="{HR * 1.24:.0f}" height="{HR * 1.05:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 0.95:.0f}" width="{HR * 1.24:.0f}" height="{HR * 0.18:.0f}" fill="#C8102E"/>'
          f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.72:.0f}" rx="{HR * 1.05:.0f}" ry="{HR * 0.16:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>')
TOPI = (f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.7:.0f} L{CX - HR * 0.6:.0f},{HY - HR * 1.35:.0f} L{CX + HR * 0.7:.0f},{HY - HR * 1.2:.0f} L{CX + HR * 0.72:.0f},{HY - HR * 0.7:.0f} Z" fill="#E9E2D0" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
        f'<path d="M{CX - HR * 0.55:.0f},{HY - HR * 0.95:.0f} l20,-10 l20,12 l20,-12 l20,12 l20,-10 l20,12" stroke="#DC143C" stroke-width="5" fill="none"/>')
FEZ = (f'<path d="M{CX - HR * 0.55:.0f},{HY - HR * 0.75:.0f} L{CX - HR * 0.42:.0f},{HY - HR * 1.55:.0f} L{CX + HR * 0.42:.0f},{HY - HR * 1.55:.0f} L{CX + HR * 0.55:.0f},{HY - HR * 0.75:.0f} Z" fill="#C1272D" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
       f'<path d="M{CX:.0f},{HY - HR * 1.55:.0f} q30,10 26,60" stroke="{INK}" stroke-width="5" fill="none"/><circle cx="{CX + 26:.0f}" cy="{HY - HR * 1.55 + 64:.0f}" r="8" fill="{INK}"/>')
WHITEHAIR = HAIR.replace("#2A2A2E", "#EDEDED")
BEARD = f'<path d="M{CX - HR * 0.75:.0f},{HY + HR * 0.15:.0f} Q{CX - HR * 0.6:.0f},{HY + HR * 1.25:.0f} {CX:.0f},{HY + HR * 1.35:.0f} Q{CX + HR * 0.6:.0f},{HY + HR * 1.25:.0f} {CX + HR * 0.75:.0f},{HY + HR * 0.15:.0f} Q{CX:.0f},{HY + HR * 0.55:.0f} {CX - HR * 0.75:.0f},{HY + HR * 0.15:.0f} Z" fill="#F4F4F4" stroke="{INK}" stroke-width="4"/>'
GLASSES = (f'<circle cx="{CX - HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/>'
           f'<circle cx="{CX + HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/><line x1="{CX - HR * 0.14:.0f}" y1="{HY - HR * 0.05:.0f}" x2="{CX + HR * 0.14:.0f}" y2="{HY - HR * 0.05:.0f}" stroke="{INK}" stroke-width="5"/>')
LONGGREY = f'<path d="M{CX - HR * 1.0:.0f},{HY + HR * 0.5:.0f} Q{CX - HR * 1.15:.0f},{HY - HR * 0.5:.0f} {CX - HR * 0.75:.0f},{HY - HR * 0.6:.0f} L{CX - HR * 0.75:.0f},{HY + HR * 0.4:.0f} Z M{CX + HR * 1.0:.0f},{HY + HR * 0.5:.0f} Q{CX + HR * 1.15:.0f},{HY - HR * 0.5:.0f} {CX + HR * 0.75:.0f},{HY - HR * 0.6:.0f} L{CX + HR * 0.75:.0f},{HY + HR * 0.4:.0f} Z" fill="#CFCFCF" stroke="{INK}" stroke-width="4"/>'
BONNET = f'<path d="M{CX - HR * 1.05:.0f},{HY + HR * 0.2:.0f} Q{CX - HR * 1.2:.0f},{HY - HR * 1.25:.0f} {CX:.0f},{HY - HR * 1.2:.0f} Q{CX + HR * 1.2:.0f},{HY - HR * 1.25:.0f} {CX + HR * 1.05:.0f},{HY + HR * 0.2:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 1.05:.0f},{HY + HR * 0.2:.0f} Z" fill="#BFE3FF" stroke="{INK}" stroke-width="5"/>'
PACI = f'<circle cx="{CX:.0f}" cy="{HY + HR * 0.4:.0f}" r="{HR * 0.2:.0f}" fill="#F7A8C4" stroke="{INK}" stroke-width="4"/><circle cx="{CX:.0f}" cy="{HY + HR * 0.4:.0f}" r="{HR * 0.08:.0f}" fill="#FFF" stroke="{INK}" stroke-width="3"/>'
MITRE = f'<path d="M{CX - HR * 0.6:.0f},{HY - HR * 0.7:.0f} L{CX - HR * 0.55:.0f},{HY - HR * 1.5:.0f} L{CX:.0f},{HY - HR * 2.0:.0f} L{CX + HR * 0.55:.0f},{HY - HR * 1.5:.0f} L{CX + HR * 0.6:.0f},{HY - HR * 0.7:.0f} Z" fill="#F4F1EA" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M{CX:.0f},{HY - HR * 1.95:.0f} V{HY - HR * 0.75:.0f} M{CX - HR * 0.3:.0f},{HY - HR * 1.35:.0f} H{CX + HR * 0.3:.0f}" stroke="#C9A227" stroke-width="7"/>'
CROWN = f'<polygon points="{CX - HR * 0.65:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.7:.0f},{HY - HR * 1.5:.0f} {CX - HR * 0.35:.0f},{HY - HR * 1.15:.0f} {CX:.0f},{HY - HR * 1.65:.0f} {CX + HR * 0.35:.0f},{HY - HR * 1.15:.0f} {CX + HR * 0.7:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.65:.0f},{HY - HR * 0.75:.0f}" fill="#F4D03F" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
SASH = f'<path d="M{CX - 40:.0f},{FEET - S * 0.47:.0f} L{CX + 46:.0f},{FEET - S * 0.2:.0f}" stroke="#0055A4" stroke-width="16"/><path d="M{CX - 34:.0f},{FEET - S * 0.48:.0f} L{CX + 52:.0f},{FEET - S * 0.21:.0f}" stroke="#FFF" stroke-width="6"/><path d="M{CX - 46:.0f},{FEET - S * 0.44:.0f} L{CX + 40:.0f},{FEET - S * 0.17:.0f}" stroke="#EF4135" stroke-width="6"/>'


def plain(name, o, extra=""):
    parts, _ = PR.chibi(o)
    open(os.path.join(OUT, f"{name}.svg"), "w").write(svg(300, 520, f'<g transform="translate(0,80)">{"".join(parts)}{extra}</g>'))


def main():
    os.makedirs(OUT, exist_ok=True)
    # America in a party hat, holding a balloon string (hand on top)
    ra = -60; rx, ry = hand("rarm", ra)
    bal = f'<path d="M{rx:.0f},{ry:.0f} q-14,-50 4,-110" stroke="{INK}" stroke-width="3" fill="none"/><ellipse cx="{rx + 4:.0f}" cy="{ry - 140:.0f}" rx="34" ry="40" fill="#E63946" stroke="{INK}" stroke-width="5"/>'
    GM.caped_person("us_party", flag_usa, dict(coat="#3C3B6E", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HAIR + PARTYHAT + bal + handdot(rx, ry))
    # America as the baby: bonnet, pacifier, rattle (hand on top)
    ra = -50; rx, ry = hand("rarm", ra)
    rattle = f'<path d="M{rx:.0f},{ry:.0f} L{rx - 10:.0f},{ry - 44:.0f}" stroke="#C9A227" stroke-width="8"/><circle cx="{rx - 14:.0f}" cy="{ry - 62:.0f}" r="22" fill="#F4D03F" stroke="{INK}" stroke-width="5"/>'
    GM.caped_person("us_baby", flag_usa, dict(coat="#BFE3FF", pants="#BFE3FF", head=SKIN, rarm=ra, larm=150, face="flat"), arms_extra=BONNET + PACI + rattle + handdot(rx, ry))
    # Great Britain: top hat, teacup (hand on top)
    ra = -25; rx, ry = hand("rarm", ra)
    cup = f'<path d="M{rx - 46:.0f},{ry - 40:.0f} h44 l-6,34 h-32 Z" fill="#FFF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M{rx - 2:.0f},{ry - 32:.0f} q14,4 2,18" stroke="{INK}" stroke-width="4" fill="none"/><ellipse cx="{rx - 24:.0f}" cy="{ry - 4:.0f}" rx="30" ry="6" fill="#FFF" stroke="{INK}" stroke-width="4"/>'
    GM.caped_person("gb", flag_gbr, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#C8102E"), arms_extra=TOPHAT + cup + handdot(rx, ry))
    # Ben Franklin (born 1706) holding a baby bottle (hand on top)
    ra = -30; rx, ry = hand("rarm", ra)
    bottle = f'<g transform="translate({rx - 30:.0f},{ry - 30:.0f}) rotate(-20)"><rect x="-16" y="-34" width="32" height="56" rx="8" fill="#F4F1EA" stroke="{INK}" stroke-width="5"/><path d="M-10,-34 q10,-26 20,0" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/><path d="M-16,-6 h32" stroke="#9FD3E6" stroke-width="4"/></g>'
    plain("franklin", dict(coat="#6B4423", pants="#3A2A1A", rarm=ra, larm=150, face="smile"), LONGGREY + GLASSES + bottle + handdot(rx, ry))
    # Nepal: topi, holding a little mountain-shaped gift (hand on top)
    ra = -20; rx, ry = hand("rarm", ra)
    gift = f'<rect x="{rx - 96:.0f}" y="{ry - 46:.0f}" width="62" height="50" fill="#5EB6E4" stroke="{INK}" stroke-width="5"/><path d="M{rx - 65:.0f},{ry - 46:.0f} v50 M{rx - 96:.0f},{ry - 22:.0f} h62" stroke="#F4D03F" stroke-width="6"/>'
    GM.caped_person("np", flag_npl, dict(coat="#DC143C", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=TOPI + gift + handdot(rx, ry, SKIN2))
    # Morocco: fez, holding the 1777 card (hand on top)
    ra = -35; rx, ry = hand("rarm", ra)
    card = f'<g transform="translate({rx - 44:.0f},{ry - 40:.0f}) rotate(-6)"><rect x="-42" y="-34" width="84" height="64" rx="6" fill="#FFF6D8" stroke="{INK}" stroke-width="5"/><text x="0" y="8" font-family="Montserrat" font-weight="800" font-size="24" text-anchor="middle" fill="#C1272D">1777</text></g>'
    GM.caped_person("ma", flag_mar, dict(coat="#006233", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=FEZ + card + handdot(rx, ry, SKIN2))
    # San Marino: very old, white beard, cane (right) and Lincoln's letter (left), hands on top
    ra, la = 75, 115; rx, ry = hand("rarm", ra); lx, ly = hand("larm", la)
    cane = f'<path d="M{rx + 4:.0f},{ry:.0f} V{FEET:.0f}" stroke="#6B3A1A" stroke-width="10" stroke-linecap="round"/><path d="M{rx + 4:.0f},{ry + 2:.0f} q0,-26 -24,-24" stroke="#6B3A1A" stroke-width="10" fill="none" stroke-linecap="round"/>'
    letter = f'<g transform="translate({lx + 6:.0f},{ly + 20:.0f}) rotate(-8)"><rect x="-38" y="-26" width="76" height="52" fill="#F4EBD3" stroke="{INK}" stroke-width="4"/><path d="M-38,-26 L0,4 L38,-26" fill="none" stroke="{INK}" stroke-width="4"/><circle cx="0" cy="8" r="9" fill="#B3121B"/></g>'
    GM.caped_person("sm", flag_smr, dict(coat="#5EB6E4", pants="#2B2B33", head=SKIN, rarm=ra, larm=la, face="smile"), arms_extra=WHITEHAIR + BEARD + cane + letter + handdot(rx + 4, ry, SKIN) + handdot(lx, ly + 14, SKIN))
    # Andorra's co-princes: the bishop (crozier, hand on top) and the French president (crown + tricolour sash)
    ra = -70; rx, ry = hand("rarm", ra)
    croz = f'<path d="M{rx:.0f},{ry + 60:.0f} V{ry - 80:.0f}" stroke="#C9A227" stroke-width="9"/><path d="M{rx:.0f},{ry - 80:.0f} q0,-34 -28,-30 q-18,4 -10,20" stroke="#C9A227" stroke-width="9" fill="none"/>'
    GM.caped_person("ad_bishop", flag_and, dict(coat="#7A1F5C", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=MITRE + croz + handdot(rx, ry))
    GM.caped_person("ad_pres", flag_and, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=-50, larm=150, face="smile", tie="#0055A4"), arms_extra=HAIR + CROWN + SASH)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
