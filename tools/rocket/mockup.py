"""Claude's cutaway mock-up for John (29 Dec): the whole ship and booster, inside parts drawn as real hardware, flat (not 3D)
but shaded like the Version 3 cutaway he liked. Same coordinates as mockups/lightkeeper/rocket-big.js, so it can replace the
stand-ins there once John and ChatGPT settle it. Run: python3 tools/rocket/mockup.py  ->  design-collaboration/briefs/2026-12-29-cutaway-mockup-claude/"""
import os
OUT = os.path.join(os.path.dirname(__file__), '../../design-collaboration/briefs/2026-12-29-cutaway-mockup-claude/')
os.makedirs(OUT, exist_ok=True)
o = []
def add(s): o.append(s)
def P(d, c='', st=''): return f'<path d="{d}"' + (f' class="{c}"' if c else '') + (f' style="{st}"' if st else '') + '/>'
def R(x, y, w, h, r=0, c='', st=''): return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r:g}"' + (f' class="{c}"' if c else '') + (f' style="{st}"' if st else '') + '/>'
def C(x, y, r, c='', st=''): return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}"' + (f' class="{c}"' if c else '') + (f' style="{st}"' if st else '') + '/>'

def lin(id, stops, x2=1, y2=0):
    return f'<linearGradient id="{id}" x1="0" y1="0" x2="{x2}" y2="{y2}">' + ''.join(f'<stop offset="{a}" stop-color="{b}"/>' for a, b in stops) + '</linearGradient>'
DEFS = ''.join([
    lin('steel', [(0, '#59636d'), (.18, '#9aa5b0'), (.36, '#d4dce3'), (.55, '#aab5bf'), (.85, '#6e7883'), (1, '#4b545d')]),
    lin('steelD', [(0, '#3c444c'), (.36, '#7d8893'), (1, '#353c43')]),
    lin('back', [(0, '#0e141b'), (.38, '#2b3846'), (.62, '#243040'), (1, '#0c1117')]),
    lin('tile', [(0, '#111417'), (.5, '#272b30'), (1, '#16191c')]),
    lin('ch4', [(0, '#4f6f86'), (.38, '#a9c6da'), (.62, '#8fb0c6'), (1, '#46647a')]),
    lin('lox', [(0, '#123a63'), (.38, '#2f6fa6'), (.62, '#28628f'), (1, '#0f3355')]),
    lin('bell', [(0, '#2a2725'), (.3, '#6d655d'), (.45, '#9b9187'), (.7, '#4d4741'), (1, '#211f1d')]),
    lin('bellB', [(0, '#1a1918'), (.4, '#3d3935'), (1, '#161514')]),
    lin('white', [(0, '#8d969e'), (.35, '#eef2f5'), (.7, '#c3cad1'), (1, '#7b848c')]),
    lin('box', [(0, '#3a434c'), (.4, '#59646f'), (1, '#323a42')]),
    lin('cush', [(0, '#2c3a4c'), (.5, '#43566d'), (1, '#27333f')]),
    lin('panel', [(0, '#142b4d'), (.5, '#1f4479'), (1, '#122744')], 1, 1),
    lin('glass', [(0, '#0b1a2b'), (.5, '#1c3854'), (1, '#0a1624')], 1, 1),
])
CSS = """
.ol{fill:none;stroke:#10161c;stroke-width:1.2;stroke-linejoin:round}
.seam{fill:none;stroke:#000;stroke-opacity:.22;stroke-width:1}
.hi{fill:none;stroke:#fff;stroke-opacity:.35;stroke-width:1}
.rib{fill:none;stroke:#6b7c8e;stroke-opacity:.35;stroke-width:1.2}
.cut{fill:#c3ccd5;stroke:#10161c;stroke-width:.8}
.lab{font:600 15px system-ui,-apple-system,Segoe UI,sans-serif;fill:#e6edf3}
.lab2{font:400 13px system-ui,-apple-system,Segoe UI,sans-serif;fill:#9fb0bf}
.ld{fill:none;stroke:#8fa3b5;stroke-width:1}
.dot{fill:#e6edf3}
"""
def bell_path(cx, y0, y1, w0, w1, k=.55):
    """a rocket nozzle side on: it widens quickly just below the throat, then runs nearly straight to the exit"""
    a, b = w0 / 2, w1 / 2; L = y1 - y0
    return (f'M{cx-a:g} {y0:g}C{cx-a-(b-a)*.55:g} {y0+L*.12:g} {cx-b+(b-a)*.12:g} {y0+L*.45:g} {cx-b:g} {y1:g}'
            f'H{cx+b:g}C{cx+b-(b-a)*.12:g} {y0+L*.45:g} {cx+a+(b-a)*.55:g} {y0+L*.12:g} {cx+a:g} {y0:g}Z')
def engine(cx, top, exit_y, exit_w, kind='sl', back=False):
    """powerhead (pumps) hung from the structure at top, gimbal, throat, bell to exit_y"""
    s = []
    g = 'bellB' if back else 'bell'; sg = 'steelD' if back else 'steel'
    ph = 16 if kind == 'sl' else 18; pw = exit_w * (.62 if kind == 'sl' else .42)
    pw = max(pw, 14)
    s.append(R(cx - 3, top, 6, 5, 1, st=f'fill:url(#{sg})'))
    s.append(R(cx - pw / 2, top + 4, pw, ph, 3, 'ol', f'fill:url(#{sg})'))
    s.append(R(cx - pw / 2 - 3, top + 7, 5, ph - 5, 2, 'ol', f'fill:url(#{sg})'))
    s.append(R(cx + pw / 2 - 2, top + 7, 5, ph - 5, 2, 'ol', f'fill:url(#{sg})'))
    t0 = top + 4 + ph; tw = exit_w * (.34 if kind == 'sl' else .2); tw = max(tw, 6)
    s.append(R(cx - tw / 2 - 1, t0, tw + 2, 5, 1, 'ol', f'fill:url(#{sg})'))
    b0 = t0 + 5
    if kind == 'vac':
        mid = b0 + (exit_y - b0) * .42
        s.append(P(bell_path(cx, b0, exit_y, tw, exit_w, .5), 'ol', f'fill:url(#{g})'))
        # the bell's cooled upper part ends at a band; the plain skirt below it
        hw = (tw + (exit_w - tw) * .38) / 2
        s.append(P(f'M{cx-hw:g} {mid:g}H{cx+hw:g}', st='stroke:#15130f;stroke-width:2.5;opacity:.7'))
    else:
        s.append(P(bell_path(cx, b0, exit_y, tw, exit_w, .6), 'ol', f'fill:url(#{g})'))
    s.append(P(f'M{cx-exit_w/2+1:g} {exit_y-1.5:g}H{cx+exit_w/2-1:g}', st='stroke:#000;stroke-width:2;opacity:.5'))
    return ''.join(s)
CLIPS = []
def add_clip(id, shape): CLIPS.append(f'<clipPath id="{id}">{shape}</clipPath>')

# ---------------- the ship (same coordinates as rocket-big.js ART.ship) ----------------
SHIP_HULL = 'M212 4C236 12 262 70 282 145C300 215 318 300 323 402V1712H101V402C106 300 124 215 142 145C162 70 188 12 212 4Z'
def ship():
    s = []
    flapF = 'M276 122L381 200L383 259L309 266Z'; flapA = 'M323 1312L410 1452L413 1460V1700L323 1706Z'
    for f in (flapF, flapA):
        s.append(P(f, 'ol', 'fill:url(#steel)'))
        s.append(f'<g transform="translate(424 0) scale(-1 1)">{P(f, "ol", "fill:url(#steel)")}</g>')
    s.append(P(SHIP_HULL, 'ol', 'fill:url(#steel)'))
    # heat-shield tiles down the windward (left) side
    add_clip('shipL', P(SHIP_HULL))
    s.append('<g clip-path="url(#shipL)">')
    s.append(''.join(P(f'M100 {y}H330', 'seam') for y in (402, 672, 1037, 1586)))
    s.append('</g>')
    # the nose is closed: observation window with its three shutters, two antenna panels, star tracker at the tip
    s.append(R(174, 134, 76, 255, 10, 'ol', 'fill:#2b3138'))
    for y, h in ((137, 64), (207, 118), (330, 56)):
        s.append(R(177, y, 70, h, 6, 'ol', 'fill:url(#steel)'))
        s.append(P(f'M182 {y+h/2:g}H242', 'seam'))
    for x in (137, 262):
        s.append(R(x, 231, 25, 68, 4, 'ol', 'fill:url(#steelD)'))
        s.append(R(x + 4, 235, 17, 60, 3, st='fill:#1c2229;stroke:#10161c;stroke-width:.8'))
    s.append(C(213, 71, 15, 'ol', 'fill:url(#steelD)'))
    s.append(C(213, 71, 9, 'ol', 'fill:url(#glass)'))
    s.append(C(210, 68, 3, st='fill:#fff;opacity:.35'))
    # the cut: the hull opened from the deck down to the engine bay
    CAV = 'M112 392H312V1712H112Z'
    s.append(P(CAV, st='fill:url(#back)'))
    add_clip('shipC', P(CAV))
    s.append('<g clip-path="url(#shipC)">')
    s.append(''.join(P(f'M112 {y}Q212 {y+9} 312 {y}', 'rib') for y in range(420, 1704, 40)))
    s.append(''.join(P(f'M{x} 392V1704', 'rib', 'stroke-opacity:.18') for x in (150, 182, 242, 274)))
    s.append('</g>')
    s.append(P('M101 392H112V1712H101Z', 'cut') + P('M312 392H323V1712H312Z', 'cut'))
    # three levels: telescope under the window, the crew quarters (the largest room), equipment below
    for y in (462, 598, 672):
        s.append(R(112, y - 3, 200, 6, 1, 'ol', 'fill:url(#steelD)'))
    s.append(R(187, 598, 4, 74, 0, 'ol', 'fill:url(#steelD)') + R(247, 598, 4, 74, 0, 'ol', 'fill:url(#steelD)'))
    # radiation shielding: thick layered panels lining both walls (part 12)
    for x in (113, 298):
        s.append(R(x, 395, 13, 275, 2, 'ol', 'fill:#5b5146'))
        s.append(''.join(P(f'M{x+1} {y}H{x+12}', 'seam') for y in range(405, 670, 11)))
        s.append(P(f'M{x+4.5} 396V669M{x+8.5} 396V669', 'seam'))
    s.append(telescope() + seats() + computer() + life() + power())
    s.append(tanks_ship())
    s.append(engines_ship())
    return ''.join(s)

def telescope():
    s = ['<g transform="translate(0 -21)">']
    # mount on the deck; the tube tilted up so it looks out through the nose window; camera at its lower end
    s.append(P('M196 482L204 462H226L234 482Z', 'ol', 'fill:url(#steelD)'))
    s.append(R(209, 452, 12, 12, 2, 'ol', 'fill:url(#steel)'))
    s.append('<g transform="translate(4 -2) rotate(-17 215 450)">')
    s.append(R(158, 434, 112, 30, 4, 'ol', 'fill:url(#white)'))
    s.append(R(266, 430, 12, 38, 2, 'ol', 'fill:url(#white)'))
    s.append(P('M278 434Q282 449 278 464', 'ol', 'fill:#06090c'))
    s.append(''.join(P(f'M{x} 435V463', 'seam') for x in (190, 222, 248)))
    s.append(R(138, 438, 20, 22, 3, 'ol', 'fill:url(#box)'))
    s.append(R(142, 443, 8, 5, 1, st='fill:#0b0f13'))
    s.append('</g></g>')
    return ''.join(s)
def seat(x):
    # a launch couch side on: legs to the deck, the seat pan, a reclined back, headrest
    return ''.join([
        P(f'M{x-6} 574L{x-2} 552M{x+14} 574L{x+10} 552', 'ol', 'stroke:#7d8893;stroke-width:3'),
        P(f'M{x-12} 548Q{x-12} 540 {x-4} 540H{x+18}Q{x+22} 540 {x+22} 546L{x+20} 552H{x-10}Z', 'ol', 'fill:url(#cush)'),
        P(f'M{x-12} 546L{x-4} 500Q{x-2} 494 {x+3} 496L{x+6} 498L{x-2} 544Z', 'ol', 'fill:url(#cush)'),
        R(x - 4, 487, 11, 9, 3, 'ol', 'fill:url(#cush)'),
        P(f'M{x-14} 549L{x-24} 568', 'ol', 'stroke:#7d8893;stroke-width:3'),
        R(x - 28, 566, 9, 4, 1, 'ol', 'fill:#7d8893'),
    ])
def seats():
    s = []
    # crew quarters: lockers along the back wall, a light strip, a handrail, two launch couches
    s.append(R(130, 466, 164, 4, 1, st='fill:#cfd8e0;opacity:.55'))
    for x in range(130, 294, 41):
        s.append(R(x, 474, 39, 26, 2, 'ol', 'fill:url(#box)'))
        s.append(R(x + 16, 485, 7, 3, 1, st='fill:#9aa5b0'))
    s.append(P('M130 510H294', 'ol', 'stroke:#9aa5b0;stroke-width:2.5'))
    for X in (172, 252):
        k = 1.3
        s.append(f'<g transform="translate({X - k*200:g} {595 - k*574:g}) scale({k})">{seat(200)}</g>')
    return ''.join(s)
def computer():
    s = [R(128, 603, 56, 66, 3, 'ol', 'fill:#252c33')]
    for y in range(606, 664, 15):
        s.append(R(131, y, 50, 12, 1.5, 'ol', 'fill:url(#box)'))
        s.append(''.join(P(f'M{x} {y+3}V{y+9}', 'seam') for x in range(135, 160, 4)))
        s.append(C(174, y + 6, 1.6, st='fill:#9fb3c4'))
    return ''.join(s)
def life():
    s = []
    # two oxygen bottles and the carbon dioxide scrubber, joined by a feed line
    for x in (254, 268):
        s.append(R(x, 614, 12, 55, 6, 'ol', 'fill:url(#white)'))
        s.append(R(x + 3, 609, 6, 6, 1, 'ol', 'fill:url(#steelD)'))
    s.append(R(282, 609, 14, 60, 2, 'ol', 'fill:url(#box)'))
    s.append(''.join(P(f'M284.5 {y}H293.5', 'seam') for y in range(615, 664, 5)))
    s.append(P('M260 609V605H289V609', 'ol', 'stroke:#9aa5b0;stroke-width:2;fill:none'))
    return ''.join(s)
def power():
    s = []
    # power distribution cabinet (switches) and two battery packs
    s.append(R(194, 606, 15, 63, 2, 'ol', 'fill:url(#box)'))
    s.append(''.join(R(197, y, 9, 6, 1, st='fill:#2a3138;stroke:#10161c;stroke-width:.6') for y in range(611, 664, 9)))
    for y in (606, 638):
        s.append(R(212, y, 32, 30, 3, 'ol', 'fill:url(#box)'))
        s.append(R(215, y + 4, 10, 4, 1, st='fill:#c8a85a'))
        s.append(''.join(P(f'M{x} {y+13}V{y+25}', 'seam') for x in range(216, 242, 4)))
    return ''.join(s)

def tanks_ship():
    """the ship's tanks ARE its hull: top dome, one shared dome curving down, bottom dome. Methane above, oxygen below,
    one pipe down the middle and a thinner one slanting to each side (corrected plan, 29 Dec)"""
    s = []
    TANK = 'M112 735Q112 678 212 678Q312 678 312 735V1527Q312 1582 212 1582Q112 1582 112 1527Z'
    ch4 = 'M112 735Q112 678 212 678Q312 678 312 735V1037Q212 1145 112 1037Z'
    lox = 'M112 1037Q212 1145 312 1037V1527Q312 1582 212 1582Q112 1582 112 1527Z'
    add_clip('stCH4', P(ch4)); add_clip('stLOX', P(lox))
    s.append(f'<g clip-path="url(#stCH4)">{R(112, 670, 200, 480, 0, st="fill:url(#ch4)")}</g>')
    s.append(f'<g clip-path="url(#stLOX)">{R(112, 1030, 200, 560, 0, st="fill:url(#lox)")}</g>')
    s.append('<g clip-path="url(#shipC)">')
    s.append(''.join(P(f'M112 {y}Q212 {y+9} 312 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(760, 1560, 40)))
    s.append(P('M108 735Q108 674 212 674Q316 674 316 735', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M108 1033Q212 1153 316 1033', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M108 1527Q108 1586 212 1586Q316 1586 316 1527', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append('</g>')
    # methane pipes: one down the middle, one slanting to each side's outer engines
    s.append(R(200.5, 1088, 23, 498, 4, 'ol', 'fill:url(#steel)'))
    s.append(P('M196 1098H208L145.5 1556H133.5Z', 'ol', 'fill:url(#steel)'))
    s.append(P('M228 1098H216L278.5 1556H290.5Z', 'ol', 'fill:url(#steel)'))
    return ''.join(s)
def domeY(x): u = (x - 212) / 100; return 1527 + (1 - u * u) * 55 - 2
def engines_ship():
    """all nine hang from the oxygen tank's bottom dome: the 3 sea-level engines on a ring at its lowest point and the 6 vacuum
    engines round them; side on, 4 vacuum (2 behind) and the 3 sea-level show, all ending at the same level"""
    s = []
    for x in (168, 256): s.append(engine(x, domeY(x), 1702, 46, 'vac', back=True))
    s.append(P('M182 1578L190 1594H234L242 1578Z', 'ol', 'fill:url(#steelD)'))
    for x in (190, 234): s.append(engine(x, 1592, 1702, 28, 'sl', back=True))
    s.append(engine(212, 1592, 1702, 30, 'sl'))
    for x in (140, 284): s.append(engine(x, domeY(x), 1702, 50, 'vac'))
    return ''.join(s)

# ---------------- the booster (same coordinates as rocket-big.js ART.booster) ----------------
B_HULL = 'M134.5 72H355.5V1335L378.5 1420V1880L356 1904H134L111.5 1880V1420L134.5 1335Z'
def booster():
    s = []
    # hot-staging ring on top: an open steel ring with vents (part 4)
    s.append(R(134.5, 3, 221, 69, 2, 'ol', 'fill:#1a2027'))
    s.append(R(134.5, 3, 221, 9, 1, 'ol', 'fill:url(#steel)') + R(134.5, 62, 221, 10, 1, 'ol', 'fill:url(#steel)'))
    for i, x in enumerate(range(138, 352, 18)):
        s.append(P(f'M{x} 12L{x+10} 62H{x+16}L{x+6} 12Z', 'ol', 'fill:url(#steel)'))
    s.append(P(B_HULL, 'ol', 'fill:url(#steel)'))
    add_clip('bH', P(B_HULL))
    s.append(f'<g clip-path="url(#bH)">' + ''.join(P(f'M100 {y}H400', 'seam') for y in range(110, 1900, 38)) + '</g>')
    # grid fins: lattice panels standing out from the hull, one each side (part 3)
    for x0, x1 in ((5, 141), (346, 486)):
        s.append(R(x0, 146, x1 - x0, 34, 2, 'ol', 'fill:#2d343b'))
        s.append(f'<g clip-path="url(#gf{x0})">' + ''.join(P(f'M{x} 146L{x+34} 180M{x+34} 146L{x} 180', st='stroke:url(#steel);stroke-width:2.6') for x in range(x0 - 34, x1 + 34, 10)) + '</g>')
        add_clip(f'gf{x0}', R(x0 + 3, 149, x1 - x0 - 6, 28))
        s.append(R(x0, 146, x1 - x0, 34, 2, 'ol', 'fill:none;stroke:url(#steelD);stroke-width:3'))
        s.append(R(141 if x0 < 100 else 340, 152, 6, 22, 1, 'ol', 'fill:url(#steelD)'))
    CAV = 'M146 76H344V1902H146Z'
    s.append(P(CAV, st='fill:url(#back)'))
    add_clip('bC', P(CAV))
    s.append('<g clip-path="url(#bC)">' + ''.join(P(f'M146 {y}Q245 {y+9} 344 {y}', 'rib') for y in range(100, 1900, 40)) + '</g>')
    s.append(P('M134.5 76H146V1902H134.5Z', 'cut') + P('M344 76H355.5V1902H344Z', 'cut'))
    # tanks: methane above (a third of the length), oxygen below, shared dome curving down; methane runs down a big pipe
    TOP = 'M150 136Q150 84 245 84Q340 84 340 136'
    ch4 = 'M146 136Q146 84 245 84Q344 84 344 136V679Q245 785 146 679Z'
    lox = 'M146 679Q245 785 344 679V1748Q344 1802 245 1802Q146 1802 146 1748Z'
    add_clip('bCH4', P(ch4)); add_clip('bLOX', P(lox))
    s.append(f'<g clip-path="url(#bCH4)">{R(146, 80, 200, 720, 0, st="fill:url(#ch4)")}</g>')
    s.append(f'<g clip-path="url(#bLOX)">{R(146, 672, 200, 1140, 0, st="fill:url(#lox)")}</g>')
    s.append('<g clip-path="url(#bC)">')
    s.append(''.join(P(f'M146 {y}Q245 {y+9} 344 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(160, 1780, 40)))
    s.append(P('M142 136Q142 80 245 80Q348 80 348 136', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M142 675Q245 791 348 675', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M142 1748Q142 1806 245 1806Q348 1806 348 1748', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append('</g>')
    s.append(R(210, 728, 70, 1102, 4, 'ol', 'fill:url(#steel)'))
    s.append(''.join(P(f'M210 {y}H280', 'seam') for y in range(800, 1800, 80)))
    # landing tank: a small oxygen tank low in the main one, beside the pipe
    s.append(R(307.5, 1725, 4, 107, 1, 'ol', 'fill:url(#steelD)'))
    s.append(R(291, 1477, 37, 252, 18, 'ol', 'fill:url(#white)'))
    # engine section: struts from the bottom dome to the thrust plate, every engine bolted to the plate
    s.append(P('M168 1782L174 1832M200 1797L204 1832M290 1797L286 1832M322 1782L316 1832', 'ol', 'stroke:url(#steelD);stroke-width:5'))
    s.append(R(150, 1830, 190, 26, 5, 'ol', 'fill:url(#steel)'))
    for x in range(175, 316, 28):
        s.append(engine(x, 1854, 1924, 26, 'sl', back=True))
    for x in range(161, 330, 28):
        s.append(engine(x, 1854, 1932, 27, 'sl'))
    return ''.join(s)

def labels(items, side, x_edge, ox):
    s = []
    for (name, y_txt, px, py) in items:
        if side == 'L':
            s.append(P(f'M{x_edge} {y_txt}H{px-20 if px > x_edge + 20 else px}L{px} {py}', 'ld') + C(px, py, 2.5, 'dot'))
            s.append(f'<text class="lab" x="{x_edge-8}" y="{y_txt+5}" text-anchor="end">{name}</text>')
        else:
            s.append(P(f'M{x_edge} {y_txt}H{px+20 if px < x_edge - 20 else px}L{px} {py}', 'ld') + C(px, py, 2.5, 'dot'))
            s.append(f'<text class="lab" x="{x_edge+8}" y="{y_txt+5}">{name}</text>')
    return ''.join(s)

def bracket(y0, y1, x, name, side):
    m = (y0 + y1) / 2; t = 12 if side == 'L' else -12
    return (P(f'M{x+t} {y0}H{x}V{y1}H{x+t}', 'ld') + f'<text class="lab" x="{x-8 if side == "L" else x+8}" y="{m+5}"'
            + (' text-anchor="end"' if side == 'L' else '') + f'>{name}</text>')
def intext(x, y, name, line2=''):
    col = '#0b1622' if not line2 else '#e6edf3'
    t = f'<text class="lab2" x="{x}" y="{y}" text-anchor="middle" style="fill:{col};font-weight:600">{name}'
    if line2: t += f'<tspan x="{x}" dy="16">{line2}</tspan>'
    return t + '</text>'
W, H = 1480, 2060
SX, BX = 300, 760   # where each stage's own coordinates start on the page
sh, bo = ship(), booster()
L = labels([('Star tracker', 71, 198, 71), ('Window blast shutters', 180, 177, 180), ('Comms panels', 265, 137, 265),
            ('Telescope and camera', 420, 196, 425), ('Crew quarters', 530, 150, 540), ('Flight computer', 612, 130, 612), ('Radiation shielding', 664, 116, 664), ('Ship engines', 1660, 115, 1660)], 'L', 0, SX)
Ls = labels([('Power system', 603, 228, 606), ('Life support', 640, 289, 640)], 'R', 400, SX) + bracket(678, 1586, -2, 'Ship tanks', 'L') + intext(212, 880, 'Liquid methane') + intext(143, 1262, 'Liquid', 'oxygen')
Rb = labels([('Hot-staging ring', 37, 355, 37), ('Grid fins', 163, 486, 163), ('Landing tank', 1560, 328, 1560),
             ('Booster engines', 1910, 340, 1910)], 'R', 540, BX) + bracket(84, 1806, 392, 'Booster tanks', 'R') + intext(245, 420, 'Liquid methane') + intext(178, 1150, 'Liquid', 'oxygen')
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><style>{CSS}</style>'
       f'<defs>{DEFS}{"".join(CLIPS)}</defs><rect width="{W}" height="{H}" fill="#070b11"/>'
       f'<g transform="translate({SX} 300)">{sh}{L}{Ls}</g><g transform="translate({BX} 40)">{bo}{Rb}</g></svg>')
open(OUT + 'cutaway-mockup.svg', 'w').write(svg)
open(OUT + 'index.html', 'w').write('<!doctype html><meta charset="utf-8"><title>Cutaway mock-up</title><style>body{margin:0;background:#070b11}svg{display:block;margin:0 auto;max-width:100%;height:auto}</style>' + svg)
print('wrote', OUT)
