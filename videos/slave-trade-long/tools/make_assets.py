"""Characters for the rich/poor long-form -> ../assets/*.svg (country people in flag capes; hands drawn on top of props)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("ar_assets", os.path.join(HERE, "..", "..", "arctic-long", "tools", "make_assets.py"))
A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
K = A.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, CX, HY, HR, SKIN, SKIN2 = K.GM, K.INK, K.hand, K.handdot, K.CX, K.HY, K.HR, K.SKIN, K.SKIN2


def star(cx, cy, r, inner=0.4, col="#FFF"):
    pts = " ".join(f"{cx + (r if i % 2 == 0 else r * inner) * math.cos(-math.pi / 2 + i * math.pi / 5):.1f},{cy + (r if i % 2 == 0 else r * inner) * math.sin(-math.pi / 2 + i * math.pi / 5):.1f}" for i in range(10))
    return f'<polygon points="{pts}" fill="{col}"/>'
def flag_chl(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#D52B1E"/><rect x="{x}" y="{y}" width="{w}" height="{h / 2:.1f}" fill="#FFF"/>'
            f'<rect x="{x}" y="{y}" width="{h / 2:.1f}" height="{h / 2:.1f}" fill="#0039A6"/>' + star(x + h / 4, y + h / 4, h * 0.13))
def flag_bol(x, y, w, h):
    return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#D52B1E", "#F9E300", "#007934")))
def flag_esp(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#AA151B"/><rect x="{x}" y="{y + h / 4:.1f}" width="{w}" height="{h / 2:.1f}" fill="#F1BF00"/>'
def flag_chn(x, y, w, h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#DE2910"/>' + star(x + w * 0.17, y + h * 0.27, h * 0.16, col="#FFDE00") + "".join(star(x + w * a, y + h * b, h * 0.055, col="#FFDE00") for a, b in ((0.33, 0.1), (0.4, 0.2), (0.4, 0.35), (0.33, 0.45)))
def flag_che(x, y, w, h):
    c, s = (x + w / 2, y + h / 2), h * 0.18
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#D52B1E"/><rect x="{c[0] - s / 2:.1f}" y="{c[1] - s * 1.6:.1f}" width="{s:.1f}" height="{s * 3.2:.1f}" fill="#FFF"/><rect x="{c[0] - s * 1.6:.1f}" y="{c[1] - s / 2:.1f}" width="{s * 3.2:.1f}" height="{s:.1f}" fill="#FFF"/>'
def flag_kor(x, y, w, h):
    cx, cy, r = x + w / 2, y + h / 2, h * 0.22
    tri = "".join(f'<g transform="translate({cx + dx * w * 0.3:.1f},{cy + dy * h * 0.3:.1f}) rotate({ang})">' + "".join(f'<rect x="-{h*0.08:.1f}" y="{-h*0.07 + k * h*0.05:.1f}" width="{h*0.16:.1f}" height="{h*0.03:.1f}" fill="#000"/>' for k in range(3)) + '</g>'
                  for dx, dy, ang in ((-1, -1, -33), (1, -1, 33), (-1, 1, 33), (1, 1, -33)))
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFF"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="#003478"/>'
            f'<path d="M{cx - r:.1f},{cy:.1f} A{r:.1f},{r:.1f} 0 0 1 {cx + r:.1f},{cy:.1f} A{r / 2:.1f},{r / 2:.1f} 0 0 1 {cx:.1f},{cy:.1f} A{r / 2:.1f},{r / 2:.1f} 0 0 0 {cx - r:.1f},{cy:.1f} Z" fill="#C60C30"/>' + tri)
def flag_prk(x, y, w, h):
    cx, cy, r = x + w * 0.34, y + h / 2, h * 0.19
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#024FA2"/><rect x="{x}" y="{y + h * 0.17:.1f}" width="{w}" height="{h * 0.66:.1f}" fill="#FFF"/>'
            f'<rect x="{x}" y="{y + h * 0.22:.1f}" width="{w}" height="{h * 0.56:.1f}" fill="#ED1C27"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="#FFF"/>' + star(cx, cy, r * 0.9, 0.38, "#ED1C27"))
def flag_sgp(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFF"/><rect x="{x}" y="{y}" width="{w}" height="{h / 2:.1f}" fill="#EF3340"/>'
            f'<circle cx="{x + w * 0.16:.1f}" cy="{y + h * 0.25:.1f}" r="{h * 0.15:.1f}" fill="#FFF"/><circle cx="{x + w * 0.2:.1f}" cy="{y + h * 0.25:.1f}" r="{h * 0.14:.1f}" fill="#EF3340"/>'
            + "".join(star(x + w * (0.26 + 0.05 * math.cos(-math.pi / 2 + i * 2 * math.pi / 5)), y + h * (0.25 + 0.09 * math.sin(-math.pi / 2 + i * 2 * math.pi / 5)), h * 0.035) for i in range(5)))
SAILOR = (f'<ellipse cx="{CX}" cy="{HY - HR * 0.78:.0f}" rx="{HR * 1.02:.0f}" ry="{HR * 0.34:.0f}" fill="#FFFFFF" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.85:.0f}" y="{HY - HR * 0.78:.0f}" width="{HR * 1.7:.0f}" height="{HR * 0.24:.0f}" fill="#1B2A4A" stroke="{INK}" stroke-width="4"/>'
          f'<rect x="{CX - HR * 0.3:.0f}" y="{HY - HR * 0.62:.0f}" width="{HR * 0.6:.0f}" height="{HR * 0.12:.0f}" fill="#E0B43A"/>')
STRAW = (f'<ellipse cx="{CX}" cy="{HY - HR * 0.62:.0f}" rx="{HR * 1.5:.0f}" ry="{HR * 0.3:.0f}" fill="#E3C27A" stroke="{INK}" stroke-width="5"/>'
         f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.66:.0f} Q{CX - HR * 0.6:.0f},{HY - HR * 1.45:.0f} {CX},{HY - HR * 1.45:.0f} Q{CX + HR * 0.6:.0f},{HY - HR * 1.45:.0f} {CX + HR * 0.7:.0f},{HY - HR * 0.66:.0f} Z" fill="#EBCB86" stroke="{INK}" stroke-width="5"/>'
         f'<rect x="{CX - HR * 0.7:.0f}" y="{HY - HR * 0.86:.0f}" width="{HR * 1.4:.0f}" height="{HR * 0.16:.0f}" fill="#A0522D"/>')
def pole_flag(rx, ry, col="#1E5AA8"):   # a flag on a pole held in the right hand (hand drawn on top afterwards)
    return (f'<line x1="{rx:.0f}" y1="{ry + 40:.0f}" x2="{rx:.0f}" y2="{ry - 190:.0f}" stroke="#6B4F2A" stroke-width="9" stroke-linecap="round"/>'
            f'<path d="M{rx:.0f},{ry - 188:.0f} L{rx + 64:.0f},{ry - 180:.0f} L{rx + 62:.0f},{ry - 124:.0f} L{rx:.0f},{ry - 130:.0f} Z" fill="{col}" stroke="{INK}" stroke-width="5"/>'
            f'<path d="M{rx + 12:.0f},{ry - 158:.0f} q10,8 20,0 q10,8 20,0" stroke="#FFF" stroke-width="5" fill="none"/>')
def wheat(rx, ry):
    s = "".join(f'<line x1="{rx:.0f}" y1="{ry + 10:.0f}" x2="{rx + dx:.0f}" y2="{ry - 120:.0f}" stroke="#C9A227" stroke-width="5"/>' for dx in (-22, 0, 22))
    s += "".join(f'<ellipse cx="{rx + dx:.0f}" cy="{ry - 120 + k * 14:.0f}" rx="8" ry="13" fill="#E8C24A" stroke="{INK}" stroke-width="3"/>' for dx in (-22, 0, 22) for k in range(3))
    return s


def flag_deu(x, y, w, h):
    return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#000000", "#DD0000", "#FFCE00")))


def flask(rx, ry):   # a glass flask with a swirl of "air", held in the right hand (hand drawn on top afterwards)
    return (f'<g transform="translate({min(rx, 244):.0f},{ry - 60:.0f})"><path d="M-14,-58 L14,-58 L14,-20 L46,40 Q50,58 32,58 L-32,58 Q-50,58 -46,40 L-14,-20 Z" fill="#E8F6FF" stroke="{INK}" stroke-width="5" opacity="0.95"/>'
            f'<path d="M-38,30 L38,30 L44,44 Q46,54 32,54 L-32,54 Q-46,54 -44,44 Z" fill="#7FD8FF"/><rect x="-18" y="-66" width="36" height="12" rx="4" fill="#C9D6DF" stroke="{INK}" stroke-width="4"/></g>')


def gavel(rx, ry):   # a wooden gavel held up in the right hand (hand drawn on top afterwards)
    return (f'<line x1="{rx:.0f}" y1="{ry + 18:.0f}" x2="{rx - 18:.0f}" y2="{ry - 92:.0f}" stroke="#7A4A22" stroke-width="12" stroke-linecap="round"/>'
            f'<g transform="translate({rx - 20:.0f},{ry - 104:.0f}) rotate(-6)"><rect x="-46" y="-22" width="92" height="44" rx="10" fill="#9C5B2A" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="-52" y="-25" width="14" height="50" rx="5" fill="#C9973F" stroke="{INK}" stroke-width="4"/><rect x="38" y="-25" width="14" height="50" rx="5" fill="#C9973F" stroke="{INK}" stroke-width="4"/></g>')


def flag_per(x, y, w, h):
    return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#D91023", "#FFFFFF", "#D91023")))


BOWLER = (f'<ellipse cx="{CX}" cy="{HY - HR * 0.72:.0f}" rx="{HR * 1.15:.0f}" ry="{HR * 0.2:.0f}" fill="#2A2420" stroke="{INK}" stroke-width="5"/>'
          f'<path d="M{CX - HR * 0.72:.0f},{HY - HR * 0.75:.0f} Q{CX - HR * 0.75:.0f},{HY - HR * 1.6:.0f} {CX},{HY - HR * 1.6:.0f} Q{CX + HR * 0.75:.0f},{HY - HR * 1.6:.0f} {CX + HR * 0.72:.0f},{HY - HR * 0.75:.0f} Z" fill="#3A322C" stroke="{INK}" stroke-width="5"/>')


def bottle(rx, ry):   # a wine bottle held up in the right hand (hand drawn on top afterwards)
    return (f'<g transform="translate({min(rx, 250):.0f},{ry - 30:.0f}) rotate(12)"><rect x="-14" y="-40" width="28" height="70" rx="8" fill="#5B1A2A" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="-6" y="-66" width="12" height="28" fill="#5B1A2A" stroke="{INK}" stroke-width="4"/><rect x="-10" y="-12" width="20" height="18" fill="#F1E3C0"/></g>')


def flag_prt(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#DA291C"/><rect x="{x}" y="{y}" width="{w * 0.4:.1f}" height="{h}" fill="#046A38"/>'
            f'<circle cx="{x + w * 0.4:.1f}" cy="{y + h / 2:.1f}" r="{h * 0.2:.1f}" fill="#FFE900" stroke="{INK}" stroke-width="2"/>')
def flag_gbr(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#012169"/><path d="M{x},{y} L{x + w},{y + h} M{x + w},{y} L{x},{y + h}" stroke="#FFF" stroke-width="{h * 0.2:.1f}"/>'
            f'<path d="M{x},{y} L{x + w},{y + h} M{x + w},{y} L{x},{y + h}" stroke="#C8102E" stroke-width="{h * 0.07:.1f}"/>'
            f'<path d="M{x + w / 2:.1f},{y} V{y + h} M{x},{y + h / 2:.1f} H{x + w}" stroke="#FFF" stroke-width="{h * 0.33:.1f}"/>'
            f'<path d="M{x + w / 2:.1f},{y} V{y + h} M{x},{y + h / 2:.1f} H{x + w}" stroke="#C8102E" stroke-width="{h * 0.2:.1f}"/>')
def flag_usa(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 13:.1f}" width="{w}" height="{h / 13 + 0.3:.1f}" fill="{"#B22234" if i % 2 == 0 else "#FFF"}"/>' for i in range(13))
    return s + f'<rect x="{x}" y="{y}" width="{w * 0.42:.1f}" height="{h * 7 / 13:.1f}" fill="#3C3B6E"/>' + "".join(star(x + w * (0.05 + 0.08 * c), y + h * (0.08 + 0.12 * r), h * 0.035) for r in range(4) for c in range(5))
def flag_bra(x, y, w, h):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#009C3B"/><polygon points="{x + w * 0.08:.1f},{y + h / 2:.1f} {x + w / 2:.1f},{y + h * 0.1:.1f} {x + w * 0.92:.1f},{y + h / 2:.1f} {x + w / 2:.1f},{y + h * 0.9:.1f}" fill="#FFDF00"/>'
            f'<circle cx="{x + w / 2:.1f}" cy="{y + h / 2:.1f}" r="{h * 0.22:.1f}" fill="#002776"/>')
def flag_fra(x, y, w, h):
    return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#0055A4", "#FFFFFF", "#EF4135")))
def flag_nld(x, y, w, h):
    return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#AE1C28", "#FFFFFF", "#21468B")))
TOPHAT = (f'<rect x="{CX - HR * 1.05:.0f}" y="{HY - HR * 0.82:.0f}" width="{HR * 2.1:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#1E1C22" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.66:.0f}" y="{HY - HR * 1.9:.0f}" width="{HR * 1.32:.0f}" height="{HR * 1.12:.0f}" fill="#26242B" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.66:.0f}" y="{HY - HR * 1.0:.0f}" width="{HR * 1.32:.0f}" height="{HR * 0.14:.0f}" fill="#6B1E1E"/>')
TRICORN = (f'<path d="M{CX - HR * 1.25:.0f},{HY - HR * 0.7:.0f} Q{CX},{HY - HR * 1.05:.0f} {CX + HR * 1.25:.0f},{HY - HR * 0.7:.0f} L{CX + HR * 0.75:.0f},{HY - HR * 1.35:.0f} Q{CX},{HY - HR * 1.75:.0f} {CX - HR * 0.75:.0f},{HY - HR * 1.35:.0f} Z" fill="#23201E" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
           f'<path d="M{CX - HR * 1.1:.0f},{HY - HR * 0.78:.0f} Q{CX},{HY - HR * 1.1:.0f} {CX + HR * 1.1:.0f},{HY - HR * 0.78:.0f}" stroke="#C9A227" stroke-width="5" fill="none"/>')
def scroll(rx, ry):   # a rolled-open law held up in the right hand (hand drawn on top afterwards)
    return (f'<g transform="translate({min(rx, 236):.0f},{ry - 58:.0f}) rotate(8)"><rect x="-34" y="-46" width="68" height="92" fill="#F3E6C4" stroke="{INK}" stroke-width="5"/>'
            + "".join(f'<line x1="-22" y1="{-28 + k * 14}" x2="22" y2="{-28 + k * 14}" stroke="#8A7A5A" stroke-width="4"/>' for k in range(5))
            + f'<rect x="-42" y="-56" width="84" height="16" rx="8" fill="#D9C38F" stroke="{INK}" stroke-width="5"/><rect x="-42" y="40" width="84" height="16" rx="8" fill="#D9C38F" stroke="{INK}" stroke-width="5"/></g>')
def ledger(rx, ry):   # a merchant's ledger book held in the right hand
    return (f'<g transform="translate({min(rx, 236):.0f},{ry - 44:.0f}) rotate(-6)"><rect x="-40" y="-50" width="80" height="100" rx="6" fill="#5A2E1E" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="-30" y="-40" width="60" height="80" fill="#3E1F14"/><rect x="-18" y="-14" width="36" height="22" fill="#C9A227"/></g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(".svg"): os.remove(os.path.join(OUT, f))
    up = -60; ux, uy = hand("rarm", up)
    sv = -55; sx, sy = hand("rarm", sv)
    lv = -35; lx, ly = hand("rarm", lv)
    GM.caped_person("prt", flag_prt, dict(coat="#2E2A26", pants="#2B2B33", head=SKIN, rarm=lv, larm=150, face="flat"), arms_extra=TRICORN + ledger(lx, ly) + handdot(lx, ly))
    GM.caped_person("prt_plain", flag_prt, dict(coat="#2E2A26", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=TRICORN)
    GM.caped_person("esp", flag_esp, dict(coat="#3A2A22", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=TRICORN)
    GM.caped_person("gbr", flag_gbr, dict(coat="#22263A", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=TRICORN)
    GM.caped_person("fra", flag_fra, dict(coat="#2A2E44", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=TRICORN)
    GM.caped_person("nld", flag_nld, dict(coat="#2E2A26", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"), arms_extra=TRICORN)
    GM.caped_person("gbr_law", flag_gbr, dict(coat="#22263A", pants="#2B2B33", head=SKIN, rarm=sv, larm=150, face="flat"), arms_extra=TOPHAT + scroll(sx, sy) + handdot(sx, sy))
    GM.caped_person("usa_law", flag_usa, dict(coat="#2A2A33", pants="#2B2B33", head=SKIN, rarm=sv, larm=150, face="flat"), arms_extra=TOPHAT + scroll(sx, sy) + handdot(sx, sy))
    GM.caped_person("bra_law", flag_bra, dict(coat="#2A3A2E", pants="#2B2B33", head=SKIN2, rarm=sv, larm=150, face="flat"), arms_extra=TOPHAT + scroll(sx, sy) + handdot(sx, sy))
    GM.caped_person("bra", flag_bra, dict(coat="#5A4632", pants="#2B2B33", head=SKIN, rarm=lv, larm=150, face="flat"), arms_extra=TOPHAT + ledger(lx, ly) + handdot(lx, ly))
    open(os.path.join(HERE, "..", "src", "flags.json"), "w").write("{}")
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
