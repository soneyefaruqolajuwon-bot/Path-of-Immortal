"""Characters for the North Pole Short -> ../assets/*.svg. Russia, Denmark and Canada are people wearing their flags as
capes; Santa and the lawyer are plain characters. Hands are drawn on top of every prop (house rules)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("os_assets", os.path.join(HERE, "..", "..", "older-short", "tools", "make_assets.py"))
K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K); K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, plain = K.GM, K.INK, K.hand, K.handdot, K.plain
CX, HY, HR, SKIN = K.CX, K.HY, K.HR, K.SKIN


def flag_rus(x, y, w, h): return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#FFFFFF", "#0039A6", "#D52B1E")))
def flag_dnk(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#C8102E"/><rect x="{x + w * 0.3:.1f}" y="{y}" width="{w * 0.12:.1f}" height="{h}" fill="#FFF"/><rect x="{x}" y="{y + h * 0.42:.1f}" width="{w}" height="{h * 0.16:.1f}" fill="#FFF"/>'
def leaf(cx, cy, s, col="#D52B1E"):
    pts = [(0, -1), (0.12, -0.72), (0.32, -0.8), (0.26, -0.42), (0.62, -0.62), (0.56, -0.44), (0.8, -0.38), (0.5, -0.08), (0.58, 0.06), (0.08, 0.0), (0.06, 0.42), (-0.06, 0.42), (-0.08, 0.0), (-0.58, 0.06), (-0.5, -0.08), (-0.8, -0.38), (-0.56, -0.44), (-0.62, -0.62), (-0.26, -0.42), (-0.32, -0.8), (-0.12, -0.72)]
    return f'<polygon points="{" ".join(f"{cx + px * s:.1f},{cy + py * s:.1f}" for px, py in pts)}" fill="{col}"/>'
def flag_can(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFF"/><rect x="{x}" y="{y}" width="{w / 4:.1f}" height="{h}" fill="#D52B1E"/><rect x="{x + w * 0.75:.1f}" y="{y}" width="{w / 4:.1f}" height="{h}" fill="#D52B1E"/>' + leaf(x + w / 2, y + h * 0.46, h * 0.36)

USHANKA = (f'<path d="M{CX - HR * 1.05:.0f},{HY - HR * 0.35:.0f} Q{CX - HR * 1.05:.0f},{HY - HR * 1.55:.0f} {CX:.0f},{HY - HR * 1.55:.0f} Q{CX + HR * 1.05:.0f},{HY - HR * 1.55:.0f} {CX + HR * 1.05:.0f},{HY - HR * 0.35:.0f} Z" fill="#6B4A2E" stroke="{INK}" stroke-width="5"/>'
           f'<rect x="{CX - HR * 1.1:.0f}" y="{HY - HR * 0.9:.0f}" width="{HR * 2.2:.0f}" height="{HR * 0.42:.0f}" rx="12" fill="#8A6A48" stroke="{INK}" stroke-width="5"/>'
           + "".join(f'<rect x="{CX + sd * HR * 1.0 - HR * 0.2:.0f}" y="{HY - HR * 0.5:.0f}" width="{HR * 0.4:.0f}" height="{HR * 0.75:.0f}" rx="10" fill="#8A6A48" stroke="{INK}" stroke-width="5"/>' for sd in (-1, 1))
           + f'<circle cx="{CX:.0f}" cy="{HY - HR * 0.7:.0f}" r="{HR * 0.13:.0f}" fill="#D4AF37" stroke="{INK}" stroke-width="3"/>')
MOUNTIE = (f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.62:.0f}" rx="{HR * 1.45:.0f}" ry="{HR * 0.22:.0f}" fill="#8B5A2B" stroke="{INK}" stroke-width="5"/>'
           f'<path d="M{CX - HR * 0.8:.0f},{HY - HR * 0.66:.0f} L{CX - HR * 0.3:.0f},{HY - HR * 1.7:.0f} Q{CX:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.3:.0f},{HY - HR * 1.7:.0f} L{CX + HR * 0.8:.0f},{HY - HR * 0.66:.0f} Z" fill="#A0703C" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
           f'<rect x="{CX - HR * 0.78:.0f}" y="{HY - HR * 0.92:.0f}" width="{HR * 1.56:.0f}" height="{HR * 0.18:.0f}" fill="#3A2A1A"/>')
SANTAHAT = (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.55:.0f} Q{CX - HR * 0.6:.0f},{HY - HR * 1.9:.0f} {CX + HR * 0.4:.0f},{HY - HR * 1.6:.0f} Q{CX + HR * 1.2:.0f},{HY - HR * 1.4:.0f} {CX + HR * 1.35:.0f},{HY - HR * 0.75:.0f} L{CX + HR * 0.95:.0f},{HY - HR * 0.55:.0f} Z" fill="#C8102E" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
            f'<rect x="{CX - HR * 1.08:.0f}" y="{HY - HR * 0.82:.0f}" width="{HR * 2.16:.0f}" height="{HR * 0.36:.0f}" rx="14" fill="#FFFFFF" stroke="{INK}" stroke-width="5"/>'
            f'<circle cx="{CX + HR * 1.38:.0f}" cy="{HY - HR * 0.7:.0f}" r="{HR * 0.2:.0f}" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>')
BEARD = (f'<path d="M{CX - HR * 0.92:.0f},{HY + HR * 0.05:.0f} Q{CX - HR * 1.0:.0f},{HY + HR * 1.3:.0f} {CX:.0f},{HY + HR * 1.5:.0f} Q{CX + HR * 1.0:.0f},{HY + HR * 1.3:.0f} {CX + HR * 0.92:.0f},{HY + HR * 0.05:.0f} Q{CX + HR * 0.5:.0f},{HY + HR * 0.55:.0f} {CX:.0f},{HY + HR * 0.5:.0f} Q{CX - HR * 0.5:.0f},{HY + HR * 0.55:.0f} {CX - HR * 0.92:.0f},{HY + HR * 0.05:.0f} Z" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>'
         f'<path d="M{CX - HR * 0.4:.0f},{HY + HR * 0.42:.0f} Q{CX - HR * 0.2:.0f},{HY + HR * 0.28:.0f} {CX:.0f},{HY + HR * 0.38:.0f} Q{CX + HR * 0.2:.0f},{HY + HR * 0.28:.0f} {CX + HR * 0.4:.0f},{HY + HR * 0.42:.0f}" fill="#FFFFFF" stroke="{INK}" stroke-width="4"/>'
         f'<path d="M{CX - HR * 0.16:.0f},{HY + HR * 0.62:.0f} Q{CX:.0f},{HY + HR * 0.76:.0f} {CX + HR * 0.16:.0f},{HY + HR * 0.62:.0f}" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>')
BELT = '<rect x="100" y="370" width="100" height="16" fill="#1E1E22" stroke="#141416" stroke-width="3"/><rect x="138" y="366" width="24" height="24" fill="none" stroke="#E0B43A" stroke-width="5"/>'


def scroll_prop(rx, ry, text, col="#7A1F1F", rot=-10):
    return (f'<g transform="translate({rx - 40:.0f},{ry - 44:.0f}) rotate({rot})"><rect x="-38" y="-48" width="76" height="96" rx="6" fill="#F4EBD3" stroke="{INK}" stroke-width="5"/>'
            f'<text x="0" y="-18" font-family="Montserrat" font-weight="800" font-size="17" text-anchor="middle" fill="{col}">{text}</text>'
            f'<path d="M-24,2 H24 M-24,16 H24 M-24,30 H10" stroke="#B9A98A" stroke-width="4"/></g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    # Russia: ushanka, plants a little flag (hand on top of the pole)
    # Russia, Denmark (via Greenland) and Canada with their claim scrolls (the titanium flag is drawn in the scene)
    ra = -40; rx, ry = hand("rarm", ra)
    GM.caped_person("ru", flag_rus, dict(coat="#3B4A3A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=USHANKA + scroll_prop(rx, ry, "CLAIM") + handdot(rx, ry))
    GM.caped_person("dk", flag_dnk, dict(coat="#2B3A55", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#C8102E"), arms_extra=K.HAIR + scroll_prop(rx, ry, "CLAIM") + handdot(rx, ry))
    GM.caped_person("ca", flag_can, dict(coat="#B3121B", pants="#1E2A44", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=MOUNTIE + scroll_prop(rx, ry, "CLAIM") + handdot(rx, ry))
    # Canada's minister with Santa's citizenship certificate
    cert = scroll_prop(rx, ry, "CITIZEN", "#B3121B", -6) + leaf(rx - 40, ry - 14, 14)
    GM.caped_person("ca_min", flag_can, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile", tie="#D52B1E"), arms_extra=K.HAIR + cert + handdot(rx, ry))
    # Santa: with a letter, with a passport, and worried
    ra = -40; rx, ry = hand("rarm", ra)
    letter = f'<g transform="translate({rx - 40:.0f},{ry - 30:.0f}) rotate(-12)"><rect x="-44" y="-30" width="88" height="60" rx="4" fill="#FFF" stroke="{INK}" stroke-width="5"/><path d="M-44,-30 L0,6 L44,-30" fill="none" stroke="{INK}" stroke-width="4"/><rect x="22" y="-24" width="16" height="18" fill="#C8102E"/></g>'
    passport = f'<g transform="translate({rx - 34:.0f},{ry - 40:.0f}) rotate(-10)"><rect x="-30" y="-42" width="60" height="84" rx="6" fill="#1F3C88" stroke="{INK}" stroke-width="5"/><circle cx="0" cy="-6" r="13" fill="none" stroke="#E0B43A" stroke-width="4"/><text x="0" y="26" font-family="Montserrat" font-weight="800" font-size="11" text-anchor="middle" fill="#E0B43A">PASSPORT</text></g>'
    base = dict(coat="#C8102E", pants="#C8102E", rarm=ra, larm=150, face="smile")
    plain("santa", base, K.WHITEHAIR + BEARD + SANTAHAT + BELT + letter + handdot(rx, ry))
    plain("santa_pass", base, K.WHITEHAIR + BEARD + SANTAHAT + BELT + passport + handdot(rx, ry))
    plain("santa_worried", dict(base, rarm=25, larm=155, face="flat", sweat=True), K.WHITEHAIR + BEARD + SANTAHAT + BELT)
    # the lawyer with a briefcase (hand on top of the handle)
    la = 100; lx, ly = hand("larm", la)
    case = f'<rect x="{lx - 46:.0f}" y="{ly + 4:.0f}" width="92" height="66" rx="8" fill="#6B3A1A" stroke="{INK}" stroke-width="5"/><path d="M{lx - 16:.0f},{ly + 4:.0f} V{ly - 8:.0f} H{lx + 16:.0f} V{ly + 4:.0f}" fill="none" stroke="{INK}" stroke-width="6"/><rect x="{lx - 6:.0f}" y="{ly + 30:.0f}" width="12" height="10" fill="#E0B43A"/>'
    plain("lawyer", dict(coat="#2B2B33", pants="#2B2B33", rarm=-35, larm=la, face="smile", tie="#7A1F1F"), K.HAIR + K.GLASSES + case + handdot(lx, ly))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
