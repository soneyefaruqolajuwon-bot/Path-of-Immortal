"""Characters for 'How Did America Buy Half Its Land?' -> ../assets/*.svg (reuses the slave-trade-long flag helpers)."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("st_assets", os.path.join(HERE, "..", "..", "slave-trade-long", "tools", "make_assets.py"))
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
S.K.OUT = OUT; S.K.GM.OUT = OUT
GM, INK, hand, handdot, CX, HY, HR, SKIN = S.GM, S.INK, S.hand, S.handdot, S.CX, S.HY, S.HR, S.SKIN


def moneybag(rx, ry, s=1.0):   # a fat sack with a $ sign, held up in the right hand (hand drawn on top afterwards)
    x, y = min(rx, 240), ry - 70 * s
    return (f'<g transform="translate({x:.0f},{y:.0f}) scale({s})"><path d="M-62,10 Q-70,80 0,84 Q70,80 62,10 Q50,-30 18,-40 L28,-62 L-28,-62 L-18,-40 Q-50,-30 -62,10 Z" fill="#D9B45A" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>'
            f'<path d="M-24,-44 Q0,-34 24,-44" stroke="{INK}" stroke-width="6" fill="none"/>'
            f'<text x="0" y="52" font-family="Arial Black,Arial" font-weight="900" font-size="74" text-anchor="middle" fill="#2E6B2E" stroke="{INK}" stroke-width="3">$</text></g>')


def flag_mex(x, y, w, h):
    return ("".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#006847", "#FFFFFF", "#CE1126")))
            + f'<circle cx="{x + w / 2:.1f}" cy="{y + h / 2:.1f}" r="{h * 0.13:.1f}" fill="#8A5A2B"/>')
def flag_rus(x, y, w, h):
    return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#FFFFFF", "#0039A6", "#D52B1E")))
def flag_hti(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h / 2:.1f}" fill="#00209F"/><rect x="{x}" y="{y + h / 2:.1f}" width="{w}" height="{h / 2 + 0.5:.1f}" fill="#D21034"/>'
BICORNE = (f'<path d="M{CX - HR * 1.35:.0f},{HY - HR * 0.62:.0f} Q{CX},{HY - HR * 2.1:.0f} {CX + HR * 1.35:.0f},{HY - HR * 0.62:.0f} Q{CX},{HY - HR * 0.95:.0f} {CX - HR * 1.35:.0f},{HY - HR * 0.62:.0f} Z" fill="#1E1C22" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
           f'<circle cx="{CX + HR * 0.55:.0f}" cy="{HY - HR * 1.05:.0f}" r="{HR * 0.16:.0f}" fill="#0055A4" stroke="#FFF" stroke-width="4"/>')
FURHAT = (f'<rect x="{CX - HR * 0.85:.0f}" y="{HY - HR * 1.55:.0f}" width="{HR * 1.7:.0f}" height="{HR * 0.9:.0f}" rx="{HR * 0.25:.0f}" fill="#4A3A2E" stroke="{INK}" stroke-width="5"/>')


def main():
    os.makedirs(OUT, exist_ok=True)
    up = -25; ux, uy = hand("rarm", up)
    GM.caped_person("usa_money", S.flag_usa, dict(coat="#1F2A44", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile"), arms_extra=S.TOPHAT + moneybag(ux, uy) + handdot(ux, uy))
    sv = -55; sx, sy = hand("rarm", sv)
    for nm, face in (("usa_dip", "smile"), ("usa_dip_shock", "panic"), ("usa_dip_flat", "flat")):
        GM.caped_person(nm, S.flag_usa, dict(coat="#2A2A33", pants="#2B2B33", head=SKIN, rarm=sv, larm=150, face=face), arms_extra=S.TOPHAT + S.scroll(sx, sy) + handdot(sx, sy))
    GM.caped_person("usa_pres", S.flag_usa, dict(coat="#22263A", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=S.TOPHAT)
    GM.caped_person("usa_mil", S.flag_usa, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=-40, larm=150, face="flat"), hat="kepi")
    GM.caped_person("fra_nap", S.flag_fra, dict(coat="#22306E", pants="#F2F2F2", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=BICORNE)
    for nm, face, ra in (("mex", "flat", 25), ("mex_panic", "panic", -60)):
        GM.caped_person(nm, flag_mex, dict(coat="#2E3A2E", pants="#2B2B33", head=S.SKIN2, rarm=ra, larm=150, face=face), hat="kepi")
    GM.caped_person("rus", flag_rus, dict(coat="#2A3550", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=FURHAT)
    GM.caped_person("hti", flag_hti, dict(coat="#3A2A22", pants="#2B2B33", head="#7A4E2D", rarm=-60, larm=150, face="flat"))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
