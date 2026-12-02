"""Characters for 'Generals Who Never Lost a Battle' -> ../assets/*.svg. Each commander wears his era's banner as a cape
(Vergina sun, Rashidun black banner, Byzantine purple + chi-rho, Russian white-blue-red, French tricolour, Japanese
sun banner). Hands are drawn on top of every prop. The Prophet is never depicted."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("ol_assets", os.path.join(HERE, "..", "..", "older-long", "tools", "make_assets.py"))
L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)
K = L.K; K.OUT = OUT; K.GM.OUT = OUT; L.OUT = OUT
GM, PR, INK, hand, handdot, plain = K.GM, K.PR, K.INK, K.hand, K.handdot, K.plain
CX, FEET, S, HY, HR, SKIN, SKIN2, SKIN3 = K.CX, K.FEET, K.S, K.HY, K.HR, K.SKIN, K.SKIN2, K.SKIN3
star_pts = PR.star_pts
def solid(col, extra=""):
    return lambda x, y, w, h: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}"/>' + extra.format(x=x, y=y, w=w, h=h, cx=x + w / 2, cy=y + h / 2)
def flag_rus(x, y, w, h): return "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#FFFFFF", "#0039A6", "#D52B1E")))
def flag_vergina(x, y, w, h):
    cx, cy, r = x + w / 2, y + h * 0.55, h * 0.2
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#7A1F3D"/><circle cx="{cx:.0f}" cy="{cy:.0f}" r="{r * 0.35:.0f}" fill="#F4D03F"/>'
    for i in range(16):
        a = i * math.pi / 8; s += f'<polygon points="{cx + math.cos(a) * r * 0.4:.0f},{cy + math.sin(a) * r * 0.4:.0f} {cx + math.cos(a + 0.12) * r * 1.1:.0f},{cy + math.sin(a + 0.12) * r * 1.1:.0f} {cx + math.cos(a - 0.12) * r * 1.1:.0f},{cy + math.sin(a - 0.12) * r * 1.1:.0f}" fill="#F4D03F"/>'
    return s
def flag_byz(x, y, w, h):
    cx, cy = x + w / 2, y + h * 0.55
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#5B2A86"/><circle cx="{cx:.0f}" cy="{cy:.0f}" r="{h * 0.2:.0f}" fill="none" stroke="#F4D03F" stroke-width="6"/>'
            f'<path d="M{cx - 22:.0f},{cy - 22:.0f} L{cx + 22:.0f},{cy + 22:.0f} M{cx + 22:.0f},{cy - 22:.0f} L{cx - 22:.0f},{cy + 22:.0f} M{cx:.0f},{cy - 30:.0f} V{cy + 30:.0f}" stroke="#F4D03F" stroke-width="6"/><path d="M{cx:.0f},{cy - 30:.0f} q18,0 18,10 q0,10 -18,10" stroke="#F4D03F" stroke-width="5" fill="none"/>')
def flag_persia(x, y, w, h):
    cx, cy = x + w / 2, y + h * 0.5
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#7A3E9D"/><path d="M{cx - 60:.0f},{cy - 10:.0f} Q{cx - 20:.0f},{cy - 40:.0f} {cx:.0f},{cy:.0f} Q{cx + 20:.0f},{cy - 40:.0f} {cx + 60:.0f},{cy - 10:.0f} L{cx + 30:.0f},{cy + 10:.0f} L{cx:.0f},{cy + 40:.0f} L{cx - 30:.0f},{cy + 10:.0f} Z" fill="#F4D03F"/>')
def flag_jp(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#F7F3E8"/><circle cx="{x + w / 2:.0f}" cy="{y + h * 0.5:.0f}" r="{h * 0.2:.0f}" fill="#BC002D"/>'
def flag_joseon(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#B3121B"/><circle cx="{x + w / 2:.0f}" cy="{y + h * 0.5:.0f}" r="{h * 0.2:.0f}" fill="none" stroke="#F4D03F" stroke-width="8"/><path d="M{x + w / 2 - 14:.0f},{y + h * 0.5:.0f} h28 M{x + w / 2:.0f},{y + h * 0.5 - 14:.0f} v28" stroke="#F4D03F" stroke-width="6"/>'
def flag_mongol(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1F4E8C"/><path d="M{x + w / 2 - 30:.0f},{y + h * 0.35:.0f} h60 M{x + w / 2 - 30:.0f},{y + h * 0.65:.0f} h60" stroke="#F4F1EA" stroke-width="10"/><circle cx="{x + w / 2:.0f}" cy="{y + h * 0.5:.0f}" r="12" fill="#F4D03F"/>'
def flag_rus_prince(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#9B1B1B"/><path d="M{x + w / 2 - 26:.0f},{y + h * 0.3:.0f} l26,40 l26,-40 v60 h-52 Z" fill="#F4D03F"/>'
HELM_KOR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.35:.0f} Q{CX:.0f},{HY - HR * 1.7:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.35:.0f} Z" fill="#3A3A40" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 1.1:.0f}" y="{HY - HR * 0.48:.0f}" width="{HR * 2.2:.0f}" height="{HR * 0.16:.0f}" rx="6" fill="#C9A227" stroke="{INK}" stroke-width="4"/><path d="M{CX:.0f},{HY - HR * 1.3:.0f} v-46" stroke="#B3121B" stroke-width="14" stroke-linecap="round"/>'
KING_HAT = f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.6:.0f} L{CX - HR * 0.6:.0f},{HY - HR * 1.35:.0f} L{CX + HR * 0.6:.0f},{HY - HR * 1.35:.0f} L{CX + HR * 0.7:.0f},{HY - HR * 0.6:.0f} Z" fill="#141416" stroke="{INK}" stroke-width="4"/><ellipse cx="{CX - HR * 0.95:.0f}" cy="{HY - HR * 1.15:.0f}" rx="{HR * 0.32:.0f}" ry="{HR * 0.14:.0f}" fill="#141416"/><ellipse cx="{CX + HR * 0.95:.0f}" cy="{HY - HR * 1.15:.0f}" rx="{HR * 0.32:.0f}" ry="{HR * 0.14:.0f}" fill="#141416"/>'
KABUTO = f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.4:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.4:.0f} Z" fill="#2B2B33" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.5:.0f},{HY - HR * 1.15:.0f} q-30,-60 -70,-70 M{CX + HR * 0.5:.0f},{HY - HR * 1.15:.0f} q30,-60 70,-70" stroke="#C9A227" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M{CX - HR * 1.15:.0f},{HY - HR * 0.4:.0f} l-20,40 M{CX + HR * 1.15:.0f},{HY - HR * 0.4:.0f} l20,40" stroke="#2B2B33" stroke-width="12"/>'
OLDHAIR = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.1:.0f} Q{CX - HR * 1.05:.0f},{HY - HR * 0.9:.0f} {CX - HR * 0.55:.0f},{HY - HR * 0.95:.0f} M{CX + HR * 0.95:.0f},{HY - HR * 0.1:.0f} Q{CX + HR * 1.05:.0f},{HY - HR * 0.9:.0f} {CX + HR * 0.55:.0f},{HY - HR * 0.95:.0f}" stroke="#E8E8E8" stroke-width="22" fill="none" stroke-linecap="round"/>'
MONGOL_HELM = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.45:.0f} Q{CX - HR * 0.6:.0f},{HY - HR * 1.5:.0f} {CX:.0f},{HY - HR * 1.9:.0f} Q{CX + HR * 0.6:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.45:.0f} Z" fill="#8B5A2B" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 1.1:.0f}" y="{HY - HR * 0.6:.0f}" width="{HR * 2.2:.0f}" height="{HR * 0.26:.0f}" rx="10" fill="#5A3A1A" stroke="{INK}" stroke-width="4"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.9:.0f}" r="10" fill="#B3121B"/>'
RUS_HELM = f'<path d="M{CX - HR * 0.85:.0f},{HY - HR * 0.45:.0f} Q{CX - HR * 0.85:.0f},{HY - HR * 1.4:.0f} {CX:.0f},{HY - HR * 1.85:.0f} Q{CX + HR * 0.85:.0f},{HY - HR * 1.4:.0f} {CX + HR * 0.85:.0f},{HY - HR * 0.45:.0f} Z" fill="#B0BEC5" stroke="{INK}" stroke-width="5"/><path d="M{CX:.0f},{HY - HR * 1.85:.0f} v-24" stroke="#C9A227" stroke-width="6"/>'
TURBAN_HELM = f'<path d="M{CX - HR * 0.98:.0f},{HY - HR * 0.35:.0f} Q{CX - HR:.0f},{HY - HR * 1.35:.0f} {CX:.0f},{HY - HR * 1.4:.0f} Q{CX + HR:.0f},{HY - HR * 1.35:.0f} {CX + HR * 0.98:.0f},{HY - HR * 0.35:.0f} Z" fill="#F4F1EA" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.5:.0f},{HY - HR * 1.2:.0f} Q{CX:.0f},{HY - HR * 2.0:.0f} {CX + HR * 0.5:.0f},{HY - HR * 1.2:.0f} Z" fill="#7E868E" stroke="{INK}" stroke-width="4"/>'
BYZ_HELM = f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.35:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.35:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="5"/><path d="M{CX:.0f},{HY - HR * 1.2:.0f} q30,-50 70,-30" stroke="#B3121B" stroke-width="14" fill="none" stroke-linecap="round"/>'
GREEK_HELM = f'<path d="M{CX - HR * 1.0:.0f},{HY + HR * 0.2:.0f} L{CX - HR * 1.0:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 1.55:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.6:.0f} L{CX + HR * 1.0:.0f},{HY + HR * 0.2:.0f} L{CX + HR * 0.75:.0f},{HY + HR * 0.2:.0f} L{CX + HR * 0.72:.0f},{HY - HR * 0.45:.0f} L{CX - HR * 0.72:.0f},{HY - HR * 0.45:.0f} L{CX - HR * 0.75:.0f},{HY + HR * 0.2:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.9:.0f},{HY - HR * 1.0:.0f} Q{CX:.0f},{HY - HR * 2.1:.0f} {CX + HR * 0.9:.0f},{HY - HR * 1.0:.0f}" stroke="#F4F1EA" stroke-width="26" fill="none" stroke-linecap="round"/>'
PERSIAN_CROWN = f'<path d="M{CX - HR * 0.65:.0f},{HY - HR * 0.6:.0f} L{CX - HR * 0.75:.0f},{HY - HR * 1.85:.0f} L{CX + HR * 0.75:.0f},{HY - HR * 1.85:.0f} L{CX + HR * 0.65:.0f},{HY - HR * 0.6:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.7:.0f},{HY - HR * 1.4:.0f} H{CX + HR * 0.7:.0f}" stroke="#B3121B" stroke-width="8"/>'
CURLYBEARD = f'<path d="M{CX - HR * 0.75:.0f},{HY + HR * 0.2:.0f} Q{CX - HR * 0.6:.0f},{HY + HR * 0.95:.0f} {CX:.0f},{HY + HR * 1.0:.0f} Q{CX + HR * 0.6:.0f},{HY + HR * 0.95:.0f} {CX + HR * 0.75:.0f},{HY + HR * 0.2:.0f} Q{CX:.0f},{HY + HR * 0.6:.0f} {CX - HR * 0.75:.0f},{HY + HR * 0.2:.0f} Z" fill="#2A1A10" stroke="{INK}" stroke-width="3"/>'
BEARD_K = CURLYBEARD.replace("#2A1A10", "#1A1A1A")
def sword(rx, ry): return f'<path d="M{rx:.0f},{ry:.0f} L{rx + 6:.0f},{ry - 150:.0f}" stroke="#CFD8DC" stroke-width="12" stroke-linecap="round"/><path d="M{rx - 24:.0f},{ry - 4:.0f} h48" stroke="#C9A227" stroke-width="10"/>'
def spear(rx, ry): return f'<path d="M{rx:.0f},{ry + 90:.0f} L{rx + 4:.0f},{ry - 170:.0f}" stroke="#8B5A2B" stroke-width="9"/><path d="M{rx + 4:.0f},{ry - 205:.0f} l-12,38 h24 Z" fill="#CFD8DC" stroke="{INK}" stroke-width="4"/>'
def bow(rx, ry): return f'<path d="M{rx - 10:.0f},{ry - 110:.0f} Q{rx + 50:.0f},{ry - 40:.0f} {rx - 10:.0f},{ry + 30:.0f}" stroke="#8B5A2B" stroke-width="9" fill="none"/><path d="M{rx - 10:.0f},{ry - 110:.0f} L{rx - 10:.0f},{ry + 30:.0f}" stroke="#E8E8E8" stroke-width="3"/>'


def main():
    os.makedirs(OUT, exist_ok=True)
    ra = -60; rx, ry = hand("rarm", ra)
    GM.caped_person("yi", flag_joseon, dict(coat="#B3121B", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=HELM_KOR + sword(rx, ry) + handdot(rx, ry, SKIN2))
    GM.caped_person("yi_chained", flag_joseon, dict(coat="#8A8A8A", pants="#2B2B33", head=SKIN2, rarm=100, larm=80, face="flat"), arms_extra=K.HAIR + f'<path d="M{CX - 40:.0f},{FEET - S * 0.2:.0f} h80" stroke="#7E868E" stroke-width="10" stroke-dasharray="14 6"/>')
    GM.caped_person("seonjo", flag_joseon, dict(coat="#B3121B", pants="#B3121B", head=SKIN2, rarm=-45, larm=-135, face="panic"), arms_extra=KING_HAT)
    ra = -40; rx, ry = hand("rarm", ra)
    GM.caped_person("jp_admiral", flag_jp, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="flat"), arms_extra=KABUTO + sword(rx, ry) + handdot(rx, ry, SKIN2))
    ra = -60; rx, ry = hand("rarm", ra)
    GM.caped_person("suvorov", flag_rus, dict(coat="#2E5E3A", pants="#F1EAD6", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=OLDHAIR + sword(rx, ry) + handdot(rx, ry))
    GM.caped_person("paul", flag_rus, dict(coat="#2E5E3A", pants="#F1EAD6", head=SKIN, rarm=-45, larm=-135, face="panic", sweat=True), arms_extra=K.CROWN)
    GM.caped_person("fr_soldier", L.flag_fra, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=-50, larm=150, face="flat"), arms_extra=L.BICORNE)
    ra = -40; rx, ry = hand("rarm", ra)
    GM.caped_person("subutai", flag_mongol, dict(coat="#5A3A1A", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=MONGOL_HELM + bow(rx, ry) + handdot(rx, ry, SKIN2))
    GM.caped_person("rus_prince", flag_rus_prince, dict(coat="#7A1F1F", pants="#2B2B33", head=SKIN, rarm=-45, larm=-135, face="panic"), arms_extra=RUS_HELM + BEARD_K.replace("#1A1A1A", "#8B5A2B"))
    ra = -60; rx, ry = hand("rarm", ra)
    GM.caped_person("khalid", solid("#141416"), dict(coat="#5A4A38", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=TURBAN_HELM + BEARD_K + sword(rx, ry) + handdot(rx, ry, SKIN2))
    GM.caped_person("byz", flag_byz, dict(coat="#7A1F1F", pants="#2B2B33", head=SKIN, rarm=-45, larm=-135, face="panic", sweat=True), arms_extra=BYZ_HELM)
    ra = -70; rx, ry = hand("rarm", ra)
    GM.caped_person("alexander", flag_vergina, dict(coat="#C9A227", pants="#7A1F3D", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=GREEK_HELM + spear(rx, ry) + handdot(rx, ry))
    GM.caped_person("darius", flag_persia, dict(coat="#5B2A86", pants="#5B2A86", head=SKIN2, rarm=-45, larm=-135, face="panic", sweat=True), arms_extra=PERSIAN_CROWN + CURLYBEARD)
    for i, c in enumerate(("#8B5A2B", "#6B4423", "#7A6040")):
        plain(f"hoplite{i}", dict(coat=c, pants="#5A4A38", rarm=100, larm=80, face="flat"), GREEK_HELM.replace("#C9A227", "#A0A0A0").replace("#F4F1EA", "#B3121B"))
    plain("rus_soldier", dict(coat="#2E5E3A", pants="#F1EAD6", rarm=100, larm=80, face="flat"), L.BICORNE.replace('#0055A4', '#D52B1E'))
    GM.caped_person("napoleon_sad", L.flag_fra, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=95, larm=85, face="flat"), arms_extra=L.BICORNE)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
