"""Characters for the Chicago River Short -> ../assets/*.svg. Chicago wears the city flag as a cape, Missouri its state
flag; ordinary people (workers, the judge) wear plain clothes. Hands are drawn on top of every prop (house rules)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("os_assets", os.path.join(HERE, "..", "..", "older-short", "tools", "make_assets.py"))
K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K); K.OUT = OUT; K.GM.OUT = OUT
GM, PR, INK, hand, handdot, plain = K.GM, K.PR, K.INK, K.hand, K.handdot, K.plain
CX, FEET, S, HY, HR, SKIN, SKIN2 = K.CX, K.FEET, K.S, K.HY, K.HR, K.SKIN, K.SKIN2
def star6(cx, cy, r):
    return " ".join(f"{cx + (r if i % 2 == 0 else r * 0.5) * math.cos(math.pi / 6 * i - math.pi / 2):.1f},{cy + (r if i % 2 == 0 else r * 0.5) * math.sin(math.pi / 6 * i - math.pi / 2):.1f}" for i in range(12))
def flag_chi(x, y, w, h):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/><rect x="{x}" y="{y + h * 0.19:.1f}" width="{w}" height="{h * 0.14:.1f}" fill="#41B6E6"/><rect x="{x}" y="{y + h * 0.67:.1f}" width="{w}" height="{h * 0.14:.1f}" fill="#41B6E6"/>'
    for i in range(4): s += f'<polygon points="{star6(x + w * (0.2 + i * 0.2), y + h * 0.5, h * 0.1)}" fill="#E4002B"/>'
    return s
def flag_mo(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#BF0A30", "#FFFFFF", "#002868")))
    return s + f'<circle cx="{x + w / 2:.0f}" cy="{y + h / 2:.0f}" r="{h * 0.16:.0f}" fill="#F4F1EA" stroke="#002868" stroke-width="5"/><circle cx="{x + w / 2:.0f}" cy="{y + h / 2:.0f}" r="{h * 0.08:.0f}" fill="#C9A227"/>'
HARDHAT = f'<path d="M{CX - HR * 1.05:.0f},{HY - HR * 0.45:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.45:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 1.2:.0f}" y="{HY - HR * 0.55:.0f}" width="{HR * 2.4:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#E0B43A" stroke="{INK}" stroke-width="4"/>'
MUST = f'<path d="M{CX - HR * 0.45:.0f},{HY + HR * 0.3:.0f} Q{CX:.0f},{HY + HR * 0.05:.0f} {CX + HR * 0.45:.0f},{HY + HR * 0.3:.0f} Q{CX:.0f},{HY + HR * 0.18:.0f} {CX - HR * 0.45:.0f},{HY + HR * 0.3:.0f} Z" fill="#3A2A1A"/>'
WIGJ = f'<path d="M{CX - HR * 1.0:.0f},{HY + HR * 0.6:.0f} Q{CX - HR * 1.15:.0f},{HY - HR * 1.15:.0f} {CX:.0f},{HY - HR * 1.1:.0f} Q{CX + HR * 1.15:.0f},{HY - HR * 1.15:.0f} {CX + HR * 1.0:.0f},{HY + HR * 0.6:.0f} L{CX + HR * 0.78:.0f},{HY + HR * 0.6:.0f} Q{CX + HR * 0.85:.0f},{HY - HR * 0.6:.0f} {CX:.0f},{HY - HR * 0.7:.0f} Q{CX - HR * 0.85:.0f},{HY - HR * 0.6:.0f} {CX - HR * 0.78:.0f},{HY + HR * 0.6:.0f} Z" fill="#9E9E9E" stroke="{INK}" stroke-width="4"/>'


def main():
    os.makedirs(OUT, exist_ok=True)
    # Chicago's engineer with the canal plan (hand on top of the roll)
    ra = -35; rx, ry = hand("rarm", ra)
    plan = f'<g transform="translate({rx - 44:.0f},{ry - 40:.0f}) rotate(-12)"><rect x="-50" y="-34" width="100" height="68" rx="6" fill="#2E6FB5" stroke="{INK}" stroke-width="5"/><path d="M-36,10 C-10,-24 10,24 36,-14" stroke="#FFF" stroke-width="5" fill="none"/><path d="M-36,-20 h20" stroke="#BFE3FF" stroke-width="4"/></g>'
    GM.caped_person("chi_eng", flag_chi, dict(coat="#3E4A5A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#41B6E6"), arms_extra=K.HAIR + MUST + plan + handdot(rx, ry))
    GM.caped_person("chi_happy", flag_chi, dict(coat="#2E7D32", pants="#2B2B33", head=SKIN, rarm=-60, larm=-120, face="smile"), arms_extra=K.HAIR + f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.75:.0f}" rx="{HR * 1.25:.0f}" ry="{HR * 0.2:.0f}" fill="#2E7D32" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.65:.0f},{HY - HR * 0.8:.0f} L{CX - HR * 0.55:.0f},{HY - HR * 1.6:.0f} L{CX + HR * 0.55:.0f},{HY - HR * 1.6:.0f} L{CX + HR * 0.65:.0f},{HY - HR * 0.8:.0f} Z" fill="#2E7D32" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 0.6:.0f}" y="{HY - HR * 1.05:.0f}" width="{HR * 1.2:.0f}" height="{HR * 0.18:.0f}" fill="#F4D03F"/>')
    # worker with a shovel (plain clothes, hand on top)
    ra = -40; rx, ry = hand("rarm", ra)
    shovel = f'<path d="M{rx + 4:.0f},{ry - 60:.0f} L{rx - 26:.0f},{ry + 140:.0f}" stroke="#6B3A1A" stroke-width="10" stroke-linecap="round"/><path d="M{rx - 6:.0f},{ry - 66:.0f} h24" stroke="#6B3A1A" stroke-width="10" stroke-linecap="round"/><path d="M{rx - 50:.0f},{ry + 130:.0f} q24,-14 48,4 l-8,52 q-22,12 -40,-2 Z" fill="#7E868E" stroke="{INK}" stroke-width="5"/>'
    plain("worker", dict(coat="#B5523B", pants="#5A4A38", rarm=ra, larm=150, face="smile"), HARDHAT + shovel + handdot(rx, ry))
    # Missouri's lawyer with the lawsuit (hand on top)
    ra = -40; rx, ry = hand("rarm", ra)
    suit = f'<g transform="translate({rx - 42:.0f},{ry - 46:.0f}) rotate(-8)"><rect x="-40" y="-50" width="80" height="100" fill="#FFF" stroke="{INK}" stroke-width="5"/><text x="0" y="-20" font-family="Montserrat" font-weight="800" font-size="16" text-anchor="middle" fill="#B3121B">LAWSUIT</text><path d="M-26,0 H26 M-26,14 H26 M-26,28 H12" stroke="#9AA" stroke-width="4"/></g>'
    GM.caped_person("mo_lawyer", flag_mo, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="flat", tie="#BF0A30"), arms_extra=K.HAIR + suit + handdot(rx, ry))
    GM.caped_person("mo_angry", flag_mo, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=-130, larm=-50, face="panic", sweat=True, tie="#BF0A30"), arms_extra=K.HAIR)
    # the judge with a gavel (plain black robe, hand on top)
    ra = -50; rx, ry = hand("rarm", ra)
    gavel = f'<path d="M{rx:.0f},{ry + 10:.0f} L{rx - 30:.0f},{ry - 90:.0f}" stroke="#6B3A1A" stroke-width="10" stroke-linecap="round"/><rect x="{rx - 70:.0f}" y="{ry - 120:.0f}" width="80" height="36" rx="8" fill="#8B5A2B" stroke="{INK}" stroke-width="5" transform="rotate(-18 {rx - 30:.0f} {ry - 102:.0f})"/>'
    plain("judge", dict(coat="#141416", pants="#141416", rarm=ra, larm=150, face="flat"), WIGJ + gavel + handdot(rx, ry))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
