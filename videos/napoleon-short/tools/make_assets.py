"""SVG kit for the Napoleon Short -> ../assets/*.svg. Napoleon wears a France-flag cape (house rule) and his bicorne; hands drawn on top of props."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
PR, INK = GM.PR, GM.INK
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN = "#F2C9A0"
def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{SKIN}" stroke="{INK}" stroke-width="4"/>'
# the bicorne, worn sideways, with a tricolour cockade
BICORNE = (f'<path d="M{CX - HR * 1.55:.0f},{HY - HR * 0.55:.0f} Q{CX:.0f},{HY - HR * 2.05:.0f} {CX + HR * 1.55:.0f},{HY - HR * 0.55:.0f} Q{CX:.0f},{HY - HR * 0.85:.0f} {CX - HR * 1.55:.0f},{HY - HR * 0.55:.0f} Z" fill="#141416" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
           f'<path d="M{CX - HR * 1.3:.0f},{HY - HR * 0.68:.0f} Q{CX:.0f},{HY - HR * 1.0:.0f} {CX + HR * 1.3:.0f},{HY - HR * 0.68:.0f}" stroke="#C9A227" stroke-width="6" fill="none"/>'
           f'<circle cx="{CX + HR * 0.55:.0f}" cy="{HY - HR * 1.15:.0f}" r="{HR * 0.2:.0f}" fill="#0055A4" stroke="{INK}" stroke-width="3"/><circle cx="{CX + HR * 0.55:.0f}" cy="{HY - HR * 1.15:.0f}" r="{HR * 0.13:.0f}" fill="#FFFFFF"/><circle cx="{CX + HR * 0.55:.0f}" cy="{HY - HR * 1.15:.0f}" r="{HR * 0.07:.0f}" fill="#EF4135"/>')
NAP = dict(coat="#22306E", pants="#F1EAD6", head=SKIN, crossbelt=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    GM.caped_person("napoleon", GM.flag_fra, dict(NAP, rarm=-40, larm=150, face="smile"), arms_extra=BICORNE)
    GM.caped_person("napoleon_scheme", GM.flag_fra, dict(NAP, rarm=140, larm=40, face="flat"), arms_extra=BICORNE)
    GM.caped_person("napoleon_panic", GM.flag_fra, dict(NAP, rarm=-45, larm=-135, face="panic", stressed=True, sweat=True), arms_extra=BICORNE)
    # holding a glue bottle out to the right (hand on top of the bottle)
    ra = 5; rx, ry = hand("rarm", ra)
    glue = (f'<rect x="{rx - 16:.0f}" y="{ry - 40:.0f}" width="32" height="60" rx="6" fill="#F4F1EA" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="{rx - 16:.0f}" y="{ry - 22:.0f}" width="32" height="20" fill="#E63946"/><path d="M{rx - 7:.0f},{ry - 40:.0f} L{rx:.0f},{ry - 64:.0f} L{rx + 7:.0f},{ry - 40:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="4"/>')
    GM.caped_person("napoleon_glue", GM.flag_fra, dict(NAP, rarm=ra, larm=150, face="smile"), arms_extra=BICORNE + glue + handdot(rx, ry))
    # Voltaire: powdered wig, brown coat, quill raised (hand on top of the quill)
    spec2 = importlib.util.spec_from_file_location("cb", os.path.join(HERE, "..", "..", "canberra-long", "tools", "make_assets.py"))
    CB = importlib.util.module_from_spec(spec2); spec2.loader.exec_module(CB)
    ra = -60; rx, ry = hand("rarm", ra)
    quill = f'<path d="M{rx:.0f},{ry:.0f} Q{rx + 30:.0f},{ry - 60:.0f} {rx + 10:.0f},{ry - 110:.0f} Q{rx - 10:.0f},{ry - 60:.0f} {rx:.0f},{ry:.0f} Z" fill="#F4F1EA" stroke="{INK}" stroke-width="4"/>'
    p, _ = PR.chibi(dict(coat="#7A4A2A", pants="#3A3A40", rarm=ra, larm=150, face="smile"))
    open(os.path.join(OUT, "voltaire.svg"), "w").write(GM.svg(300, 520, f'<g transform="translate(0,80)">{"".join(p)}{CB.WIG}{quill}{handdot(rx, ry)}</g>'))
    # two newly crowned kings in their flag capes (Bavaria: white-blue lozenges; Württemberg: black-red)
    def flag_bav(x, y, w, h):
        out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/>'
        n = 7; dw, dh = w / n, h / 5
        for i in range(-1, n + 1):
            for j in range(-1, 6):
                if (i + j) % 2 == 0:
                    cx, cy = x + i * dw + (j % 2) * dw / 2, y + j * dh
                    out += f'<polygon points="{cx:.0f},{cy - dh / 2:.0f} {cx + dw / 2:.0f},{cy:.0f} {cx:.0f},{cy + dh / 2:.0f} {cx - dw / 2:.0f},{cy:.0f}" fill="#0098D4"/>'
        return out
    def flag_wue(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h / 2}" fill="#141416"/><rect x="{x}" y="{y + h / 2}" width="{w}" height="{h / 2}" fill="#DD0000"/>'
    CROWN = (f'<path d="M{CX - HR * 0.75:.0f},{HY - HR * 0.8:.0f} L{CX - HR * 0.85:.0f},{HY - HR * 1.6:.0f} L{CX - HR * 0.4:.0f},{HY - HR * 1.15:.0f} L{CX:.0f},{HY - HR * 1.75:.0f} '
             f'L{CX + HR * 0.4:.0f},{HY - HR * 1.15:.0f} L{CX + HR * 0.85:.0f},{HY - HR * 1.6:.0f} L{CX + HR * 0.75:.0f},{HY - HR * 0.8:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
             f'<circle cx="{CX:.0f}" cy="{HY - HR * 1.75:.0f}" r="9" fill="#E63946" stroke="{INK}" stroke-width="3"/>')
    for nm, fl, coat in (("bavaria", flag_bav, "#1E5AA8"), ("wurttemberg", flag_wue, "#2B2B33")):
        GM.caped_person(f"{nm}_king", fl, dict(coat=coat, pants="#F1EAD6", head=SKIN, rarm=-35, larm=-145, face="smile"), arms_extra=CROWN)
        GM.caped_person(f"{nm}_nope", fl, dict(coat=coat, pants="#F1EAD6", head=SKIN, rarm=15, larm=165, face="flat"), arms_extra=CROWN)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
