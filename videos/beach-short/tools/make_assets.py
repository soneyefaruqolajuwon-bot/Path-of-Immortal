"""Characters for the Bolivia-beach Short -> ../assets/*.svg (flag capes; hands drawn on top of props)."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("rl_assets", os.path.join(HERE, "..", "..", "rich-long", "tools", "make_assets.py"))
RL = importlib.util.module_from_spec(spec); spec.loader.exec_module(RL)
K = RL.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, SKIN, SKIN2 = K.GM, K.INK, K.hand, K.handdot, K.SKIN, K.SKIN2
flag_bol, flag_chl, STRAW = RL.flag_bol, RL.flag_chl, RL.STRAW


def flag_per(x, y, w, h):
    return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#D91023", "#FFFFFF", "#D91023")))


def umbrella(rx, ry):   # closed... no: an open beach umbrella in Bolivia's colours, pole held in the right hand
    top = ry - 200
    segs = "".join(f'<path d="M{rx:.0f},{top:.0f} L{rx + a:.0f},{top + 46:.0f} Q{rx + (a + b) / 2:.0f},{top + 30:.0f} {rx + b:.0f},{top + 46:.0f} Z" fill="{c}" stroke="{INK}" stroke-width="4"/>'
                   for (a, b), c in zip(((-110, -55), (-55, 0), (0, 55), (55, 110)), ("#D52B1E", "#F9E300", "#007934", "#D52B1E")))
    return f'<line x1="{rx:.0f}" y1="{ry + 50:.0f}" x2="{rx:.0f}" y2="{top:.0f}" stroke="#6B4F2A" stroke-width="9" stroke-linecap="round"/>' + segs


def scroll(rx, ry):
    return (f'<g transform="translate({rx:.0f},{ry - 70:.0f}) rotate(-8)"><rect x="-48" y="-60" width="96" height="120" rx="6" fill="#F4E7C5" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="-58" y="-70" width="116" height="20" rx="10" fill="#D9C08A" stroke="{INK}" stroke-width="5"/><rect x="-58" y="50" width="116" height="20" rx="10" fill="#D9C08A" stroke="{INK}" stroke-width="5"/>'
            + "".join(f'<line x1="-32" y1="{-30 + k * 18}" x2="32" y2="{-30 + k * 18}" stroke="#8A7A5A" stroke-width="5"/>' for k in range(4)) + '</g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(".svg"): os.remove(os.path.join(OUT, f))
    ra = -35; ux, uy = hand("rarm", ra)
    GM.caped_person("bol_trav", flag_bol, dict(coat="#F28C28", pants="#2B5B84", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=STRAW + umbrella(ux, uy) + handdot(ux, uy))
    GM.caped_person("bol_trav_flat", flag_bol, dict(coat="#F28C28", pants="#2B5B84", head=SKIN2, rarm=ra, larm=155, face="flat"), arms_extra=STRAW + umbrella(ux, uy) + handdot(ux, uy))
    sa = -60; sx, sy = hand("rarm", sa)
    GM.caped_person("per", flag_per, dict(coat="#22324A", pants="#2B2B33", head=SKIN, rarm=sa, larm=150, face="smile", tie="#D91023"), arms_extra=scroll(sx, sy) + handdot(sx, sy))
    GM.caped_person("bol_off", flag_bol, dict(coat="#2E2E38", pants="#2B2B33", head=SKIN2, rarm=-60, larm=150, face="smile", tie="#F9E300"), arms_extra=handdot(*hand("rarm", -60)))
    GM.caped_person("chl", flag_chl, dict(coat="#2B3A67", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat"))
    print(sorted(f for f in os.listdir(OUT) if f.endswith(".svg")))


if __name__ == "__main__":
    main()
