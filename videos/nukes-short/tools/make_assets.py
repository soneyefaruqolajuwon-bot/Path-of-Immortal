"""SVG kit for the nuclear-vaults Short -> ../assets/*.svg. People who act for a country wear its flag as a cape (house rule);
hands are drawn on top of every prop (keys, code card, handcuffs)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
PR, INK = GM.PR, GM.INK
star_pts = PR.star_pts
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN, SKIN2 = "#F2C9A0", "#D9A57A"


def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y, c=SKIN): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{c}" stroke="{INK}" stroke-width="4"/>'


def flag_usa(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 13:.1f}" width="{w}" height="{h / 13 + 0.5:.1f}" fill="{"#B22234" if i % 2 == 0 else "#FFFFFF"}"/>' for i in range(13))
    s += f'<rect x="{x}" y="{y}" width="{w * 0.42:.0f}" height="{h * 7 / 13:.0f}" fill="#3C3B6E"/>'
    for i in range(4):
        for j in range(3): s += f'<polygon points="{star_pts(x + w * 0.05 + i * w * 0.1, y + h * 0.07 + j * h * 0.15, h * 0.035)}" fill="#FFF"/>'
    return s
def flag_deu(x, y, w, h): return "".join(f'<rect x="{x}" y="{y + i*h/3:.1f}" width="{w}" height="{h/3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#000000", "#DD0000", "#FFCE00")))
def vtri(cols):
    return lambda x, y, w, h: "".join(f'<rect x="{x + i*w/3:.1f}" y="{y}" width="{w/3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(cols))
flag_ita, flag_bel = vtri(("#009246", "#FFFFFF", "#CE2B37")), vtri(("#000000", "#FDDA24", "#EF3340"))
def flag_nld(x, y, w, h): return "".join(f'<rect x="{x}" y="{y + i*h/3:.1f}" width="{w}" height="{h/3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#AE1C28", "#FFFFFF", "#21468B")))
def flag_tur(x, y, w, h):
    cx, cy, r = x + w * 0.4, y + h * 0.5, h * 0.25
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#E30A17"/><circle cx="{cx:.0f}" cy="{cy:.0f}" r="{r:.0f}" fill="#FFF"/><circle cx="{cx + r * 0.25:.0f}" cy="{cy:.0f}" r="{r * 0.8:.0f}" fill="#E30A17"/>'
            f'<polygon points="{star_pts(cx + r * 1.15, cy, r * 0.35)}" fill="#FFF"/>')


def garrison(col):   # side cap
    return (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.45:.0f} L{CX - HR * 0.7:.0f},{HY - HR * 1.12:.0f} L{CX + HR * 0.85:.0f},{HY - HR * 0.95:.0f} L{CX + HR * 0.95:.0f},{HY - HR * 0.45:.0f} Z" '
            f'fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><line x1="{CX - HR * 0.8:.0f}" y1="{HY - HR * 0.62:.0f}" x2="{CX + HR * 0.9:.0f}" y2="{HY - HR * 0.6:.0f}" stroke="{INK}" stroke-width="3"/>')
def helmet(col, visor="#3A4A5A"):   # flight helmet
    return (f'<path d="M{CX - HR * 1.05:.0f},{HY - HR * 0.05:.0f} Q{CX - HR * 1.1:.0f},{HY - HR * 1.3:.0f} {CX:.0f},{HY - HR * 1.3:.0f} Q{CX + HR * 1.1:.0f},{HY - HR * 1.3:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.05:.0f} '
            f'L{CX + HR * 0.85:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 0.7:.0f} {CX - HR * 0.85:.0f},{HY - HR * 0.4:.0f} Z" fill="{col}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
            f'<rect x="{CX - HR * 0.6:.0f}" y="{HY - HR * 1.05:.0f}" width="{HR * 1.2:.0f}" height="{HR * 0.3:.0f}" rx="8" fill="{visor}" stroke="{INK}" stroke-width="4"/>')
def peaked(col, band="#1A1A1E"):   # officer's peaked cap with gold badge
    return (f'<path d="M{CX - HR * 1.1:.0f},{HY - HR * 0.75:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 1.1:.0f},{HY - HR * 0.75:.0f} Z" fill="{col}" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="{CX - HR * 0.85:.0f}" y="{HY - HR * 0.85:.0f}" width="{HR * 1.7:.0f}" height="{HR * 0.28:.0f}" fill="{band}" stroke="{INK}" stroke-width="4"/>'
            f'<path d="M{CX - HR * 0.8:.0f},{HY - HR * 0.57:.0f} Q{CX:.0f},{HY - HR * 0.3:.0f} {CX + HR * 0.8:.0f},{HY - HR * 0.57:.0f} Z" fill="{INK}"/>'
            f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.03:.0f}" r="{HR * 0.13:.0f}" fill="#E5B83C" stroke="{INK}" stroke-width="3"/>')
def key_svg(x, y, col, rot=-30):   # a key whose bow sits under the hand
    return (f'<g transform="rotate({rot} {x:.0f} {y:.0f})"><circle cx="{x:.0f}" cy="{y:.0f}" r="22" fill="none" stroke="{INK}" stroke-width="16"/><circle cx="{x:.0f}" cy="{y:.0f}" r="22" fill="none" stroke="{col}" stroke-width="9"/>'
            f'<rect x="{x - 7:.0f}" y="{y - 110:.0f}" width="14" height="92" fill="{col}" stroke="{INK}" stroke-width="4"/>'
            f'<rect x="{x + 5:.0f}" y="{y - 104:.0f}" width="20" height="10" fill="{col}" stroke="{INK}" stroke-width="3"/><rect x="{x + 5:.0f}" y="{y - 84:.0f}" width="14" height="10" fill="{col}" stroke="{INK}" stroke-width="3"/></g>')


MUST = f'<path d="M{CX - HR * 0.42:.0f},{HY + HR * 0.42:.0f} Q{CX:.0f},{HY + HR * 0.18:.0f} {CX + HR * 0.42:.0f},{HY + HR * 0.42:.0f} Q{CX:.0f},{HY + HR * 0.32:.0f} {CX - HR * 0.42:.0f},{HY + HR * 0.42:.0f} Z" fill="#2A1E14" stroke="{INK}" stroke-width="3"/>'


def main():
    os.makedirs(OUT, exist_ok=True)
    # US airman holding a gold key up (hand on top of the key's bow)
    ra = -55; rx, ry = hand("rarm", ra)
    GM.caped_person("us_key", flag_usa, dict(coat="#5B6B4A", pants="#3E4A34", head=SKIN, rarm=ra, larm=150, face="flat"), arms_extra=garrison("#4A5A3A") + key_svg(rx, ry, "#F4D03F", rot=6) + handdot(rx, ry))
    # US airman holding a red code card
    ra = -35; rx, ry = hand("rarm", ra)
    card = (f'<g transform="rotate(-12 {rx:.0f} {ry:.0f}) translate(-34,0)"><rect x="{rx - 52:.0f}" y="{ry - 84:.0f}" width="104" height="72" rx="8" fill="#E63946" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="{rx - 38:.0f}" y="{ry - 70:.0f}" width="76" height="12" fill="#FFF"/><text x="{rx:.0f}" y="{ry - 28:.0f}" font-family="Montserrat" font-weight="800" font-size="26" text-anchor="middle" fill="#FFF">4 7 1 9</text></g>')
    GM.caped_person("us_codes", flag_usa, dict(coat="#5B6B4A", pants="#3E4A34", head=SKIN, rarm=ra, larm=150, face="flat"), arms_extra=garrison("#4A5A3A") + card + handdot(rx, ry))
    # US officer pointing (parks the bombs)
    GM.caped_person("us_point", flag_usa, dict(coat="#2E3B55", pants="#23233A", head=SKIN, rarm=-60, larm=150, face="smile"), arms_extra=peaked("#2E3B55"))
    # German pilot holding a silver key
    la = -125; lx, ly = hand("larm", la)
    GM.caped_person("de_key", flag_deu, dict(coat="#6F7A72", pants="#555E58", head=SKIN, rarm=150, larm=la, face="flat"), arms_extra=helmet("#E9E6DC") + key_svg(lx, ly, "#D8DDE2", rot=-6) + handdot(lx, ly))
    # relieved allies, thumbs-up-style arm raised
    for nm, fn, coat in (("de_ok", flag_deu, "#3A3F45"), ("it_ok", flag_ita, "#2F4A3A"), ("nl_ok", flag_nld, "#2F3E66")):
        GM.caped_person(nm, fn, dict(coat=coat, pants="#2B2B33", head=SKIN, rarm=-50, larm=150, face="smile"), arms_extra=peaked(coat))
    # Turkish base commander, handcuffed: both hands meet in front, cuffs on the wrists, hands drawn on top
    ra, la = 112, 68; rx, ry = hand("rarm", ra); lx, ly = hand("larm", la)
    cuffs = (f'<circle cx="{rx + 4:.0f}" cy="{ry - 14:.0f}" r="17" fill="none" stroke="{INK}" stroke-width="12"/><circle cx="{rx + 4:.0f}" cy="{ry - 14:.0f}" r="17" fill="none" stroke="#C9CED4" stroke-width="6"/>'
             f'<circle cx="{lx - 4:.0f}" cy="{ly - 14:.0f}" r="17" fill="none" stroke="{INK}" stroke-width="12"/><circle cx="{lx - 4:.0f}" cy="{ly - 14:.0f}" r="17" fill="none" stroke="#C9CED4" stroke-width="6"/>'
             f'<line x1="{rx + 20:.0f}" y1="{ry - 14:.0f}" x2="{lx - 20:.0f}" y2="{ly - 14:.0f}" stroke="#C9CED4" stroke-width="5" stroke-dasharray="6 3"/>')
    GM.caped_person("tr_cuffed", flag_tur, dict(coat="#55603E", pants="#3E4630", head=SKIN2, rarm=ra, larm=la, face="panic", sweat=True), arms_extra=peaked("#55603E") + MUST + cuffs + handdot(rx, ry, SKIN2) + handdot(lx, ly, SKIN2))
    GM.caped_person("tr_cmd", flag_tur, dict(coat="#55603E", pants="#3E4630", head=SKIN2, rarm=-40, larm=150, face="smile"), arms_extra=peaked("#55603E") + MUST)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
