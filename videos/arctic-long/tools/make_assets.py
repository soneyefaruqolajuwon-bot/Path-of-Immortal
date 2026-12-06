"""Characters for the Arctic long-form -> ../assets/*.svg. Every country is a person wearing its flag as a cape.
Hands are drawn on top of every prop (house rules). Reuses the North Pole Short's flags and hats."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("np_assets", os.path.join(HERE, "..", "..", "northpole-short", "tools", "make_assets.py"))
N = importlib.util.module_from_spec(spec); spec.loader.exec_module(N)
K = N.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot = K.GM, K.INK, K.hand, K.handdot
CX, HY, HR, SKIN = K.CX, K.HY, K.HR, K.SKIN
flag_rus, flag_dnk, flag_can, flag_usa = N.flag_rus, N.flag_dnk, N.flag_can, K.flag_usa
scroll = N.scroll_prop


def flag_nor(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#BA0C2F"/><rect x="{x + w * 0.27:.1f}" y="{y}" width="{w * 0.2:.1f}" height="{h}" fill="#FFF"/>'
            f'<rect x="{x}" y="{y + h * 0.4:.1f}" width="{w}" height="{h * 0.2:.1f}" fill="#FFF"/><rect x="{x + w * 0.31:.1f}" y="{y}" width="{w * 0.12:.1f}" height="{h}" fill="#00205B"/>'
            f'<rect x="{x}" y="{y + h * 0.44:.1f}" width="{w}" height="{h * 0.12:.1f}" fill="#00205B"/>')


NAVYCAP = (f'<path d="M{CX - HR * 0.9:.0f},{HY - HR * 0.62:.0f} Q{CX - HR * 0.95:.0f},{HY - HR * 1.4:.0f} {CX:.0f},{HY - HR * 1.42:.0f} Q{CX + HR * 0.95:.0f},{HY - HR * 1.4:.0f} {CX + HR * 0.9:.0f},{HY - HR * 0.62:.0f} Z" fill="#1F2E55" stroke="{INK}" stroke-width="5"/>'
           f'<rect x="{CX - HR * 0.95:.0f}" y="{HY - HR * 0.78:.0f}" width="{HR * 1.9:.0f}" height="{HR * 0.2:.0f}" fill="#E0B43A" stroke="{INK}" stroke-width="3"/>'
           f'<path d="M{CX - HR * 0.2:.0f},{HY - HR * 0.6:.0f} Q{CX + HR * 0.5:.0f},{HY - HR * 0.42:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.6:.0f}" fill="{INK}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>')
BEANIE = (f'<path d="M{CX - HR * 0.98:.0f},{HY - HR * 0.45:.0f} Q{CX - HR * 1.0:.0f},{HY - HR * 1.5:.0f} {CX:.0f},{HY - HR * 1.5:.0f} Q{CX + HR * 1.0:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.98:.0f},{HY - HR * 0.45:.0f} Z" fill="#BA0C2F" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 1.02:.0f}" y="{HY - HR * 0.72:.0f}" width="{HR * 2.04:.0f}" height="{HR * 0.3:.0f}" rx="10" fill="#FFF" stroke="{INK}" stroke-width="5"/>'
          f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.58:.0f}" r="{HR * 0.22:.0f}" fill="#FFF" stroke="{INK}" stroke-width="4"/>')
BERET = (f'<ellipse cx="{CX + HR * 0.15:.0f}" cy="{HY - HR * 0.82:.0f}" rx="{HR * 1.05:.0f}" ry="{HR * 0.38:.0f}" fill="#3B4A2A" stroke="{INK}" stroke-width="5" transform="rotate(-10 {CX} {HY})"/>'
         f'<circle cx="{CX - HR * 0.45:.0f}" cy="{HY - HR * 0.78:.0f}" r="{HR * 0.13:.0f}" fill="#E0B43A" stroke="{INK}" stroke-width="3"/>')


def bottle(rx, ry, glass, label, text, rot=-6):
    return (f'<g transform="translate({rx - 34:.0f},{ry - 50:.0f}) rotate({rot})"><path d="M-22,70 L-22,-6 Q-22,-26 -9,-34 L-9,-62 L9,-62 L9,-34 Q22,-26 22,-6 L22,70 Z" fill="{glass}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
            f'<rect x="-12" y="-74" width="24" height="14" fill="#7A4A26" stroke="{INK}" stroke-width="4"/><rect x="-22" y="8" width="44" height="34" fill="{label}" stroke="{INK}" stroke-width="3"/>'
            f'<text x="0" y="30" font-family="Montserrat" font-weight="800" font-size="11" text-anchor="middle" fill="#FFF">{text}</text>'
            f'<path d="M-14,-4 L-14,60" stroke="#FFF" stroke-width="4" opacity="0.5"/></g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    ra = -40; rx, ry = hand("rarm", ra)
    # the cold open: Denmark's minister with schnapps, a Canadian soldier with whisky
    GM.caped_person("dk_min", flag_dnk, dict(coat="#2B3A55", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#C8102E"), arms_extra=K.HAIR + K.GLASSES + bottle(rx, ry, "#BFE3D0", "#C8102E", "DK") + handdot(rx, ry))
    GM.caped_person("ca_sold", flag_can, dict(coat="#4A5A32", pants="#3B4A2A", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=BERET + bottle(rx, ry, "#B0661E", "#1E1E22", "CA") + handdot(rx, ry))
    # claimants with their scrolls
    cl = scroll(rx, ry, "CLAIM") + handdot(rx, ry)
    GM.caped_person("ru", flag_rus, dict(coat="#3B4A3A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=N.USHANKA + cl)
    GM.caped_person("dk", flag_dnk, dict(coat="#2B3A55", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#C8102E"), arms_extra=K.HAIR + cl)
    GM.caped_person("ca", flag_can, dict(coat="#B3121B", pants="#1E2A44", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=N.MOUNTIE + cl)
    GM.caped_person("us", flag_usa, dict(coat="#1F2E55", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=NAVYCAP + cl)
    GM.caped_person("no", flag_nor, dict(coat="#00205B", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=BEANIE + cl)
    # talkers: an arm raised, empty hand on top
    ta = -70; tx, ty = hand("rarm", ta)
    GM.caped_person("ca_talk", flag_can, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile", tie="#D52B1E"), arms_extra=K.HAIR + handdot(tx, ty))
    GM.caped_person("ca_mad", flag_can, dict(coat="#B3121B", pants="#1E2A44", head=SKIN, rarm=25, larm=155, face="flat", sweat=True), arms_extra=N.MOUNTIE)
    GM.caped_person("dk_mad", flag_dnk, dict(coat="#2B3A55", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat", sweat=True, tie="#C8102E"), arms_extra=K.HAIR + K.GLASSES)
    GM.caped_person("us_talk", flag_usa, dict(coat="#1F2E55", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile"), arms_extra=NAVYCAP + handdot(tx, ty))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
