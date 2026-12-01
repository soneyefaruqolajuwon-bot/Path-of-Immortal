"""SVG kit for the oil-curse long-form -> ../assets/*.svg. People who act for a country wear its flag as a cape (house rule);
ordinary people wear plain clothes. Hands are drawn on top of every prop, and no arm hides behind the body.
Customers, the shopkeeper, the Venezuelan leader and Botswana's diamond holder are reused from ../oil-short."""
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
def flag_ven(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#FFCC00", "#00247D", "#CF142B")))
    for i in range(8):
        a = math.pi * (0.15 + 0.7 * i / 7); s += f'<polygon points="{star_pts(x + w / 2 - h * 0.28 * math.cos(a), y + h * 0.62 - h * 0.25 * math.sin(a), h * 0.035)}" fill="#FFF"/>'
    return s
def flag_nor(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#BA0C2F"/><rect x="{x + w * 0.29:.1f}" y="{y}" width="{w * 0.18:.1f}" height="{h}" fill="#FFF"/><rect x="{x}" y="{y + h * 0.39:.1f}" width="{w}" height="{h * 0.22:.1f}" fill="#FFF"/>'
            f'<rect x="{x + w * 0.33:.1f}" y="{y}" width="{w * 0.1:.1f}" height="{h}" fill="#00205B"/><rect x="{x}" y="{y + h * 0.44:.1f}" width="{w}" height="{h * 0.12:.1f}" fill="#00205B"/>')
def flag_nld(x, y, w, h): return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#AE1C28", "#FFFFFF", "#21468B")))
def flag_gnq(x, y, w, h):
    return ("".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#3E9A00", "#FFFFFF", "#E32118")))
            + f'<polygon points="{x},{y} {x + w * 0.22:.1f},{y + h / 2:.1f} {x},{y + h}" fill="#0073CE"/>')
def flag_bwa(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#75AADB"/><rect x="{x}" y="{y + h * 0.375:.1f}" width="{w}" height="{h * 0.25:.1f}" fill="#FFFFFF"/>'
            f'<rect x="{x}" y="{y + h * 0.42:.1f}" width="{w}" height="{h * 0.16:.1f}" fill="#000000"/>')
GLASSES = (f'<circle cx="{CX - HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/>'
           f'<circle cx="{CX + HR * 0.38:.0f}" cy="{HY - HR * 0.05:.0f}" r="{HR * 0.24:.0f}" fill="none" stroke="{INK}" stroke-width="5"/><line x1="{CX - HR * 0.14:.0f}" y1="{HY - HR * 0.05:.0f}" x2="{CX + HR * 0.14:.0f}" y2="{HY - HR * 0.05:.0f}" stroke="{INK}" stroke-width="5"/>')
HAIR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX - HR:.0f},{HY - HR * 1.1:.0f} {CX:.0f},{HY - HR * 1.05:.0f} Q{CX + HR:.0f},{HY - HR * 1.1:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.3:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.3:.0f} Z" fill="#2A2A2E"/>'
GREYHAIR = HAIR.replace("#2A2A2E", "#BDBDBD")
TRICORN = (f'<path d="M{CX - HR * 1.3:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 2.0:.0f} {CX + HR * 1.3:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 0.95:.0f} {CX - HR * 1.3:.0f},{HY - HR * 0.6:.0f} Z" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
           f'<path d="M{CX - HR * 1.2:.0f},{HY - HR * 0.66:.0f} Q{CX:.0f},{HY - HR * 1.05:.0f} {CX + HR * 1.2:.0f},{HY - HR * 0.66:.0f}" stroke="#C9A227" stroke-width="5" fill="none"/>')
HARDHAT = f'<path d="M{CX - HR * 1.05:.0f},{HY - HR * 0.45:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.45:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 1.2:.0f}" y="{HY - HR * 0.55:.0f}" width="{HR * 2.4:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#E0B43A" stroke="{INK}" stroke-width="4"/>'
CHEF = f'<rect x="{CX - HR * 0.7:.0f}" y="{HY - HR * 1.2:.0f}" width="{HR * 1.4:.0f}" height="{HR * 0.7:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX - HR * 0.45:.0f}" cy="{HY - HR * 1.35:.0f}" r="{HR * 0.4:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX + HR * 0.45:.0f}" cy="{HY - HR * 1.35:.0f}" r="{HR * 0.4:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.55:.0f}" r="{HR * 0.45:.0f}" fill="#FFF" stroke="{INK}" stroke-width="5"/>'
STRAW = (f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.7:.0f}" rx="{HR * 1.45:.0f}" ry="{HR * 0.25:.0f}" fill="#E3C46B" stroke="{INK}" stroke-width="5"/>'
         f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.75:.0f} Q{CX:.0f},{HY - HR * 1.7:.0f} {CX + HR * 0.7:.0f},{HY - HR * 0.75:.0f} Z" fill="#EBCF7E" stroke="{INK}" stroke-width="5"/>')
CAP = f'<path d="M{CX - HR * 0.98:.0f},{HY - HR * 0.4:.0f} Q{CX - HR:.0f},{HY - HR * 1.25:.0f} {CX:.0f},{HY - HR * 1.25:.0f} Q{CX + HR:.0f},{HY - HR * 1.25:.0f} {CX + HR * 0.98:.0f},{HY - HR * 0.4:.0f} Z" fill="#3A86FF" stroke="{INK}" stroke-width="5"/><path d="M{CX + HR * 0.4:.0f},{HY - HR * 0.48:.0f} L{CX + HR * 1.55:.0f},{HY - HR * 0.42:.0f} L{CX + HR * 0.9:.0f},{HY - HR * 0.6:.0f} Z" fill="#1F3B73" stroke="{INK}" stroke-width="4"/>'
SHADES = f'<rect x="{CX - HR * 0.8:.0f}" y="{HY - HR * 0.25:.0f}" width="{HR * 0.7:.0f}" height="{HR * 0.35:.0f}" rx="10" fill="#141416"/><rect x="{CX + HR * 0.1:.0f}" y="{HY - HR * 0.25:.0f}" width="{HR * 0.7:.0f}" height="{HR * 0.35:.0f}" rx="10" fill="#141416"/><line x1="{CX - HR * 0.1:.0f}" y1="{HY - HR * 0.1:.0f}" x2="{CX + HR * 0.1:.0f}" y2="{HY - HR * 0.1:.0f}" stroke="#141416" stroke-width="6"/>'


def plain(name, o, extra=""):
    parts, _ = PR.chibi(o)
    open(os.path.join(OUT, f"{name}.svg"), "w").write(svg(300, 520, f'<g transform="translate(0,80)">{"".join(parts)}{extra}</g>'))


def main():
    os.makedirs(OUT, exist_ok=True)
    # Pérez Alfonzo, Venezuela's oil minister: grey hair, glasses, finger raised in warning
    GM.caped_person("perez", flag_ven, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN2, rarm=-45, larm=150, face="flat", tie="#7A1F1F"), arms_extra=GREYHAIR + GLASSES)
    # a Norwegian holding the piggy bank (hand on top)
    ra = -20; rx, ry = hand("rarm", ra)
    pig = (f'<g transform="translate({rx - 70:.0f},{ry + 10:.0f})"><ellipse cx="0" cy="0" rx="56" ry="40" fill="#F7A8C4" stroke="{INK}" stroke-width="5"/><circle cx="50" cy="-6" r="16" fill="#F7A8C4" stroke="{INK}" stroke-width="5"/>'
           f'<rect x="-14" y="-44" width="28" height="7" rx="3" fill="{INK}"/><rect x="-40" y="30" width="12" height="16" fill="#F7A8C4" stroke="{INK}" stroke-width="4"/><rect x="24" y="30" width="12" height="16" fill="#F7A8C4" stroke="{INK}" stroke-width="4"/><circle cx="54" cy="-8" r="3" fill="{INK}"/></g>')
    GM.caped_person("no_pig", flag_nor, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HAIR.replace("#2A2A2E", "#E3C46B") + pig + handdot(rx, ry))
    GM.caped_person("no_point", flag_nor, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=-50, larm=150, face="smile"), arms_extra=HAIR.replace("#2A2A2E", "#E3C46B"))
    # a Dutch factory owner, worried
    GM.caped_person("nl_worry", flag_nld, dict(coat="#D98E3E", pants="#2B2B33", head=SKIN, rarm=-40, larm=-140, face="panic", sweat=True), arms_extra=HAIR.replace("#2A2A2E", "#E3C46B"))
    # the Equatorial Guinea president's son: shades, one sparkly white glove raised
    ra = -60; rx, ry = hand("rarm", ra)
    glove = f'<g transform="translate({rx:.0f},{ry:.0f})"><circle r="22" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>' + "".join(f'<circle cx="{8 * math.cos(a):.0f}" cy="{8 * math.sin(a):.0f}" r="3" fill="#BFF3FF"/>' for a in (0, 2, 4)) + '</g>'
    GM.caped_person("gq_son", flag_gnq, dict(coat="#7A1F1F", pants="#141416", head=SKIN3, rarm=ra, larm=150, face="smile"), arms_extra=SHADES + glove)
    # Seretse Khama: glasses, suit; and holding the new law (hand on top of the scroll)
    GM.caped_person("seretse", flag_bwa, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN3, rarm=-50, larm=150, face="smile", tie="#75AADB"), arms_extra=GLASSES)
    ra = -30; rx, ry = hand("rarm", ra)
    law = f'<g transform="translate({rx - 40:.0f},{ry - 70:.0f}) rotate(-8)"><rect x="-44" y="-56" width="88" height="112" rx="6" fill="#F4EBD3" stroke="{INK}" stroke-width="5"/><text x="0" y="-28" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="middle" fill="{INK}">LAW</text>' + "".join(f'<rect x="-30" y="{-10 + i * 16}" width="{60 - (i % 2) * 14}" height="6" fill="#B8A57A"/>' for i in range(4)) + '</g>'
    GM.caped_person("seretse_law", flag_bwa, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN3, rarm=ra, larm=150, face="smile", tie="#75AADB"), arms_extra=GLASSES + law + handdot(rx, ry, SKIN3))
    # an American colonist with a protest sign (hand on top of the pole)
    ra = -75; rx, ry = hand("rarm", ra)
    sign = (f'<line x1="{rx:.0f}" y1="{ry + 110:.0f}" x2="{rx:.0f}" y2="{ry - 120:.0f}" stroke="#7A5A3A" stroke-width="9"/><rect x="{rx - 110:.0f}" y="{ry - 230:.0f}" width="150" height="110" rx="6" fill="#F4EBD3" stroke="{INK}" stroke-width="5"/>'
            f'<text x="{rx - 35:.0f}" y="{ry - 190:.0f}" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="middle" fill="#7A1F1F">NO TAX</text><text x="{rx - 35:.0f}" y="{ry - 160:.0f}" font-family="Montserrat" font-weight="800" font-size="18" text-anchor="middle" fill="#7A1F1F">WITHOUT</text><text x="{rx - 35:.0f}" y="{ry - 134:.0f}" font-family="Montserrat" font-weight="800" font-size="17" text-anchor="middle" fill="#7A1F1F">A VOICE!</text>')
    plain("colonist", dict(coat="#22306E", pants="#F1EAD6", rarm=ra, larm=150, face="smile"), TRICORN + sign + handdot(rx, ry))
    # town folk: baker, mechanic, farmer — and the digger they all become (hand on top of the shovel)
    ra = -35; rx, ry = hand("rarm", ra)
    bread = f'<ellipse cx="{rx - 30:.0f}" cy="{ry - 22:.0f}" rx="40" ry="20" fill="#D9A35A" stroke="{INK}" stroke-width="5"/><path d="M{rx - 54:.0f},{ry - 34:.0f} l10,18 M{rx - 34:.0f},{ry - 36:.0f} l10,18 M{rx - 14:.0f},{ry - 34:.0f} l8,16" stroke="#8B5A2B" stroke-width="4"/>'
    plain("baker", dict(coat="#F4F1EA", pants="#3A3A40", rarm=ra, larm=150, face="smile"), CHEF + bread + handdot(rx, ry))
    ra = -40; rx, ry = hand("rarm", ra)
    wrench = f'<g transform="rotate(-15 {rx:.0f} {ry:.0f})"><rect x="{rx - 6:.0f}" y="{ry - 90:.0f}" width="12" height="90" fill="#9AA0A3" stroke="{INK}" stroke-width="4"/><circle cx="{rx:.0f}" cy="{ry - 96:.0f}" r="16" fill="#9AA0A3" stroke="{INK}" stroke-width="4"/><rect x="{rx - 5:.0f}" y="{ry - 114:.0f}" width="10" height="16" fill="#1E4D5C"/></g>'
    plain("mechanic", dict(coat="#3A86FF", pants="#22306E", rarm=ra, larm=150, face="smile"), CAP + wrench + handdot(rx, ry))
    ra = -70; rx, ry = hand("rarm", ra)
    fork = f'<line x1="{rx:.0f}" y1="{ry + 120:.0f}" x2="{rx:.0f}" y2="{ry - 120:.0f}" stroke="#7A5A3A" stroke-width="9" stroke-linecap="round"/><path d="M{rx - 24:.0f},{ry - 160:.0f} V{ry - 120:.0f} H{rx + 24:.0f} V{ry - 160:.0f} M{rx:.0f},{ry - 165:.0f} V{ry - 120:.0f}" stroke="#8A8F92" stroke-width="6" fill="none"/>'
    plain("farmer", dict(coat="#6B8E4E", pants="#5A4A38", rarm=ra, larm=150, face="smile"), STRAW + fork + handdot(rx, ry))
    ra = 60; rx, ry = hand("rarm", ra)
    shovel = f'<line x1="{rx:.0f}" y1="{ry - 110:.0f}" x2="{rx + 30:.0f}" y2="{ry + 110:.0f}" stroke="#7A5A3A" stroke-width="9" stroke-linecap="round"/><path d="M{rx + 12:.0f},{ry + 104:.0f} l36,-6 l8,50 q-26,20 -48,4 Z" fill="#9AA0A3" stroke="{INK}" stroke-width="4"/>'
    plain("digger", dict(coat="#B5523B", pants="#5A4A38", rarm=ra, larm=150, face="smile"), HARDHAT + shovel + handdot(rx, ry))
    # kgotla: a chief who listens (hand cupped by the ear is drawn as a raised open hand) and villagers
    plain("chief", dict(coat="#8B5A2B", pants="#3A2A1A", head=SKIN3, rarm=-40, larm=150, face="smile"), GREYHAIR)
    for i, coat in enumerate(("#75AADB", "#C9A227", "#2E8B57")):
        plain(f"villager{i}", dict(coat=coat, pants="#3A3A40", head=SKIN3, rarm=-60 if i == 1 else 30, larm=150, face="panic" if i == 1 else "smile"))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
