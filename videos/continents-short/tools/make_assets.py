"""Characters for 'How Many Continents Are There?': teachers with their country's flag as a cape, plus Coubertin."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("ab_assets", os.path.join(HERE, "..", "..", "america-bought-long", "tools", "make_assets.py"))
A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
S = A.S; S.K.OUT = OUT; S.K.GM.OUT = OUT
GM, INK, hand, handdot = S.GM, S.INK, S.hand, S.handdot


def chalk(x, y):   # a stick of chalk held up (hand drawn on top afterwards)
    return f'<rect x="{x - 7:.0f}" y="{y - 46:.0f}" width="14" height="44" rx="5" fill="#FFFFFF" stroke="{INK}" stroke-width="4" transform="rotate(18 {x:.0f} {y:.0f})"/>'


def main():
    os.makedirs(OUT, exist_ok=True)
    up = -55; cx, cy = hand("rarm", up)
    for nm, fl, coat, head in (("t_usa", S.flag_usa, "#2F4A6E", S.SKIN), ("t_mex", A.flag_mex, "#6E3A2F", S.SKIN2), ("t_esp", S.flag_esp, "#3E5A3A", S.SKIN), ("t_rus", A.flag_rus, "#4A3A5E", S.SKIN)):
        GM.caped_person(nm, fl, dict(coat=coat, pants="#2B2B33", head=head, rarm=up, larm=150, face="smile"), arms_extra=chalk(cx, cy) + handdot(cx, cy))
    GM.caped_person("coubertin", S.flag_fra, dict(coat="#22263A", pants="#2B2B33", head=S.SKIN, rarm=25, larm=155, face="flat"), arms_extra=S.TOPHAT)
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
