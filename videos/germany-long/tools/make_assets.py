"""SVG kit for "Germany Is Younger Than the United States" -> ../assets/*.svg.
People who act for a country wear its flag as a cape (house rule); ordinary people (the Grimms, a farmer, a merchant, List) wear plain
period clothes. Hands are drawn on top of every prop. Napoleon and the two kings are reused from ../napoleon-short."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
PR, INK, svg = GM.PR, GM.INK, GM.PR.svg
star_pts = PR.star_pts
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN = "#F2C9A0"


def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{SKIN}" stroke="{INK}" stroke-width="4"/>'
def hbands(cols):
    return lambda x, y, w, h: "".join(f'<rect x="{x}" y="{y + i * h / len(cols):.1f}" width="{w}" height="{h / len(cols) + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(cols))
flag_deu, flag_pru, flag_imp = hbands(("#000000", "#DD0000", "#FFCE00")), hbands(("#141416", "#F4F1EA")), hbands(("#141416", "#F4F1EA", "#D52B1E"))
flag_sax, flag_bad = hbands(("#F4F1EA", "#2E8B57")), hbands(("#FFD200", "#D52B1E", "#FFD200"))
def flag_usa(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 13:.1f}" width="{w}" height="{h / 13 + 0.5:.1f}" fill="{"#B22234" if i % 2 == 0 else "#FFFFFF"}"/>' for i in range(13))
    s += f'<rect x="{x}" y="{y}" width="{w * 0.42:.0f}" height="{h * 7 / 13:.0f}" fill="#3C3B6E"/>'
    for i in range(4):
        for j in range(3): s += f'<polygon points="{star_pts(x + w * 0.05 + i * w * 0.1, y + h * 0.07 + j * h * 0.15, h * 0.035)}" fill="#FFF"/>'
    return s
def flag_can(x, y, w, h):
    cx, cy, r = x + w / 2, y + h * 0.52, h * 0.3
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/><rect x="{x}" y="{y}" width="{w * 0.25}" height="{h}" fill="#D52B1E"/><rect x="{x + w * 0.75}" y="{y}" width="{w * 0.25}" height="{h}" fill="#D52B1E"/>'
            f'<polygon points="{star_pts(cx, cy - r * 0.1, r)}" fill="#D52B1E"/>')

CROWN = (f'<path d="M{CX - HR * 0.75:.0f},{HY - HR * 0.8:.0f} L{CX - HR * 0.85:.0f},{HY - HR * 1.6:.0f} L{CX - HR * 0.4:.0f},{HY - HR * 1.15:.0f} L{CX:.0f},{HY - HR * 1.75:.0f} '
         f'L{CX + HR * 0.4:.0f},{HY - HR * 1.15:.0f} L{CX + HR * 0.85:.0f},{HY - HR * 1.6:.0f} L{CX + HR * 0.75:.0f},{HY - HR * 0.8:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
         f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.75:.0f}" r="9" fill="#E63946" stroke="{INK}" stroke-width="3"/>')
PICKEL = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.35:.0f} Q{CX - HR * 1.05:.0f},{HY - HR * 1.35:.0f} {CX:.0f},{HY - HR * 1.35:.0f} Q{CX + HR * 1.05:.0f},{HY - HR * 1.35:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.35:.0f} Z" fill="#1A1A1E" stroke="{INK}" stroke-width="5"/>'
          f'<path d="M{CX - HR * 0.12:.0f},{HY - HR * 1.33:.0f} L{CX:.0f},{HY - HR * 2.0:.0f} L{CX + HR * 0.12:.0f},{HY - HR * 1.33:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="4"/>'
          f'<path d="M{CX - HR * 0.3:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 1.25:.0f} {CX + HR * 0.3:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 0.45:.0f} {CX - HR * 0.3:.0f},{HY - HR * 0.6:.0f} Z" fill="#E5B83C" stroke="{INK}" stroke-width="3"/>'
          f'<rect x="{CX - HR * 1.1:.0f}" y="{HY - HR * 0.42:.0f}" width="{HR * 2.2:.0f}" height="{HR * 0.16:.0f}" rx="6" fill="#141416"/>')
TOP = (f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 1.95:.0f}" width="{HR * 1.24:.0f}" height="{HR * 1.2:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
       f'<rect x="{CX - HR * 0.62:.0f}" y="{HY - HR * 1.05:.0f}" width="{HR * 1.24:.0f}" height="{HR * 0.2:.0f}" fill="#7A1F1F"/>'
       f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.78:.0f}" rx="{HR * 1.05:.0f}" ry="{HR * 0.16:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>')
STRAW = (f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.7:.0f}" rx="{HR * 1.45:.0f}" ry="{HR * 0.25:.0f}" fill="#E3C46B" stroke="{INK}" stroke-width="5"/>'
         f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.75:.0f} Q{CX:.0f},{HY - HR * 1.7:.0f} {CX + HR * 0.7:.0f},{HY - HR * 0.75:.0f} Z" fill="#EBCF7E" stroke="{INK}" stroke-width="5"/>'
         f'<rect x="{CX - HR * 0.68:.0f}" y="{HY - HR * 0.98:.0f}" width="{HR * 1.36:.0f}" height="{HR * 0.16:.0f}" fill="#B5523B"/>')
KEPI = (f'<path d="M{CX - HR * 0.75:.0f},{HY - HR * 0.55:.0f} L{CX - HR * 0.62:.0f},{HY - HR * 1.45:.0f} L{CX + HR * 0.7:.0f},{HY - HR * 1.35:.0f} L{CX + HR * 0.8:.0f},{HY - HR * 0.55:.0f} Z" fill="#C8102E" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
        f'<rect x="{CX - HR * 0.78:.0f}" y="{HY - HR * 0.85:.0f}" width="{HR * 1.6:.0f}" height="{HR * 0.3:.0f}" fill="#22306E"/><ellipse cx="{CX + HR * 0.45:.0f}" cy="{HY - HR * 0.5:.0f}" rx="{HR * 0.6:.0f}" ry="{HR * 0.12:.0f}" fill="{INK}"/>')
TOQUE = (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 2.0:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.4:.0f} Z" fill="#D52B1E" stroke="{INK}" stroke-width="5"/>'
         f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.25:.0f}" r="{HR * 0.22:.0f}" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/><rect x="{CX - HR:.0f}" y="{HY - HR * 0.55:.0f}" width="{HR * 2:.0f}" height="{HR * 0.25:.0f}" rx="8" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>')
STOV = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 1.35:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 0.75:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.4:.0f} Z" fill="#E8E4D8" stroke="{INK}" stroke-width="5"/>'
def stache(col="#3A2614", w=0.55):
    return f'<path d="M{CX - HR * w:.0f},{HY + HR * 0.45:.0f} Q{CX - HR * 0.2:.0f},{HY + HR * 0.12:.0f} {CX:.0f},{HY + HR * 0.3:.0f} Q{CX + HR * 0.2:.0f},{HY + HR * 0.12:.0f} {CX + HR * w:.0f},{HY + HR * 0.45:.0f} Q{CX:.0f},{HY + HR * 0.4:.0f} {CX - HR * w:.0f},{HY + HR * 0.45:.0f} Z" fill="{col}" stroke="{INK}" stroke-width="3"/>'
def pen(x, y, rot=-35):
    return f'<g transform="rotate({rot} {x:.0f} {y:.0f})"><rect x="{x - 6:.0f}" y="{y - 90:.0f}" width="12" height="88" rx="3" fill="#1E1E22" stroke="{INK}" stroke-width="3"/><path d="M{x - 6:.0f},{y - 2:.0f} L{x:.0f},{y + 20:.0f} L{x + 6:.0f},{y - 2:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="3"/></g>'


def plain(name, o, extra=""):
    parts, _ = PR.chibi(o)
    open(os.path.join(OUT, f"{name}.svg"), "w").write(svg(300, 520, f'<g transform="translate(0,80)">{"".join(parts)}{extra}</g>'))


def main():
    os.makedirs(OUT, exist_ok=True)
    # the three "birthdays": an American, a Canadian, and baby Germany (pacifier + bib)
    GM.caped_person("us_cape", flag_usa, dict(coat="#2E3B55", pants="#23233A", head=SKIN, rarm=-50, larm=150, face="smile"), hat="beret" if False else None, arms_extra=TOP)
    GM.caped_person("can_cape", flag_can, dict(coat="#7A1F1F", pants="#2B2B33", head=SKIN, rarm=-40, larm=150, face="smile"), arms_extra=TOQUE)
    paci = (f'<path d="M{CX - HR * 0.7:.0f},{FEET - S * 0.47:.0f} Q{CX:.0f},{FEET - S * 0.36:.0f} {CX + HR * 0.7:.0f},{FEET - S * 0.47:.0f} Z" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>'
            f'<ellipse cx="{CX:.0f}" cy="{HY + HR * 0.5:.0f}" rx="{HR * 0.36:.0f}" ry="{HR * 0.22:.0f}" fill="#7FD3FF" stroke="{INK}" stroke-width="4"/><circle cx="{CX:.0f}" cy="{HY + HR * 0.5:.0f}" r="{HR * 0.12:.0f}" fill="#F4D03F" stroke="{INK}" stroke-width="3"/>'
            f'<path d="M{CX:.0f},{HY - HR:.0f} q22,-30 6,-48" stroke="{INK}" stroke-width="5" fill="none"/>')
    GM.caped_person("de_baby", flag_deu, dict(coat="#F4E3B0", pants="#F4E3B0", head=SKIN, rarm=-60, larm=-120, face="smile"), arms_extra=paci)
    # the Brothers Grimm: notebook and quill, plain clothes (hands on top of both props)
    ra = -55; rx, ry = hand("rarm", ra)
    book = f'<g transform="rotate(-8 {rx:.0f} {ry:.0f}) translate(-46,0)"><rect x="{rx - 60:.0f}" y="{ry - 62:.0f}" width="120" height="78" rx="6" fill="#7A1F1F" stroke="{INK}" stroke-width="5"/><rect x="{rx - 52:.0f}" y="{ry - 56:.0f}" width="104" height="64" fill="#F4EBD3"/><line x1="{rx:.0f}" y1="{ry - 56:.0f}" x2="{rx:.0f}" y2="{ry + 8:.0f}" stroke="{INK}" stroke-width="3"/></g>'
    plain("grimm1", dict(coat="#3A4A3A", pants="#2B2B33", rarm=ra, larm=150, face="smile", hat="top"), book + handdot(rx, ry))
    ra = -60; rx, ry = hand("rarm", ra)
    quill = f'<path d="M{rx:.0f},{ry:.0f} Q{rx + 30:.0f},{ry - 60:.0f} {rx + 10:.0f},{ry - 110:.0f} Q{rx - 10:.0f},{ry - 60:.0f} {rx:.0f},{ry:.0f} Z" fill="#F4F1EA" stroke="{INK}" stroke-width="4"/>'
    plain("grimm2", dict(coat="#4A3A2A", pants="#2B2B33", rarm=ra, larm=150, face="smile", hat="top"), quill + handdot(rx, ry))
    # a Bavarian farmer (pitchfork) and a Hamburg merchant (money bag)
    ra = -70; rx, ry = hand("rarm", ra)
    fork = f'<line x1="{rx:.0f}" y1="{ry + 120:.0f}" x2="{rx:.0f}" y2="{ry - 120:.0f}" stroke="#7A5A3A" stroke-width="9" stroke-linecap="round"/><path d="M{rx - 24:.0f},{ry - 160:.0f} V{ry - 120:.0f} H{rx + 24:.0f} V{ry - 160:.0f} M{rx:.0f},{ry - 165:.0f} V{ry - 120:.0f}" stroke="#8A8F92" stroke-width="6" fill="none"/>'
    plain("farmer", dict(coat="#6B8E4E", pants="#5A4A38", rarm=ra, larm=150, face="smile"), fork + STRAW + handdot(rx, ry))
    ra = 65; rx, ry = hand("rarm", ra)
    bag = f'<path d="M{rx - 34:.0f},{ry + 6:.0f} Q{rx - 48:.0f},{ry + 80:.0f} {rx:.0f},{ry + 82:.0f} Q{rx + 48:.0f},{ry + 80:.0f} {rx + 34:.0f},{ry + 6:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="5"/><text x="{rx:.0f}" y="{ry + 62:.0f}" font-family="Montserrat" font-weight="800" font-size="34" text-anchor="middle" fill="{INK}">$</text>'
    plain("merchant", dict(coat="#2E3B55", pants="#2B2B33", rarm=ra, larm=150, face="smile", hat="top", tie="#7A1F1F"), bag + handdot(rx, ry))
    # Friedrich List (economist, sideburns): pointing, and with a lightbulb idea
    plain("list", dict(coat="#3A3F55", pants="#2B2B33", rarm=-55, larm=150, face="smile", beard="chops", beard_c="#5A3A1A", tie="#F4F1EA"))
    bulb = (f'<circle cx="{CX + 110:.0f}" cy="{HY - HR * 1.6:.0f}" r="36" fill="#FFE27A" stroke="{INK}" stroke-width="5"/><rect x="{CX + 96:.0f}" y="{HY - HR * 1.6 + 32:.0f}" width="28" height="20" fill="#9AA0A3" stroke="{INK}" stroke-width="4"/>'
            + "".join(f'<line x1="{CX + 110 + 50 * math.cos(a):.0f}" y1="{HY - HR * 1.6 + 50 * math.sin(a):.0f}" x2="{CX + 110 + 66 * math.cos(a):.0f}" y2="{HY - HR * 1.6 + 66 * math.sin(a):.0f}" stroke="#FFD43B" stroke-width="6" stroke-linecap="round"/>' for a in (-2.6, -2.0, -1.57, -1.1, -0.5)))
    plain("list_idea", dict(coat="#3A3F55", pants="#2B2B33", rarm=-80, larm=150, face="smile", beard="chops", beard_c="#5A3A1A", tie="#F4F1EA"), bulb)
    # 1848: a Frankfurt liberal (black-red-gold, the colours of the 1848 movement) offering a crown on a cushion; the King of Prussia refusing
    ra = -50; rx, ry = hand("rarm", ra); rx0 = rx; rx = rx - 34
    cush = (f'<ellipse cx="{rx + 10:.0f}" cy="{ry - 14:.0f}" rx="62" ry="18" fill="#7A1F1F" stroke="{INK}" stroke-width="5"/>'
            f'<path d="M{rx - 26:.0f},{ry - 24:.0f} L{rx - 32:.0f},{ry - 70:.0f} L{rx - 10:.0f},{ry - 46:.0f} L{rx + 10:.0f},{ry - 78:.0f} L{rx + 30:.0f},{ry - 46:.0f} L{rx + 52:.0f},{ry - 70:.0f} L{rx + 46:.0f},{ry - 24:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>')
    GM.caped_person("liberal", flag_deu, dict(coat="#3A3F45", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#F4F1EA"), arms_extra=TOP + cush + handdot(rx0, ry))
    GM.caped_person("fw4", flag_pru, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=-5, larm=185, face="flat"), arms_extra=CROWN + stache("#6B4A2A", 0.4))
    # Bismarck: pickelhaube + walrus moustache; pointing, and holding a pen
    GM.caped_person("bismarck", flag_pru, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=-50, larm=150, face="flat"), arms_extra=PICKEL + stache("#8A7A6A", 0.75))
    ra = -30; rx, ry = hand("rarm", ra)
    GM.caped_person("bismarck_pen", flag_pru, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=PICKEL + stache("#8A7A6A", 0.75) + pen(rx, ry, -15) + handdot(rx, ry))
    # a Prussian soldier with a rifle (hand on top of the rifle)
    ra = -100; rx, ry = hand("rarm", ra)
    rifle = f'<line x1="{rx + 4:.0f}" y1="{ry + 130:.0f}" x2="{rx + 4:.0f}" y2="{ry - 120:.0f}" stroke="#5A3A1A" stroke-width="12" stroke-linecap="round"/><line x1="{rx + 4:.0f}" y1="{ry - 120:.0f}" x2="{rx + 4:.0f}" y2="{ry - 160:.0f}" stroke="#8A8F92" stroke-width="5"/>'
    GM.caped_person("soldier", flag_pru, dict(coat="#22306E", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="flat", crossbelt=True), arms_extra=PICKEL + rifle + handdot(rx, ry))
    # Wilhelm I, proclaimed emperor (black-white-red imperial cape, white whiskers)
    GM.caped_person("wilhelm", flag_imp, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=-40, larm=-140, face="smile", beard="chops", beard_c="#ECECEC"), arms_extra=CROWN + stache("#ECECEC", 0.6))
    GM.caped_person("wilhelm_k", flag_pru, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=-40, larm=150, face="smile", beard="chops", beard_c="#ECECEC"), arms_extra=CROWN + stache("#ECECEC", 0.6))
    # France: furious in 1870, pointing at the room in 1919
    GM.caped_person("fr_angry", GM.flag_fra, dict(coat="#22306E", pants="#C8102E", head=SKIN, rarm=-70, larm=-110, face="panic", stressed=True), arms_extra=KEPI)
    GM.caped_person("fr_point", GM.flag_fra, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=-10, larm=150, face="flat"), arms_extra=stache("#ECECEC", 0.6) + f'<path d="M{CX - HR:.0f},{HY - HR * 0.3:.0f} Q{CX:.0f},{HY - HR * 1.3:.0f} {CX + HR:.0f},{HY - HR * 0.3:.0f}" fill="#ECECEC" stroke="{INK}" stroke-width="4"/>')
    # 1919: a German delegate (the old black-white-red flag) signing, pen in hand
    ra = 50; rx, ry = hand("rarm", ra)
    GM.caped_person("de1919", flag_imp, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="flat", tie="#F4F1EA", sweat=True), arms_extra=pen(rx, ry, -10) + handdot(rx, ry))
    # two more German princes for the Hall of Mirrors
    GM.caped_person("prince_sax", flag_sax, dict(coat="#2E5A3A", pants="#F1EAD6", head=SKIN, rarm=-35, larm=150, face="smile"), arms_extra=CROWN)
    GM.caped_person("prince_bad", flag_bad, dict(coat="#7A1F1F", pants="#F1EAD6", head=SKIN, rarm=-35, larm=150, face="smile"), arms_extra=CROWN)
    # the Austrian emperor (red-white-red), shrugging with his old crown
    GM.caped_person("aut_king", hbands(("#ED2939", "#FFFFFF", "#ED2939")), dict(coat="#F1EAD6", pants="#ED2939", head=SKIN, rarm=-20, larm=200, face="flat"), arms_extra=CROWN)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
