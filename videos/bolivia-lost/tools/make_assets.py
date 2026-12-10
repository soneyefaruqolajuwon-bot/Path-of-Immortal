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


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(".svg"): os.remove(os.path.join(OUT, f))
    up = -60; ux, uy = hand("rarm", up)
    fa = -40; flx, fly = hand("rarm", fa)
    GM.caped_person("deu_chem", flag_deu, dict(coat="#F4F4F4", pants="#3A3A44", head=SKIN, rarm=fa, larm=150, face="smile", tie="#DD0000"), arms_extra=K.HAIR + flask(flx, fly) + handdot(flx, fly))
    gv = -55; gx, gy = hand("rarm", gv)
    GM.caped_person("bol_off", flag_bol, dict(coat="#2E2E38", pants="#2B2B33", head=SKIN2, rarm=gv, larm=150, face="smile", tie="#F9E300"), arms_extra=gavel(gx, gy) + handdot(gx, gy))
    GM.caped_person("bol_dip", flag_bol, dict(coat="#2E2E38", pants="#2B2B33", head=SKIN2, rarm=up, larm=150, face="flat", tie="#F9E300"), arms_extra=handdot(ux, uy))
    GM.caped_person("per_grau", flag_per, dict(coat="#1B2A4A", pants="#1B2A4A", head=SKIN2, rarm=up, larm=150, face="smile"), arms_extra=SAILOR + handdot(ux, uy))
    GM.caped_person("bol_abaroa", flag_bol, dict(coat="#6B4A2B", pants="#2B2B33", head=SKIN2, rarm=up, larm=150, face="flat", tie="#7A1F1F"), arms_extra=BOWLER + handdot(ux, uy))
    bv = -45; bx, by = hand("rarm", bv)
    GM.caped_person("bol_gen", flag_bol, dict(coat="#3B4A32", pants="#2B2B33", head=SKIN2, rarm=bv, larm=150, face="smile"), hat="kepi", arms_extra=bottle(bx, by) + handdot(bx, by))
    GM.caped_person("chl_soldier", flag_chl, dict(coat="#2B3A67", pants="#B3121B", head=SKIN, rarm=-20, larm=150, face="flat"), hat="kepi")
    GM.caped_person("chl", flag_chl, dict(coat="#2B3A67", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile"), arms_extra=handdot(ux, uy))
    GM.caped_person("bol_sad", flag_bol, dict(coat="#5A4632", pants="#2B2B33", head=SKIN2, rarm=25, larm=155, face="flat", sweat=True))
    GM.caped_person("bol_sailor", flag_bol, dict(coat="#FFFFFF", pants="#1B2A4A", head=SKIN2, rarm=up, larm=150, face="smile"), arms_extra=SAILOR + handdot(ux, uy))
    fx, fy = hand("rarm", -30)
    GM.caped_person("bol_march", flag_bol, dict(coat="#FFFFFF", pants="#1B2A4A", head=SKIN2, rarm=-30, larm=150, face="smile"), arms_extra=SAILOR + pole_flag(fx, fy) + handdot(fx, fy))
    wx, wy = hand("rarm", -40)
    GM.caped_person("farm_esp", flag_esp, dict(coat="#7A5A3A", pants="#3B3B33", head=SKIN, rarm=-40, larm=150, face="smile"), arms_extra=STRAW + wheat(wx, wy) + handdot(wx, wy))
    GM.caped_person("farm_chn", flag_chn, dict(coat="#3A5A7A", pants="#2B2B33", head=SKIN, rarm=-40, larm=150, face="smile"), arms_extra=STRAW + wheat(wx, wy) + handdot(wx, wy))
    GM.caped_person("kor", flag_kor, dict(coat="#22324A", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile", tie="#C60C30"), arms_extra=handdot(ux, uy))
    GM.caped_person("prk", flag_prk, dict(coat="#55603A", pants="#3B4A2A", head=SKIN, rarm=25, larm=155, face="flat"))
    GM.caped_person("che", flag_che, dict(coat="#22324A", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile", tie="#D52B1E"), arms_extra=handdot(ux, uy))
    GM.caped_person("sgp", flag_sgp, dict(coat="#F2F2F2", pants="#2B2B33", head=SKIN, rarm=up, larm=150, face="smile", tie="#EF3340"), arms_extra=K.HAIR + handdot(ux, uy))
    open(os.path.join(HERE, "..", "src", "flags.json"), "w").write("{}")
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
