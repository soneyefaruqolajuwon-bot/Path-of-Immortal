"""SVG kit for the Moon vs Australia Short -> ../assets/*.svg
Australia acts as a person in an Australia-flag cape (house rule); Mercator and the photo people are plain chibis. Hands stay on top of props."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("gm", os.path.join(HERE, "..", "..", "gambia", "tools", "make_assets.py"))
GM = importlib.util.module_from_spec(spec); spec.loader.exec_module(GM); GM.OUT = OUT
spec2 = importlib.util.spec_from_file_location("cb", os.path.join(HERE, "..", "..", "canberra-long", "tools", "make_assets.py"))
CB = importlib.util.module_from_spec(spec2); spec2.loader.exec_module(CB)
PR, INK, svg = GM.PR, GM.INK, GM.svg
CX, FEET, S = 150, 420, 440 * 0.95
HY, HR = FEET - S * 0.68, S * 0.23
SKIN = "#F2C9A0"
def save(n, c): os.makedirs(OUT, exist_ok=True); open(os.path.join(OUT, n), "w").write(c)
def hand(key, a):
    side = -1 if key == "larm" else 1
    return CX + side * S * 0.13 + S * 0.22 * math.cos(math.radians(a)), FEET - S * 0.36 + S * 0.22 * math.sin(math.radians(a))
def handdot(x, y): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{S * 0.04:.1f}" fill="{SKIN}" stroke="{INK}" stroke-width="4"/>'
BUSH = (f'<ellipse cx="{CX}" cy="{HY - HR * 0.55:.0f}" rx="{HR * 1.5:.0f}" ry="{HR * 0.22:.0f}" fill="#8B5A2B" stroke="{INK}" stroke-width="5"/>'
        f'<path d="M{CX - HR * 0.9:.0f},{HY - HR * 0.55:.0f} Q{CX - HR * 0.9:.0f},{HY - HR * 1.5:.0f} {CX},{HY - HR * 1.5:.0f} Q{CX + HR * 0.9:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.9:.0f},{HY - HR * 0.55:.0f} Z" fill="#A0703C" stroke="{INK}" stroke-width="5"/>'
        f'<rect x="{CX - HR * 0.9:.0f}" y="{HY - HR * 0.8:.0f}" width="{HR * 1.8:.0f}" height="{HR * 0.16:.0f}" fill="#5A3A1A"/>')
CAP = (f'<path d="M{CX - HR * 1.0:.0f},{HY - HR * 0.35:.0f} Q{CX - HR * 1.05:.0f},{HY - HR * 1.25:.0f} {CX},{HY - HR * 1.2:.0f} Q{CX + HR * 1.05:.0f},{HY - HR * 1.25:.0f} {CX + HR * 1.0:.0f},{HY - HR * 0.35:.0f} Z" fill="#1A1A1E" stroke="{INK}" stroke-width="5"/>')


def main():
    os.makedirs(OUT, exist_ok=True)
    aus = dict(coat="#0B3D91", pants="#2B2B33", head=SKIN)
    # Australia pointing up, shocked (at giant Greenland); Australia cheering (end)
    GM.caped_person("aus_point", CB.flag_aus, dict(aus, rarm=-65, larm=150, face="panic", stressed=True), arms_extra=BUSH)
    GM.caped_person("aus_cheer", CB.flag_aus, dict(aus, rarm=-35, larm=-145, face="smile"), arms_extra=BUSH)
    # Gerardus Mercator: dark scholar's cap + grey beard, both hands up (he grips the top of the chart drawn in the canvas)
    p, _ = PR.chibi(dict(coat="#2B2233", pants="#1A1A1E", rarm=-55, larm=-125, face="flat", beard="chin", beard_c="#B8B8B8"))
    save("mercator.svg", svg(300, 520, f'<g transform="translate(0,80)">{"".join(p)}{CAP}{handdot(*hand("rarm", -55))}{handdot(*hand("larm", -125))}</g>'))
    # the group photo: three friends, smiling
    for nm, coat in (("pal_a", "#C0392B"), ("pal_b", "#2E7D32"), ("pal_c", "#6C3483")):
        p, _ = PR.chibi(dict(coat=coat, pants="#2B2B33", rarm=40, larm=140, face="smile"))
        save(f"{nm}.svg", svg(300, 520, f'<g transform="translate(0,80)">{"".join(p)}</g>'))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
