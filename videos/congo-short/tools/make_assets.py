"""Characters for the Congo Short -> ../assets/*.svg (hands drawn on top of props)."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("ar_assets", os.path.join(HERE, "..", "..", "arctic-long", "tools", "make_assets.py"))
A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
K = A.K; K.OUT = OUT; K.GM.OUT = OUT
GM, INK, hand, handdot, SKIN = K.GM, K.INK, K.hand, K.handdot, K.SKIN


def khaki(x, y, w, h):   # explorer's travel cape (Stanley is a person here, not a country)
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#B89B62"/><rect x="{x}" y="{y + h * 0.82:.0f}" width="{w}" height="{h * 0.18:.0f}" fill="#8E7442"/>'


def telescope(rx, ry):
    return (f'<g transform="translate({rx:.0f},{ry:.0f}) rotate(-35)"><rect x="-8" y="-14" width="96" height="28" rx="6" fill="#7A5A2E" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="70" y="-18" width="34" height="36" rx="6" fill="#C9A227" stroke="{INK}" stroke-width="5"/></g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(".svg"): os.remove(os.path.join(OUT, f))
    ra = -55; rx, ry = hand("rarm", ra)
    GM.caped_person("stanley", khaki, dict(coat="#D8C59A", pants="#6B5A3A", head=SKIN, rarm=ra, larm=150, face="smile"), hat="pith", arms_extra=telescope(rx, ry) + handdot(rx, ry))
    GM.caped_person("stanley_sad", khaki, dict(coat="#D8C59A", pants="#6B5A3A", head=SKIN, rarm=25, larm=155, face="flat", sweat=True), hat="pith")
    GM.caped_person("stanley_talk", khaki, dict(coat="#D8C59A", pants="#6B5A3A", head=SKIN, rarm=-70, larm=150, face="smile"), hat="pith", arms_extra=handdot(*hand("rarm", -70)))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
