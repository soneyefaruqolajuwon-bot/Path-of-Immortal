"""Characters for the 'older than the US' long-form -> ../assets/*.svg. Reuses the Short's kit; every country is a person
wearing its flag as a cape, and hands are drawn on top of every prop (house rules)."""
import importlib.util, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "assets")
spec = importlib.util.spec_from_file_location("os_assets", os.path.join(HERE, "..", "..", "older-short", "tools", "make_assets.py"))
K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K)
K.OUT = OUT; K.GM.OUT = OUT
GM, PR, INK, hand, handdot, plain = K.GM, K.PR, K.INK, K.hand, K.handdot, K.plain
CX, FEET, S, HY, HR = K.CX, K.FEET, K.S, K.HY, K.HR
SKIN, SKIN2, SKIN3 = K.SKIN, K.SKIN2, K.SKIN3
star_pts = PR.star_pts
def flag_gbr_old(x, y, w, h):   # the 1707-1800 Union flag: no red diagonal cross for Ireland yet
    cx, cy = x + w / 2, y + h / 2
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#012169"/>'
            f'<path d="M{x},{y} L{x + w},{y + h} M{x + w},{y} L{x},{y + h}" stroke="#FFF" stroke-width="{h * 0.2:.0f}"/>'
            f'<path d="M{cx:.0f},{y} V{y + h} M{x},{cy:.0f} H{x + w}" stroke="#FFF" stroke-width="{h * 0.3:.0f}"/>'
            f'<path d="M{cx:.0f},{y} V{y + h} M{x},{cy:.0f} H{x + w}" stroke="#C8102E" stroke-width="{h * 0.17:.0f}"/>')
def flag_eth(x, y, w, h):
    s = "".join(f'<rect x="{x}" y="{y + i * h / 3:.1f}" width="{w}" height="{h / 3 + 0.5:.1f}" fill="{c}"/>' for i, c in enumerate(("#078930", "#FCDD09", "#DA121A")))
    return s + f'<circle cx="{x + w / 2:.0f}" cy="{y + h / 2:.0f}" r="{h * 0.2:.0f}" fill="#0F47AF"/><polygon points="{star_pts(x + w / 2, y + h / 2, h * 0.15)}" fill="none" stroke="#FCDD09" stroke-width="4"/>'
def flag_ita(x, y, w, h): return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#009246", "#FFFFFF", "#CE2B37")))
def flag_fra(x, y, w, h): return "".join(f'<rect x="{x + i * w / 3:.1f}" y="{y}" width="{w / 3 + 0.5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(("#0055A4", "#FFFFFF", "#EF4135")))
def flag_fra_old(x, y, w, h):   # royal France: gold lilies on blue
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1F3B9E"/>'
    for i in range(4):
        for j in range(3):
            px, py = x + w * (0.15 + i * 0.24), y + h * (0.18 + j * 0.3)
            s += f'<path d="M{px:.0f},{py - 14:.0f} q8,10 0,22 q-8,-12 0,-22 M{px - 12:.0f},{py:.0f} q6,-8 12,4 q6,-12 12,-4" stroke="#F4D03F" stroke-width="5" fill="#F4D03F"/>'
    return s
def flag_esp(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#AA151B"/><rect x="{x}" y="{y + h / 4:.1f}" width="{w}" height="{h / 2:.1f}" fill="#F1BF00"/>'
def flag_jpn(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFF"/><circle cx="{x + w / 2:.0f}" cy="{y + h * 0.45:.0f}" r="{h * 0.2:.0f}" fill="#BC002D"/>'
WIG = (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.2:.0f} Q{CX - HR:.0f},{HY - HR * 1.15:.0f} {CX:.0f},{HY - HR * 1.1:.0f} Q{CX + HR:.0f},{HY - HR * 1.15:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.2:.0f} Q{CX:.0f},{HY - HR * 0.7:.0f} {CX - HR * 0.95:.0f},{HY - HR * 0.2:.0f} Z" fill="#F1F1F1" stroke="{INK}" stroke-width="4"/>'
       f'<circle cx="{CX - HR * 0.95:.0f}" cy="{HY + HR * 0.05:.0f}" r="{HR * 0.2:.0f}" fill="#F1F1F1" stroke="{INK}" stroke-width="4"/><circle cx="{CX + HR * 0.95:.0f}" cy="{HY + HR * 0.05:.0f}" r="{HR * 0.2:.0f}" fill="#F1F1F1" stroke="{INK}" stroke-width="4"/>')
TURBAN = (f'<path d="M{CX - HR * 0.95:.0f},{HY - HR * 0.4:.0f} Q{CX - HR * 1.0:.0f},{HY - HR * 1.6:.0f} {CX:.0f},{HY - HR * 1.55:.0f} Q{CX + HR * 1.0:.0f},{HY - HR * 1.6:.0f} {CX + HR * 0.95:.0f},{HY - HR * 0.4:.0f} Z" fill="#F7F3E8" stroke="{INK}" stroke-width="5"/>'
          f'<path d="M{CX - HR * 0.8:.0f},{HY - HR * 0.9:.0f} Q{CX:.0f},{HY - HR * 0.6:.0f} {CX + HR * 0.8:.0f},{HY - HR * 1.1:.0f}" stroke="#D9D0BA" stroke-width="5" fill="none"/>')
BICORNE = f'<path d="M{CX - HR * 1.35:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 1.9:.0f} {CX + HR * 1.35:.0f},{HY - HR * 0.6:.0f} Q{CX:.0f},{HY - HR * 0.9:.0f} {CX - HR * 1.35:.0f},{HY - HR * 0.6:.0f} Z" fill="#1E1E22" stroke="{INK}" stroke-width="5"/><circle cx="{CX + HR * 0.3:.0f}" cy="{HY - HR * 1.05:.0f}" r="12" fill="#0055A4" stroke="#FFF" stroke-width="4"/>'
SHAKO = f'<rect x="{CX - HR * 0.6:.0f}" y="{HY - HR * 1.7:.0f}" width="{HR * 1.2:.0f}" height="{HR * 1.0:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/><rect x="{CX - HR * 0.66:.0f}" y="{HY - HR * 0.82:.0f}" width="{HR * 1.32:.0f}" height="{HR * 0.14:.0f}" fill="#141416"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.35:.0f}" r="10" fill="#F4D03F"/><path d="M{CX:.0f},{HY - HR * 1.7:.0f} v-30" stroke="#FFF" stroke-width="10"/>'
SLOUCH = f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.75:.0f}" rx="{HR * 1.4:.0f}" ry="{HR * 0.22:.0f}" fill="#6B5A3A" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.8:.0f} Q{CX:.0f},{HY - HR * 1.65:.0f} {CX + HR * 0.7:.0f},{HY - HR * 0.8:.0f} Z" fill="#7A6844" stroke="{INK}" stroke-width="5"/><path d="M{CX + HR * 0.7:.0f},{HY - HR * 0.8:.0f} Q{CX + HR * 1.2:.0f},{HY - HR * 1.2:.0f} {CX + HR * 1.35:.0f},{HY - HR * 0.75:.0f}" fill="#6B5A3A" stroke="{INK}" stroke-width="4"/>'
PLUMECROWN = (f'<path d="M{CX - HR * 0.75:.0f},{HY - HR * 0.7:.0f} Q{CX:.0f},{HY - HR * 1.6:.0f} {CX + HR * 0.75:.0f},{HY - HR * 0.7:.0f} Z" fill="#C9A227" stroke="{INK}" stroke-width="5"/>'
              f'<path d="M{CX:.0f},{HY - HR * 1.4:.0f} q-20,-36 6,-66 q-2,34 16,62" fill="#5FAF4E" stroke="{INK}" stroke-width="4"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.1:.0f}" r="10" fill="#E63946" stroke="{INK}" stroke-width="3"/>')
ETHCROWN = (f'<path d="M{CX - HR * 0.7:.0f},{HY - HR * 0.7:.0f} L{CX - HR * 0.6:.0f},{HY - HR * 1.7:.0f} Q{CX:.0f},{HY - HR * 2.0:.0f} {CX + HR * 0.6:.0f},{HY - HR * 1.7:.0f} L{CX + HR * 0.7:.0f},{HY - HR * 0.7:.0f} Z" fill="#F4D03F" stroke="{INK}" stroke-width="5"/>'
            f'<path d="M{CX:.0f},{HY - HR * 2.0:.0f} v-26 M{CX - 12:.0f},{HY - HR * 2.0 - 14:.0f} h24" stroke="#F4D03F" stroke-width="6"/><circle cx="{CX:.0f}" cy="{HY - HR * 1.2:.0f}" r="10" fill="#E63946"/>')
PLUMEHAT = f'<ellipse cx="{CX:.0f}" cy="{HY - HR * 0.75:.0f}" rx="{HR * 1.2:.0f}" ry="{HR * 0.2:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/><path d="M{CX - HR * 0.6:.0f},{HY - HR * 0.8:.0f} Q{CX:.0f},{HY - HR * 1.5:.0f} {CX + HR * 0.6:.0f},{HY - HR * 0.8:.0f} Z" fill="#1E1E22"/><path d="M{CX - HR * 0.3:.0f},{HY - HR * 1.2:.0f} q-26,-26 -8,-52 q8,22 30,44" fill="#2E7D32" stroke="{INK}" stroke-width="3"/>'
COUNTHAT = f'<path d="M{CX - HR * 0.9:.0f},{HY - HR * 0.7:.0f} Q{CX - HR * 0.6:.0f},{HY - HR * 1.6:.0f} {CX + HR * 0.4:.0f},{HY - HR * 1.4:.0f} Q{CX + HR * 0.9:.0f},{HY - HR * 1.0:.0f} {CX + HR * 0.9:.0f},{HY - HR * 0.7:.0f} Z" fill="#7A1F1F" stroke="{INK}" stroke-width="5"/><path d="M{CX + HR * 0.3:.0f},{HY - HR * 1.4:.0f} q40,-40 70,-20" stroke="#F4F1EA" stroke-width="8" fill="none"/>'
CAPREG = f'<path d="M{CX - HR * 0.85:.0f},{HY - HR * 0.65:.0f} Q{CX:.0f},{HY - HR * 1.45:.0f} {CX + HR * 0.85:.0f},{HY - HR * 0.65:.0f} Z" fill="#1E1E22" stroke="{INK}" stroke-width="5"/><ellipse cx="{CX:.0f}" cy="{HY - HR * 0.68:.0f}" rx="{HR * 0.95:.0f}" ry="{HR * 0.12:.0f}" fill="#1E1E22"/><path d="M{CX + HR * 0.4:.0f},{HY - HR * 1.1:.0f} q30,-40 60,-30" stroke="#FFF" stroke-width="7" fill="none"/>'
HACHI = f'<path d="M{CX - HR * 0.98:.0f},{HY - HR * 0.45:.0f} Q{CX:.0f},{HY - HR * 0.7:.0f} {CX + HR * 0.98:.0f},{HY - HR * 0.45:.0f}" stroke="#FFF" stroke-width="16" fill="none"/><circle cx="{CX:.0f}" cy="{HY - HR * 0.58:.0f}" r="9" fill="#BC002D"/>' + K.HAIR
LINCOLNHAT = f'<rect x="{CX - HR * 0.55:.0f}" y="{HY - HR * 2.0:.0f}" width="{HR * 1.1:.0f}" height="{HR * 1.3:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/><ellipse cx="{CX:.0f}" cy="{HY - HR * 0.72:.0f}" rx="{HR * 1.0:.0f}" ry="{HR * 0.15:.0f}" fill="#1E1E22" stroke="{INK}" stroke-width="5"/>'
CHINBEARD = f'<path d="M{CX - HR * 0.8:.0f},{HY + HR * 0.2:.0f} Q{CX:.0f},{HY + HR * 1.35:.0f} {CX + HR * 0.8:.0f},{HY + HR * 0.2:.0f} Q{CX:.0f},{HY + HR * 0.8:.0f} {CX - HR * 0.8:.0f},{HY + HR * 0.2:.0f} Z" fill="#2A2A2E"/>'
REDBEARD = CHINBEARD.replace("#2A2A2E", "#B5651D")
def scroll(x, y, txt, rot=0, w=90, h=110, col="#F4EBD3"):
    return (f'<g transform="translate({x:.0f},{y:.0f}) rotate({rot})"><rect x="{-w / 2}" y="{-h / 2}" width="{w}" height="{h}" fill="{col}" stroke="{INK}" stroke-width="5"/>'
            f'<rect x="{-w / 2 - 8}" y="{-h / 2 - 8}" width="{w + 16}" height="14" rx="7" fill="#D9C79A" stroke="{INK}" stroke-width="4"/><rect x="{-w / 2 - 8}" y="{h / 2 - 6}" width="{w + 16}" height="14" rx="7" fill="#D9C79A" stroke="{INK}" stroke-width="4"/>'
            f'<text x="0" y="-8" font-family="Montserrat" font-weight="800" font-size="20" text-anchor="middle" fill="{INK}">{txt}</text><path d="M{-w / 2 + 14},12 H{w / 2 - 14} M{-w / 2 + 14},26 H{w / 2 - 24}" stroke="#8A7A5A" stroke-width="4"/></g>')


def main():
    os.makedirs(OUT, exist_ok=True)
    K.main()   # the Short's cast: us_party, us_baby, gb, franklin, np, ma, sm, ad_bishop, ad_pres
    # 1776 rebel waving a "1776" banner (hand on top)
    ra = -70; rx, ry = hand("rarm", ra)
    ban = f'<path d="M{rx:.0f},{ry + 30:.0f} V{ry - 150:.0f}" stroke="#6B3A1A" stroke-width="8"/><path d="M{rx:.0f},{ry - 150:.0f} h-110 v62 h110 Z" fill="#F4EBD3" stroke="{INK}" stroke-width="5"/><text x="{rx - 55:.0f}" y="{ry - 108:.0f}" font-family="Montserrat" font-weight="800" font-size="30" text-anchor="middle" fill="#B22234">1776</text>'
    GM.caped_person("us_rebel", K.flag_usa, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=WIG + ban + handdot(rx, ry))
    # King George's Britain in 1776 (old Union flag), and the 1801 UK (new flag)
    ra = -40; rx, ry = hand("rarm", ra)
    sceptre = f'<path d="M{rx:.0f},{ry + 40:.0f} L{rx - 20:.0f},{ry - 120:.0f}" stroke="#C9A227" stroke-width="10"/><circle cx="{rx - 22:.0f}" cy="{ry - 132:.0f}" r="16" fill="#F4D03F" stroke="{INK}" stroke-width="4"/>'
    GM.caped_person("gb_king", flag_gbr_old, dict(coat="#B22234", pants="#F1EAD6", head=SKIN, rarm=ra, larm=150, face="flat"), arms_extra=WIG + K.CROWN + sceptre + handdot(rx, ry))
    GM.caped_person("uk_1801", K.flag_gbr, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN, rarm=-50, larm=150, face="smile", tie="#C8102E"), arms_extra=K.TOPHAT)
    # Nepal: Prithvi Narayan Shah with a sword; a Gurkha with a kukri; a British redcoat saluting
    ra = -60; rx, ry = hand("rarm", ra)
    sword = f'<path d="M{rx:.0f},{ry:.0f} L{rx + 6:.0f},{ry - 150:.0f}" stroke="#CFD8DC" stroke-width="12" stroke-linecap="round"/><path d="M{rx - 22:.0f},{ry - 4:.0f} h44" stroke="#C9A227" stroke-width="10"/>'
    GM.caped_person("prithvi", K.flag_npl, dict(coat="#F4F1EA", pants="#2B2B33", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=PLUMECROWN + sword + handdot(rx, ry, SKIN2))
    ra = -50; rx, ry = hand("rarm", ra)
    kukri = f'<path d="M{rx:.0f},{ry:.0f} q-10,-60 30,-110 q-6,50 -18,112 Z" fill="#CFD8DC" stroke="{INK}" stroke-width="4"/>'
    GM.caped_person("gurkha", K.flag_npl, dict(coat="#556B2F", pants="#3E4A2A", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=SLOUCH + kukri + handdot(rx, ry, SKIN2))
    GM.caped_person("redcoat", K.flag_gbr, dict(coat="#C8102E", pants="#F1EAD6", head=SKIN, rarm=-120, larm=150, face="smile", crossbelt=True), arms_extra=SHAKO)
    # Morocco: the sultan holding his letter; Washington writing back (hands on top)
    ra = -35; rx, ry = hand("rarm", ra)
    GM.caped_person("sultan", K.flag_mar, dict(coat="#F7F3E8", pants="#F7F3E8", head=SKIN2, rarm=ra, larm=150, face="smile"), arms_extra=TURBAN + CHINBEARD + scroll(rx - 40, ry - 60, "1777", -6) + handdot(rx, ry, SKIN2))
    GM.caped_person("washington", K.flag_usa, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=WIG + scroll(rx - 40, ry - 60, "1789", -6) + handdot(rx, ry))
    # Ethiopia: Menelik II; a panicking Italian general
    ra = -55; rx, ry = hand("rarm", ra)
    GM.caped_person("menelik", flag_eth, dict(coat="#2B2B33", pants="#2B2B33", head=SKIN3, rarm=ra, larm=150, face="smile"), arms_extra=ETHCROWN + CHINBEARD + sword + handdot(rx, ry, SKIN3))
    GM.caped_person("it_general", flag_ita, dict(coat="#3E5A7A", pants="#2B2B33", head=SKIN, rarm=-130, larm=-50, face="panic", sweat=True), arms_extra=PLUMEHAT)
    ra = -35; rx, ry = hand("rarm", ra)
    GM.caped_person("it_treaty", flag_ita, dict(coat="#3E5A7A", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=PLUMEHAT + scroll(rx - 40, ry - 60, "1889", -6) + handdot(rx, ry))
    # Andorra 1278: the count (royal France) and the bishop (Spain side), each holding half the deal
    ra = -40; rx, ry = hand("rarm", ra)
    GM.caped_person("count1278", flag_fra_old, dict(coat="#7A1F1F", pants="#2B2B33", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=COUNTHAT + scroll(rx - 40, ry - 60, "1278", -6) + handdot(rx, ry))
    ra2 = -70; bx, by = hand("rarm", ra2)
    croz = f'<path d="M{bx:.0f},{by + 60:.0f} V{by - 80:.0f}" stroke="#C9A227" stroke-width="9"/><path d="M{bx:.0f},{by - 80:.0f} q0,-34 -28,-30 q-18,4 -10,20" stroke="#C9A227" stroke-width="9" fill="none"/>'
    GM.caped_person("bishop1278", flag_esp, dict(coat="#7A1F5C", pants="#2B2B33", head=SKIN, rarm=ra2, larm=150, face="smile"), arms_extra=K.MITRE + croz + handdot(bx, by))
    # Napoleon offering land (map scroll, hand on top); France's revolution cap kept simple with the tricolour
    ra = -30; rx, ry = hand("rarm", ra)
    GM.caped_person("napoleon", flag_fra, dict(coat="#22306E", pants="#F1EAD6", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=BICORNE + scroll(rx - 40, ry - 56, "+LAND?", -6) + handdot(rx, ry))
    # San Marino: Marinus the stonemason (hammer, hand on top), a Captain Regent, Garibaldi (Italy), Lincoln (USA)
    ra = -60; rx, ry = hand("rarm", ra)
    ham = f'<path d="M{rx:.0f},{ry + 20:.0f} L{rx - 10:.0f},{ry - 90:.0f}" stroke="#6B3A1A" stroke-width="10"/><rect x="{rx - 44:.0f}" y="{ry - 118:.0f}" width="64" height="34" rx="6" fill="#7E868E" stroke="{INK}" stroke-width="5"/>'
    GM.caped_person("marinus", K.flag_smr, dict(coat="#A08060", pants="#5A4A38", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=K.BEARD.replace("#F4F4F4", "#6B4A2A") + ham + handdot(rx, ry))
    GM.caped_person("regent", K.flag_smr, dict(coat="#141416", pants="#141416", head=SKIN, rarm=-50, larm=150, face="smile"), arms_extra=CAPREG)
    GM.caped_person("garibaldi", flag_ita, dict(coat="#D62828", pants="#5A4A38", head=SKIN, rarm=-50, larm=150, face="smile"), arms_extra=REDBEARD + K.HAIR.replace("#2A2A2E", "#B5651D"))
    ra = -35; rx, ry = hand("rarm", ra)
    GM.caped_person("lincoln", K.flag_usa, dict(coat="#1E1E22", pants="#1E1E22", head=SKIN, rarm=ra, larm=150, face="smile"), arms_extra=LINCOLNHAT + CHINBEARD + scroll(rx - 40, ry - 56, "1861", -6) + handdot(rx, ry))
    # Japan's temple builder (a company, not a country: plain clothes) with a mallet
    ra = -60; rx, ry = hand("rarm", ra)
    plain("builder", dict(coat="#3A5A8A", pants="#2B2B33", rarm=ra, larm=150, face="smile"), HACHI + ham.replace("#7E868E", "#A0703A") + handdot(rx, ry))
    print(sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
