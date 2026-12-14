"""Flag-caped characters for the Baarle Short: Belgian + Dutch residents, the Duke of Brabant and the Lord of Breda."""
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
CAPE = "100,224 200,224 242,270 292,412 8,412 58,270"
INK = "#141416"


def stripes(kind, cols):
    if kind == "v":
        return "".join(f'<rect x="{5 + i * 290 / 3:.1f}" y="211" width="{290 / 3 + 0.6:.1f}" height="210" fill="{c}"/>' for i, c in enumerate(cols))
    return "".join(f'<rect x="5" y="{211 + i * 70:.1f}" width="290" height="70.6" fill="{c}"/>' for i, c in enumerate(cols))


def arm(x1, y1, x2, y2, sleeve):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{INK}" stroke-width="39" stroke-linecap="round"/>'
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{sleeve}" stroke-width="31" stroke-linecap="round"/>')


def hand(x, y):
    return f'<circle cx="{x}" cy="{y}" r="16.7" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/>'


def person(name, cape, coat, hat="", mouth="smile", pose="wave", brows=""):
    sid = "cape" + name
    if pose == "wave":     # right arm up waving, left down
        arms = arm(95.7, 269.5, 16, 315.5, coat) + arm(204.3, 269.5, 262, 190, coat); hands = hand(16, 315.5) + hand(262, 190)
    elif pose == "point":  # right arm straight out
        arms = arm(95.7, 269.5, 16, 315.5, coat) + arm(204.3, 269.5, 292, 262, coat); hands = hand(16, 315.5) + hand(292, 262)
    else:                  # both down
        arms = arm(95.7, 269.5, 16, 315.5, coat) + arm(204.3, 269.5, 284, 315.5, coat); hands = hand(16, 315.5) + hand(284, 315.5)
    m = {"smile": f'<path d="M128,174 Q150,198 172,174" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>',
         "grin": f'<path d="M122,170 Q150,214 178,170 Z" fill="#7A1E22" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>',
         "smug": f'<path d="M132,180 Q156,190 174,172" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>'}[mouth]
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 520" width="300" height="520"><defs><clipPath id="{sid}"><polygon points="{CAPE}"/></clipPath></defs>'
           f'<g transform="translate(0,80)"><polygon points="{CAPE}" fill="#000" opacity="0.25" transform="translate(6,8)"/>'
           f'<g clip-path="url(#{sid})">{cape}</g><polygon points="{CAPE}" fill="none" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>'
           f'<ellipse cx="150" cy="420" rx="92" ry="15" fill="#000" opacity="0.22"/>'
           f'<rect x="104" y="353" width="33.4" height="67" rx="5" fill="#2B2B33" stroke="{INK}" stroke-width="5"/><ellipse cx="123.7" cy="418" rx="25" ry="10.5" fill="{INK}"/>'
           f'<rect x="162.5" y="353" width="33.4" height="67" rx="5" fill="#2B2B33" stroke="{INK}" stroke-width="5"/><ellipse cx="182.3" cy="418" rx="25" ry="10.5" fill="{INK}"/>'
           f'{arms}<path d="M104,227.7 L196,227.7 L221,361.5 L79,361.5 Z" fill="{coat}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
           f'<circle cx="150" cy="135.8" r="96" fill="#F2C9A0" stroke="{INK}" stroke-width="6"/>'
           f'<ellipse cx="115.4" cy="133.8" rx="9.6" ry="14.4" fill="{INK}"/><ellipse cx="184.6" cy="133.8" rx="9.6" ry="14.4" fill="{INK}"/>{brows}{m}'
           f'<circle cx="150" cy="228" r="13" fill="#C9A227" stroke="{INK}" stroke-width="5"/>{hat}{hands}</g></svg>')
    open(os.path.join(OUT, name + ".svg"), "w").write(svg)


HAIR_BROWN = f'<path d="M58,110 Q60,30 150,36 Q240,30 242,110 Q220,72 150,70 Q84,72 58,110 Z" fill="#5A3A22" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
HAIR_BLOND = f'<path d="M56,116 Q54,28 150,34 Q246,28 244,116 Q230,66 176,74 Q150,58 124,74 Q72,66 56,116 Z" fill="#E2B85A" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
CROWN = (f'<path d="M78,58 L92,-6 L120,34 L150,-22 L180,34 L208,-6 L222,58 Z" fill="#E7B83A" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
         f'<circle cx="150" cy="-22" r="9" fill="#C0392B" stroke="{INK}" stroke-width="4"/>')
BERET = (f'<ellipse cx="150" cy="52" rx="118" ry="34" fill="#3A2350" stroke="{INK}" stroke-width="5"/>'
         f'<path d="M150,18 l0,-18" stroke="{INK}" stroke-width="6" stroke-linecap="round"/><path d="M200,40 q28,-30 46,-16" stroke="#F4F1E8" stroke-width="10" fill="none" stroke-linecap="round"/>')
BROWS_UP = f'<path d="M98,104 L130,98 M170,98 L202,104" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'

person("bel", stripes("v", ["#141416", "#FDDA24", "#EF3340"]), "#2F4A6B", HAIR_BROWN, "grin", "wave", BROWS_UP)
person("nld", stripes("h", ["#AE1C28", "#FFFFFF", "#21468B"]), "#7A4A2A", HAIR_BLOND, "smile", "wave", BROWS_UP)
person("nld_point", stripes("h", ["#AE1C28", "#FFFFFF", "#21468B"]), "#7A4A2A", HAIR_BLOND, "smug", "point")
person("brabant", '<rect x="5" y="211" width="290" height="210" fill="#1A1A1A"/><path d="M150,250 l40,40 -20,10 30,60 -50,-30 -50,30 30,-60 -20,-10 Z" fill="#F2C230" stroke="#141416" stroke-width="4"/>', "#5B1F2A", CROWN, "smug", "point")
person("breda", '<rect x="5" y="211" width="290" height="210" fill="#B3262E"/><rect x="5" y="285" width="290" height="60" fill="#F4F1E8"/>', "#2D3E2A", BERET, "smile", "down")
print("ok")
