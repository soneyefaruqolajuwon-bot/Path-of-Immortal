"""Characters for the Joan of Arc Short -> ../assets/*.svg (flag capes; hands drawn on top of props).
1429 sides: France = royal blue with gold fleurs-de-lis; England = St George's cross."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("rl_assets", os.path.join(HERE, "..", "..", "rich-long", "tools", "make_assets.py"))
RL = importlib.util.module_from_spec(spec); spec.loader.exec_module(RL)
K = RL.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, CX, HY, HR, SKIN, SKIN2 = K.GM, K.INK, K.hand, K.handdot, K.CX, K.HY, K.HR, K.SKIN, K.SKIN2
GOLD = "#F4C430"


def lis(x, y, s):   # a small gold fleur-de-lis
    return (f'<g transform="translate({x:.1f},{y:.1f}) scale({s:.2f})"><path d="M0,-14 C6,-8 6,0 0,6 C-6,0 -6,-8 0,-14 Z M-2,4 C-10,-6 -16,0 -12,6 C-9,9 -5,7 -2,6 Z M2,4 C10,-6 16,0 12,6 C9,9 5,7 2,6 Z" fill="{GOLD}"/>'
            f'<rect x="-8" y="6" width="16" height="3" fill="{GOLD}"/><path d="M-3,9 L3,9 L0,16 Z" fill="{GOLD}"/></g>')


def flag_fra(x, y, w, h):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1F3F99"/>'
    for r in range(4):
        for c in range(4):
            out += lis(x + w * (c + 0.5 + 0.5 * (r % 2)) / 4.5, y + h * (r + 0.5) / 4, w / 240)
    return out


def flag_eng(x, y, w, h):
    t = min(w, h) * 0.2
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/><rect x="{x + w / 2 - t / 2:.1f}" y="{y}" width="{t:.1f}" height="{h}" fill="#CF142B"/>'
            f'<rect x="{x}" y="{y + h / 2 - t / 2:.1f}" width="{w}" height="{t:.1f}" fill="#CF142B"/>')


HAIR = (f'<path d="M{CX - HR * 0.98:.0f},{HY + HR * 0.25:.0f} C{CX - HR * 1.1:.0f},{HY - HR * 1.15:.0f} {CX + HR * 1.1:.0f},{HY - HR * 1.15:.0f} {CX + HR * 0.98:.0f},{HY + HR * 0.25:.0f} '
        f'L{CX + HR * 0.8:.0f},{HY - HR * 0.25:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.8:.0f},{HY - HR * 0.25:.0f} Z" fill="#5A3A1E" stroke="{INK}" stroke-width="5"/>')
CROWN = (f'<path d="M{CX - HR * 0.62:.0f},{HY - HR * 0.82:.0f} L{CX - HR * 0.66:.0f},{HY - HR * 1.42:.0f} L{CX - HR * 0.3:.0f},{HY - HR * 1.1:.0f} L{CX:.0f},{HY - HR * 1.5:.0f} '
         f'L{CX + HR * 0.3:.0f},{HY - HR * 1.1:.0f} L{CX + HR * 0.66:.0f},{HY - HR * 1.42:.0f} L{CX + HR * 0.62:.0f},{HY - HR * 0.82:.0f} Z" fill="{GOLD}" stroke="{INK}" stroke-width="5"/>'
         f'<circle cx="{CX}" cy="{HY - HR * 1.08:.0f}" r="{HR * 0.1:.0f}" fill="#D7263D"/>')
HELM = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.35:.0f} Q{CX:.0f},{HY - HR * 1.55:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.35:.0f} Z" fill="#9AA3AD" stroke="{INK}" stroke-width="5"/>'
        f'<rect x="{CX - HR * 1.2:.0f}" y="{HY - HR * 0.45:.0f}" width="{HR * 2.4:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#9AA3AD" stroke="{INK}" stroke-width="5"/>')


def banner(rx, ry):   # Joan's standard: a tall pole with a white pennant (hand drawn on top afterwards)
    top = ry - 230
    return (f'<line x1="{rx:.0f}" y1="{ry + 60:.0f}" x2="{rx:.0f}" y2="{top:.0f}" stroke="#6B4F2A" stroke-width="9" stroke-linecap="round"/>'
            f'<path d="M{rx - 2:.0f},{top + 4:.0f} L{rx - 150:.0f},{top + 30:.0f} L{rx - 110:.0f},{top + 52:.0f} L{rx - 150:.0f},{top + 76:.0f} L{rx - 2:.0f},{top + 96:.0f} Z" fill="#F7F3E8" stroke="{INK}" stroke-width="5"/>'
            + lis(rx - 60, top + 50, 1.3))


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(".svg"): os.remove(os.path.join(OUT, f))
    ra = -70; bx, by = hand("rarm", ra)
    GM.caped_person("joan", flag_fra, dict(coat="#B8C2CC", pants="#6B7682", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HAIR + banner(bx, by) + handdot(bx, by))
    GM.caped_person("joan_flat", flag_fra, dict(coat="#B8C2CC", pants="#6B7682", head=SKIN, rarm=ra, larm=155, face="flat"), arms_extra=HAIR + banner(bx, by) + handdot(bx, by))
    GM.caped_person("charles", flag_fra, dict(coat="#5B3A8C", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"))
    up = -60; ux, uy = hand("rarm", up)
    GM.caped_person("charles_king", flag_fra, dict(coat="#5B3A8C", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile"), arms_extra=CROWN + handdot(ux, uy))
    GM.caped_person("henry", flag_eng, dict(coat="#A8322D", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile"), arms_extra=CROWN + handdot(ux, uy))
    GM.caped_person("eng_soldier", flag_eng, dict(coat="#8E2A26", pants="#2B2B33", head=SKIN2, rarm=25, larm=155, face="flat"), arms_extra=HELM)
    GM.caped_person("fra_soldier", flag_fra, dict(coat="#2E4A8C", pants="#2B2B33", head=SKIN2, rarm=up, larm=150, face="smile"), arms_extra=HELM + handdot(ux, uy))
    print(sorted(f for f in os.listdir(OUT) if f.endswith(".svg")))


if __name__ == "__main__":
    main()
