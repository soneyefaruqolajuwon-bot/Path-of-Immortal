"""Characters for the Svalbard Short -> ../assets/*.svg (country people in flag capes; hands drawn on top of props)."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("ar_assets", os.path.join(HERE, "..", "..", "arctic-long", "tools", "make_assets.py"))
A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
K, N = A.K, A.N; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, CX, HY, HR, SKIN = K.GM, K.INK, K.hand, K.handdot, K.CX, K.HY, K.HR, K.SKIN


def flag_prk(x, y, w, h):
    cx, cy, r = x + w * 0.34, y + h / 2, h * 0.19
    import math
    star = " ".join(f"{cx + (r * 0.9 if i % 2 == 0 else r * 0.37) * math.cos(-math.pi / 2 + i * math.pi / 5):.1f},{cy + (r * 0.9 if i % 2 == 0 else r * 0.37) * math.sin(-math.pi / 2 + i * math.pi / 5):.1f}" for i in range(10))
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#024FA2"/><rect x="{x}" y="{y + h * 0.17:.1f}" width="{w}" height="{h * 0.66:.1f}" fill="#FFF"/>'
            f'<rect x="{x}" y="{y + h * 0.22:.1f}" width="{w}" height="{h * 0.56:.1f}" fill="#ED1C27"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="#FFF"/><polygon points="{star}" fill="#ED1C27"/>')


OFFCAP = (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.6:.0f} Q{CX - HR * 1.15:.0f},{HY - HR * 1.5:.0f} {CX:.0f},{HY - HR * 1.55:.0f} Q{CX + HR * 1.15:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.6:.0f} Z" fill="#55603A" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 0.97:.0f}" y="{HY - HR * 0.8:.0f}" width="{HR * 1.94:.0f}" height="{HR * 0.2:.0f}" fill="#B3121B" stroke="{INK}" stroke-width="3"/>'
          f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.12:.0f}" r="{HR * 0.16:.0f}" fill="#E0B43A" stroke="{INK}" stroke-width="3"/>'
          f'<path d="M{CX - HR * 0.3:.0f},{HY - HR * 0.6:.0f} Q{CX + HR * 0.4:.0f},{HY - HR * 0.4:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.6:.0f}" fill="{INK}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>')
HELMET = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.5:.0f} Q{CX - HR * 1.0:.0f},{HY - HR * 1.5:.0f} {CX:.0f},{HY - HR * 1.5:.0f} Q{CX + HR * 1.0:.0f},{HY - HR * 1.5:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.5:.0f} Z" fill="#F2B830" stroke="{INK}" stroke-width="5"/>'
          f'<rect x="{CX - HR * 1.15:.0f}" y="{HY - HR * 0.62:.0f}" width="{HR * 2.3:.0f}" height="{HR * 0.18:.0f}" rx="6" fill="#E39A1E" stroke="{INK}" stroke-width="4"/>'
          f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.0:.0f}" r="{HR * 0.22:.0f}" fill="#FFF6B0" stroke="{INK}" stroke-width="4"/>')


def pickaxe(rx, ry):   # a big lump of coal held up like a trophy
    return (f'<g transform="translate({rx - 26:.0f},{ry - 44:.0f}) scale(0.82)"><path d="M-46,10 L-38,-30 L-8,-50 L30,-40 L48,-6 L36,30 L-6,42 L-36,34 Z" fill="#26272B" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
            f'<path d="M-20,-30 L4,-38 L18,-24" fill="none" stroke="#6A6D74" stroke-width="5" stroke-linecap="round"/><path d="M14,8 L30,0" stroke="#6A6D74" stroke-width="4" stroke-linecap="round"/></g>')


def main():
    ra = -40; rx, ry = hand("rarm", ra)
    GM.caped_person("prk", flag_prk, dict(coat="#55603A", pants="#3B4A2A", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=OFFCAP + pickaxe(rx, ry) + handdot(rx, ry))
    GM.caped_person("ru_miner", A.flag_rus, dict(coat="#3B4A3A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=HELMET + pickaxe(rx, ry) + handdot(rx, ry))
    ta = -70; tx, ty = hand("rarm", ta)
    GM.caped_person("no_talk", A.flag_nor, dict(coat="#00205B", pants="#2B2B33", head=SKIN, rarm=ta, larm=150, face="smile"), arms_extra=A.BEANIE + handdot(tx, ty))
    GM.caped_person("no_mad", A.flag_nor, dict(coat="#00205B", pants="#2B2B33", head=SKIN, rarm=25, larm=155, face="flat", sweat=True), arms_extra=A.BEANIE)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
