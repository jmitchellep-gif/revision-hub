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
    """a rocket nozzle side on: narrow throat at y0 flaring to w1 at y1 along a curve, not a straight cone"""
    a, b = w0 / 2, w1 / 2; m = y0 + (y1 - y0) * k
    return (f'M{cx-a:g} {y0:g}Q{cx-a-(b-a)*.15:g} {m:g} {cx-b:g} {y1:g}H{cx+b:g}Q{cx+a+(b-a)*.15:g} {m:g} {cx+a:g} {y0:g}Z')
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
        s.append(f'<g transform="translate(424 0) scale(-1 1)">{P(f, "ol", "fill:url(#tile)")}</g>')
    s.append(P(SHIP_HULL, 'ol', 'fill:url(#steel)'))
    # heat-shield tiles down the windward (left) side
    add_clip('shipL', P(SHIP_HULL))
    s.append(f'<g clip-path="url(#shipL)">{P("M0 0H170C150 60 130 140 118 230C110 300 108 360 108 402V1720H0Z", st="fill:url(#tile)")}')
    s.append(''.join(P(f'M100 {y}H108', 'seam') for y in range(420, 1712, 14)))
    s.append(''.join(P(f'M100 {y}H330', 'seam') for y in (402, 672, 1037, 1586)))
    s.append('</g>')
    # the nose is closed: observation window with its three shutters, two antenna panels, star tracker at the tip
    s.append(R(174, 134, 76, 255, 10, 'ol', 'fill:#2b3138'))
    for y, h in ((137, 64), (207, 118), (330, 56)):
        s.append(R(177, y, 70, h, 6, 'ol', 'fill:url(#steel)'))
        s.append(P(f'M182 {y+h/2:g}H242', 'seam'))
    for x in (137, 262):
        s.append(R(x, 231, 25, 68, 3, 'ol', 'fill:#d9dee2'))
        s.append(''.join(P(f'M{x+3} {y}H{x+22}', 'seam') for y in range(240, 296, 9)))
    s.append(C(213, 71, 15, 'ol', 'fill:url(#steelD)'))
    s.append(C(213, 71, 9, 'ol', 'fill:url(#glass)'))
    s.append(C(210, 68, 3, st='fill:#fff;opacity:.35'))
    # the cut: the hull opened from the deck down to the engine bay
    CAV = 'M112 392H312V1704H112Z'
    s.append(P(CAV, st='fill:url(#back)'))
    add_clip('shipC', P(CAV))
    s.append('<g clip-path="url(#shipC)">')
    s.append(''.join(P(f'M112 {y}Q212 {y+9} 312 {y}', 'rib') for y in range(420, 1704, 40)))
    s.append(''.join(P(f'M{x} 392V1704', 'rib', 'stroke-opacity:.18') for x in (150, 182, 242, 274)))
    s.append('</g>')
    s.append(P('M101 392H112V1712H101Z', 'cut') + P('M312 392H323V1712H312Z', 'cut'))
    # crew quarters: decks at 485, 577 and 672
    for y in (485, 577, 672):
        s.append(R(112, y - 3, 200, 6, 1, 'ol', 'fill:url(#steelD)'))
    s.append(R(209.5, 485, 5, 92, 0, 'ol', 'fill:url(#steelD)') + R(209.5, 577, 5, 95, 0, 'ol', 'fill:url(#steelD)'))
    # radiation shielding: thick layered panels lining both walls (part 12)
    for x in (113, 298):
        s.append(R(x, 395, 13, 275, 2, 'ol', 'fill:#5b5146'))
        s.append(''.join(P(f'M{x+1} {y}H{x+12}', 'seam') for y in range(405, 670, 11)))
        s.append(P(f'M{x+4.5} 396V669M{x+8.5} 396V669', 'seam'))
    s.append(telescope() + computer() + seats() + life() + power())
    s.append(tanks_ship())
    s.append(engines_ship())
    return ''.join(s)

def telescope():
    s = []
    # mount on the deck, the tube lying along the deck under the window, camera at its end
    s.append(P('M190 482L200 452H228L238 482Z', 'ol', 'fill:url(#steelD)'))
    s.append(R(205, 444, 18, 10, 2, 'ol', 'fill:url(#steel)'))
    s.append(R(140, 414, 128, 34, 4, 'ol', 'fill:url(#white)'))
    s.append(R(132, 410, 12, 42, 2, 'ol', 'fill:url(#white)'))
    s.append(P('M132 414Q128 431 132 448', 'ol', 'fill:#06090c'))
    s.append(''.join(P(f'M{x} 415V447', 'seam') for x in (170, 200, 236)))
    s.append(R(268, 418, 22, 26, 3, 'ol', 'fill:url(#box)'))
    s.append(R(272, 423, 9, 6, 1, st='fill:#0b0f13'))
    s.append(P('M290 431C294 431 296 440 296 452V482', 'ol', 'stroke:#1a2027;stroke-width:2.5;fill:none'))
    return ''.join(s)
def computer():
    s = [R(128, 490, 78, 82, 3, 'ol', 'fill:#252c33')]
    for i, y in enumerate(range(494, 568, 15)):
        s.append(R(131, y, 72, 12, 1.5, 'ol', 'fill:url(#box)'))
        s.append(''.join(P(f'M{x} {y+3}V{y+9}', 'seam') for x in range(136, 166, 4)))
        s.append(C(195, y + 6, 1.6, st='fill:#9fb3c4'))
    s.append(P('M206 500C209 500 209 510 209 520', 'ol', 'stroke:#1a2027;stroke-width:2;fill:none'))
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
def seats(): return seat(232) + seat(272)
def life():
    s = []
    for x in (134, 152, 170):
        s.append(R(x, 594, 14, 70, 7, 'ol', 'fill:url(#white)'))
        s.append(R(x + 4, 588, 6, 7, 1, 'ol', 'fill:url(#steelD)'))
    s.append(R(188, 600, 18, 64, 2, 'ol', 'fill:url(#box)'))
    s.append(''.join(P(f'M191 {y}H203', 'seam') for y in range(606, 660, 5)))
    s.append(P('M141 588V584H197V600', 'ol', 'stroke:#9aa5b0;stroke-width:2;fill:none'))
    return ''.join(s)
def power():
    s = []
    # folded solar array leaning on the wall, and two battery packs on the deck
    s.append(R(218, 584, 30, 84, 2, 'ol', 'fill:url(#panel)'))
    s.append(''.join(P(f'M218 {y}H248', 'seam', 'stroke:#9fb7d6;stroke-opacity:.35') for y in range(596, 668, 12)))
    s.append(P('M233 584V668', 'seam', 'stroke:#9fb7d6;stroke-opacity:.35'))
    for y in (604, 636):
        s.append(R(254, y, 40, 28, 3, 'ol', 'fill:url(#box)'))
        s.append(R(258, y + 4, 14, 5, 1, st='fill:#c8a85a'))
        s.append(''.join(P(f'M{x} {y+13}V{y+24}', 'seam') for x in range(260, 292, 5)))
    return ''.join(s)

def tanks_ship():
    """the ship's tanks ARE its hull: top dome, one shared dome curving down, bottom dome. Methane above, oxygen below,
    one pipe down the middle and a thinner one slanting to each side (corrected plan, 29 Dec)"""
    s = []
    TANK = 'M112 735Q112 678 212 678Q312 678 312 735V1527Q312 1582 212 1582Q112 1582 112 1527Z'
    ch4 = 'M112 735Q112 690 212 690L212 690Q312 690 312 735V1037Q212 1145 112 1037Z'
    lox = 'M112 1037Q212 1145 312 1037V1527Q312 1582 212 1582Q112 1582 112 1527Z'
    add_clip('stCH4', P(ch4)); add_clip('stLOX', P(lox))
    s.append(f'<g clip-path="url(#stCH4)">{R(112, 712, 200, 440, 0, st="fill:url(#ch4)")}{P("M112 712H312", st="stroke:#e6f2fb;stroke-width:2.5;opacity:.85")}</g>')
    s.append(f'<g clip-path="url(#stLOX)">{R(112, 1072, 200, 520, 0, st="fill:url(#lox)")}{P("M112 1072H312", st="stroke:#cfe3f5;stroke-width:2.5;opacity:.85")}</g>')
    s.append(''.join(P(f'M112 {y}Q212 {y+9} 312 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(760, 1560, 40)))
    s.append(P('M112 735Q112 678 212 678Q312 678 312 735', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M112 1037Q212 1145 312 1037', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M112 1527Q312 1527 312 1527', st='fill:none'))
    s.append(P('M112 1527Q112 1582 212 1582Q312 1582 312 1527', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P(TANK, 'ol', 'fill:none'))
    # methane pipes: one down the middle, one slanting to each side's outer engines
    s.append(R(200.5, 1088, 23, 498, 4, 'ol', 'fill:url(#steel)'))
    s.append(P('M196 1098H208L162 1560H150Z', 'ol', 'fill:url(#steel)'))
    s.append(P('M228 1098H216L262 1560H274Z', 'ol', 'fill:url(#steel)'))
    return ''.join(s)
def domeY(x): u = (x - 212) / 100; return 1527 + (1 - u * u) * 55 - 2
def engines_ship():
    """all nine hang from the oxygen tank's bottom dome: the 3 sea-level engines on a ring at its lowest point and the 6 vacuum
    engines round them; side on, 4 vacuum (2 behind) and the 3 sea-level show, all ending at the same level"""
    s = []
    for x in (168, 256): s.append(engine(x, domeY(x), 1702, 46, 'vac', back=True))
    s.append(P('M182 1578L190 1594H234L242 1578Z', 'ol', 'fill:url(#steelD)'))
    for x in (192, 232): s.append(engine(x, 1592, 1702, 24, 'sl', back=True))
    s.append(engine(212, 1592, 1702, 26, 'sl'))
    for x in (138, 286): s.append(engine(x, domeY(x), 1702, 50, 'vac'))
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
    s.append(f'<g clip-path="url(#bCH4)">{R(146, 116, 200, 680, 0, st="fill:url(#ch4)")}{P("M146 116H344", st="stroke:#e6f2fb;stroke-width:2.5;opacity:.85")}</g>')
    s.append(f'<g clip-path="url(#bLOX)">{R(146, 726, 200, 1080, 0, st="fill:url(#lox)")}{P("M146 726H344", st="stroke:#cfe3f5;stroke-width:2.5;opacity:.85")}</g>')
    s.append(''.join(P(f'M146 {y}Q245 {y+9} 344 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(160, 1780, 40)))
    s.append(P('M146 136Q146 84 245 84Q344 84 344 136', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M146 679Q245 785 344 679', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(P('M146 1748Q146 1802 245 1802Q344 1802 344 1748', st='fill:none;stroke:url(#steel);stroke-width:7'))
    s.append(R(210, 728, 70, 1102, 4, 'ol', 'fill:url(#steel)'))
    s.append(''.join(P(f'M210 {y}H280', 'seam') for y in range(800, 1800, 80)))
    # landing tank: a small oxygen tank low in the main one, beside the pipe
    s.append(R(291, 1477, 37, 252, 18, 'ol', 'fill:url(#white)'))
    s.append(P('M309.5 1729V1790', 'ol', 'stroke:#9aa5b0;stroke-width:3'))
    # engine section: struts from the bottom dome to the thrust plate, every engine bolted to the plate
    s.append(P('M168 1782L174 1832M200 1797L204 1832M290 1797L286 1832M322 1782L316 1832', 'ol', 'stroke:url(#steelD);stroke-width:5'))
    s.append(R(150, 1830, 190, 26, 5, 'ol', 'fill:url(#steel)'))
    for x in range(171, 330, 21):
        s.append(engine(x, 1854, 1952, 17, 'sl', back=True))
    for x in range(161, 340, 21):
        s.append(engine(x, 1854, 1962, 19, 'sl'))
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

W, H = 1480, 2060
SX, BX = 300, 760   # where each stage's own coordinates start on the page
sh, bo = ship(), booster()
L = labels([('Star tracker', 71, 198, 71), ('Window shutters', 180, 177, 180), ('Antennas', 265, 137, 265),
            ('Telescope and camera', 431, 140, 431), ('Flight computer', 531, 128, 531), ('Life support', 628, 134, 628),
            ('Radiation shielding', 720, 113, 650), ('Ship tanks', 900, 112, 900), ('Liquid methane', 950, 150, 950),
            ('Liquid oxygen', 1300, 150, 1300), ('Ship engines', 1660, 115, 1660)], 'L', 0, SX)
Ls = labels([('Crew quarters', 470, 286, 520), ('Power system', 640, 294, 640)], 'R', 400, SX)
Rb = labels([('Hot-staging ring', 37, 355, 37), ('Grid fins', 163, 486, 163), ('Booster tanks', 420, 344, 420),
             ('Liquid methane', 470, 320, 470), ('Liquid oxygen', 1150, 320, 1150), ('Landing tank', 1560, 328, 1560),
             ('Booster engines', 1910, 340, 1910)], 'R', 540, BX)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><style>{CSS}</style>'
       f'<defs>{DEFS}{"".join(CLIPS)}</defs><rect width="{W}" height="{H}" fill="#070b11"/>'
       f'<g transform="translate({SX} 300)">{sh}{L}{Ls}</g><g transform="translate({BX} 40)">{bo}{Rb}</g></svg>')
open(OUT + 'cutaway-mockup.svg', 'w').write(svg)
open(OUT + 'index.html', 'w').write('<!doctype html><meta charset="utf-8"><title>Cutaway mock-up</title><style>body{margin:0;background:#070b11}svg{display:block;margin:0 auto;max-width:100%;height:auto}</style>' + svg)
print('wrote', OUT)
