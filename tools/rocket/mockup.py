"""Claude's cutaway mock-up for John (29 Dec): the whole ship and booster, inside parts drawn as real hardware, flat (not 3D)
but shaded like the Version 3 cutaway he liked. Same coordinates as mockups/lightkeeper/rocket-big.js, so it can replace the
stand-ins there once John and ChatGPT settle it. Run: python3 tools/rocket/mockup.py  ->  design-collaboration/briefs/2026-12-29-cutaway-mockup-claude/"""
import os
OUT = os.path.join(os.path.dirname(__file__), '../../design-collaboration/briefs/2026-12-29-cutaway-mockup-claude/')
os.makedirs(OUT, exist_ok=True)
o = []
PARTS = {'ship': {}, 'booster': {}}; STRUCT = {}
def part(stage, id, svg, front=False):
    PARTS[stage].setdefault(id, '')
    PARTS[stage][id] += svg
    return svg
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
    lin('bell', [(0, '#202326'), (.3, '#4d5258'), (.45, '#7a8189'), (.7, '#3a3e43'), (1, '#1a1c1f')]),
    lin('ph', [(0, '#272b30'), (.4, '#626971'), (1, '#22262a')]),
    lin('bellB', [(0, '#151719'), (.4, '#363a3f'), (1, '#121416')]),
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
    """a rocket nozzle side on: it flares out steadily from the throat, a little faster at first, to a wide rim"""
    a, b = w0 / 2, w1 / 2; L = y1 - y0
    return (f'M{cx-a:g} {y0:g}C{cx-a-(b-a)*.3:g} {y0+L*.15:g} {cx-b+(b-a)*.1:g} {y0+L*.6:g} {cx-b:g} {y1:g}'
            f'H{cx+b:g}C{cx+b-(b-a)*.1:g} {y0+L*.6:g} {cx+a+(b-a)*.3:g} {y0+L*.15:g} {cx+a:g} {y0:g}Z')
def bell_half(y0, y1, w0, w1, y):
    """half the width of bell_path at height y"""
    a, b = w0 / 2, w1 / 2; L = y1 - y0; P = [(a, 0), (a + (b - a) * .3, .15 * L), (b - (b - a) * .1, .6 * L), (b, L)]
    pt = lambda t: tuple((1-t)**3*P[0][i] + 3*(1-t)**2*t*P[1][i] + 3*(1-t)*t*t*P[2][i] + t**3*P[3][i] for i in (0, 1))
    lo, hi = 0, 1
    for _ in range(40):
        m = (lo + hi) / 2
        if pt(m)[1] < y - y0: lo = m
        else: hi = m
    return pt(lo)[0]
def engine(cx, top, exit_y, exit_w, kind='sl', back=False):
    """a Raptor side on (SpaceX's own picture, John 29 Dec): dark metal with a few bright steel parts. The pumps and pipes
    (powerhead) take a little over half a sea-level engine's height, the bell the rest; a vacuum engine's bell is much longer"""
    s = []
    g = 'bellB' if back else 'bell'; sg = 'steelD' if back else 'steel'
    L = exit_y - top; ph = L * (.34 if kind == 'sl' else .2); th = L * (.06 if kind == 'sl' else .04)
    pw = max(exit_w * (.6 if kind == 'sl' else .4), 12)
    s.append(R(cx - pw / 2, top, pw, ph, 2.5, 'ol', 'fill:url(#ph)'))
    s.append(R(cx - pw * .32, top + 1, pw * .64, ph * .28, 1.5, 'ol', f'fill:url(#{sg})'))
    s.append(R(cx - pw / 2 - 3, top + ph * .3, 5, ph * .6, 2, 'ol', 'fill:url(#ph)'))
    s.append(R(cx + pw / 2 - 2, top + ph * .3, 5, ph * .6, 2, 'ol', 'fill:url(#ph)'))
    tw = max(exit_w * (.36 if kind == 'sl' else .22), 6); t0 = top + ph
    s.append(P(f'M{cx-pw*.36:g} {t0:g}L{cx-tw/2:g} {t0+th:g}H{cx+tw/2:g}L{cx+pw*.36:g} {t0:g}Z', 'ol', 'fill:url(#ph)'))
    b0 = t0 + th
    s.append(P(bell_path(cx, b0, exit_y, tw, exit_w), 'ol', f'fill:url(#{g})'))
    s.append(P(f'M{cx-tw/2-2:g} {b0+1:g}H{cx+tw/2+2:g}', st='stroke:#8d969e;stroke-width:1.5;opacity:.6'))
    if kind == 'vac':
        mid = b0 + (exit_y - b0) * .3; hw = bell_half(b0, exit_y, tw, exit_w, mid) - 1.2
        s.append(P(f'M{cx-hw:g} {mid:g}H{cx+hw:g}', st='stroke:#000;stroke-width:2;opacity:.6'))
    return ''.join(s)
CLIPS = []
def funnel(xl, xr, y, d):
    """the common dome side on (Ringwatchers' render and John's Version 3 cutaway): it leaves the wall almost straight down,
    rounds over in the outer quarter, then slopes gently in to a blunt low point where the methane pipe starts. Drawn on from
    (xl, y) to (xr, y)"""
    w = xr - xl; c = (xl + xr) / 2; f = lambda v: f'{v:.1f}'
    return (f'C{f(xl)} {f(y+.35*d)} {f(xl+.08*w)} {f(y+.6*d)} {f(xl+.24*w)} {f(y+.74*d)}L{f(c-.08*w)} {f(y+.96*d)}'
            f'Q{f(c)} {f(y+1.03*d)} {f(c+.08*w)} {f(y+.96*d)}L{f(xr-.24*w)} {f(y+.74*d)}C{f(xr-.08*w)} {f(y+.6*d)} {f(xr)} {f(y+.35*d)} {f(xr)} {f(y)}')
def topdome(xl, xr, y, h):
    """a top dome side on: up from the wall, rounded at the shoulder, rising to a blunt point (same two sources)"""
    return funnel(xl, xr, y, -h)
def dome_at(xl, xr, y, d, x):
    """how low the funnel(xl, xr, y, d) dome is at x: where a pipe, strut or engine meets it"""
    w = xr - xl; c = (xl + xr) / 2; pts = []
    for i in range(201):
        t = i / 200; P0, P1, P2, P3 = (xl, y), (xl, y + .35*d), (xl + .08*w, y + .6*d), (xl + .24*w, y + .74*d)
        pts.append(tuple((1-t)**3*a + 3*(1-t)**2*t*b + 3*(1-t)*t**2*cc + t**3*e for a, b, cc, e in zip(P0, P1, P2, P3)))
    pts += [(xl + .24*w + (c - .08*w - xl - .24*w) * i / 50, y + (.74 + .22 * i / 50) * d) for i in range(51)]
    pts += [((1-t)**2*(c-.08*w) + 2*(1-t)*t*c + t*t*(c+.08*w), (1-t)**2*(y+.96*d) + 2*(1-t)*t*(y+1.03*d) + t*t*(y+.96*d)) for t in [i/50 for i in range(26)]]
    u = abs(x - c); best = min(pts, key=lambda q: abs(abs(q[0] - c) - u)); return best[1]
def add_clip(id, shape): CLIPS.append(f'<clipPath id="{id}">{shape}</clipPath>')

# ---------------- the ship (same coordinates as rocket-big.js ART.ship) ----------------
SHIP_HULL = 'M212 6C214.8 6 218.2 7.2 220.4 8C222.6 8.8 223.5 9.7 225.3 11C227 12.3 228.9 14 230.8 16C232.6 18 234.5 20.3 236.5 23C238.4 25.7 240.2 28.5 242.2 32C244.3 35.5 246.3 39.3 248.6 44C250.8 48.7 253.1 53.7 255.6 60C258.1 66.3 260.9 73.7 263.7 82C266.5 90.3 269.2 98.7 272.5 110C275.7 121.3 279.5 135 283.2 150C286.8 165 291 183.3 294.6 200C298.2 216.7 301.6 234 304.6 250C307.7 266 310.8 281.7 313 296C315.1 310.3 316.2 323.3 317.5 336C318.8 348.7 320.1 361 321 372C321.9 383 322.7 390.7 323 402V1712H101V402C101.3 390.7 102.1 383 103 372C103.9 361 105.2 348.7 106.5 336C107.8 323.3 108.9 310.3 111 296C113.2 281.7 116.3 266 119.4 250C122.4 234 125.8 216.7 129.4 200C133 183.3 137.2 165 140.8 150C144.5 135 148.3 121.3 151.5 110C154.8 98.7 157.5 90.3 160.3 82C163.1 73.7 165.9 66.3 168.4 60C170.9 53.7 173.2 48.7 175.4 44C177.7 39.3 179.7 35.5 181.8 32C183.8 28.5 185.6 25.7 187.5 23C189.5 20.3 191.4 18 193.2 16C195.1 14 197 12.3 198.7 11C200.5 9.7 201.4 8.8 203.6 8C205.8 7.2 209.2 6 212 6Z'
def ship():
    s = []
    flapF = 'M274 118L382.5 204V263L306 242Z'; flapA = 'M323 1308L423 1476V1702H323Z'   # traced from the approved outside picture (ship-out.webp), 29 Dec
    for f in (flapF, flapA):
        s.append(P(f, 'ol', 'fill:url(#steel)'))
        s.append(f'<g transform="translate(424 0) scale(-1 1)">{P(f, "ol", "fill:url(#steel)")}</g>')
    s.append(P(SHIP_HULL, 'ol', 'fill:url(#steel)'))
    # heat-shield tiles down the windward (left) side
    add_clip('shipL', P(SHIP_HULL))
    s.append('<g clip-path="url(#shipL)">')
    s.append(''.join(P(f'M100 {y}H330', 'seam') for y in (402, 672, SC, SA)))
    s.append('</g>')
    # the nose is closed: observation window with its three shutters, two antenna panels, star tracker at the tip
    s.append(part('ship', '11', R(174, 134, 76, 255, 10, 'ol', 'fill:#2b3138')))
    for y, h in ((137, 64), (207, 118), (330, 56)):
        s.append(part('ship', '11', R(177, y, 70, h, 6, 'ol', 'fill:url(#steel)') + P(f'M182 {y+h/2:g}H242', 'seam')))
    for x in (137, 262):
        s.append(part('ship', '15', R(x, 231, 25, 68, 4, 'ol', 'fill:url(#steelD)') + R(x + 4, 235, 17, 60, 3, 'ol', 'fill:#1c2229')))
    s.append(part('ship', '7', C(213, 71, 15, 'ol', 'fill:url(#steelD)') + C(213, 71, 9, 'ol', 'fill:url(#glass)') + C(210, 68, 3, 'glint', 'fill:#fff;opacity:.35')))
    st0 = len(s)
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
    STRUCT['ship'] = ''.join(s[st0:])
    # radiation shielding: thick layered panels lining both walls (part 12)
    for x in (113, 298):
        s.append(part('ship', '12', R(x, 395, 13, 275, 2, 'ol', 'fill:#5b5146') + ''.join(P(f'M{x+1} {y}H{x+12}', 'seam') for y in range(405, 670, 11)) + P(f'M{x+4.5} 396V669M{x+8.5} 396V669', 'seam')))
    s.append(part('ship', '14', telescope()) + part('ship', '13', seats()) + part('ship', '10', computer()) + part('ship', '8', life()) + part('ship', '9', power()))
    tk = tanks_ship(); s.append(liquid('ship') + part('ship', '6', tk))
    s.append(part('ship', '5', engines_ship()))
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
        P(f'M{x+20} 550L{x+28} 566', 'ol', 'stroke:#7d8893;stroke-width:3'),
        R(x + 24, 565, 10, 4, 1, 'ol', 'fill:#7d8893'),
    ])
def seats():
    s = []
    # crew quarters: lockers along the back wall, a light strip, a handrail, two launch couches
    s.append(R(130, 466, 164, 4, 1, st='fill:#cfd8e0;opacity:.55'))
    for x in range(130, 294, 41):
        s.append(R(x, 474, 39, 26, 2, 'ol', 'fill:url(#box)'))
        s.append(R(x + 16, 485, 7, 3, 1, st='fill:#9aa5b0'))
    s.append(P('M130 510H294', 'ol', 'stroke:#9aa5b0;stroke-width:2.5'))
    for X in (160, 232):
        k = 1.3
        s.append(f'<g transform="translate({X - k*200:g} {595 - k*574:g}) scale({k})">{seat(200)}</g>')
    # a flight display on an arm from the ceiling, out over each seat's knees at arm's length, its glass turned to the seat
    # (seen side on; blank: no made-up readings)
    for X in (160, 232):
        xs = X + 38
        s.append(R(xs - 1.5, 465, 3, 34, 1, 'ol', 'fill:url(#steelD)'))
        s.append(f'<g transform="rotate(18 {xs} 512)">' + R(xs - 4, 498, 8, 28, 2, 'ol', 'fill:url(#box)') + R(xs - 4, 500, 3, 24, 1, 'ol', 'fill:url(#glass)') + '</g>')
    # a ladder up the right wall, from the equipment deck through a hatch to the telescope
    s.append(R(280, 459, 19, 6, 1, 'ol', 'fill:#252c33'))   # the hatch in the telescope deck's floor
    s.append(R(283, 462, 2.5, 136, 1, 'ol', 'fill:url(#steel)') + R(294, 462, 2.5, 136, 1, 'ol', 'fill:url(#steel)'))
    s.append(''.join(R(285, y, 9, 2, .5, 'ol', 'fill:url(#steel)') for y in range(476, 596, 12)))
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

# dome depths measured 29 Dec as a share of the tank's width: top domes 0.47 (Version 3 cutaway 0.47-0.49, Ringwatchers 0.47),
# shared domes 0.42 (Ringwatchers 0.41 without its sump), bottom domes 0.45 (Ringwatchers 0.5, ours a little flatter to keep the
# engines' length). The shared dome sits where the oxygen holds 1.3 times the methane (pipes counted)
ST, STH, SC, SCD, SA, SAD = 772, 94, 1024, 84, 1490, 90
DOME = 'fill:none;stroke:url(#steel);stroke-width:7'
SKIN = 'fill:#5c6671'   # the tank wall's inner skin, the same steel as the dome where they meet, so each dome runs into the wall
SKIN2 = 'fill:#4d5660'  # (the steel is darker at the right-hand end)
def tanks_ship():
    """the ship's tanks ARE its hull: top dome, one shared dome curving down, bottom dome. Methane above, oxygen below,
    one pipe down the middle and a thinner one slanting to each side (corrected plan, 29 Dec)"""
    s = []
    ch4 = f'M112 {ST}' + topdome(112, 312, ST, STH) + f'V{SC}' + funnel(312, 112, SC, SCD) + 'Z'
    lox = f'M112 {SC}' + funnel(112, 312, SC, SCD) + f'V{SA}' + funnel(312, 112, SA, SAD) + 'Z'
    add_clip('stCH4', P(ch4)); add_clip('stLOX', P(lox))
    FUEL['ship'] = [['stCH4', ST - STH, SC + SCD + 2, 'ch4'], ['stLOX', SC, SA + SAD + 2, 'lox']]
    s.append('<g clip-path="url(#shipC)">')
    s.append(''.join(P(f'M112 {y}Q212 {y+9} 312 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(800, SA, 40)))
    # methane pipes, as on John's Version 3 cutaway: from the shared dome down through the oxygen to each vacuum engine
    for x0, x1, hw, g in ((180, 168, 4, 'steelD'), (244, 256, 4, 'steelD'), (160, 140, 5, 'steel'), (264, 284, 5, 'steel')):
        y0 = dome_at(112, 312, SC, SCD, x0) - 2; y1 = dome_at(112, 312, SA, SAD, x1) + 2
        s.append(P(f'M{x0-hw} {y0:.1f}L{x1-hw} {y1:.1f}H{x1+hw}L{x0+hw} {y0:.1f}Z', 'ol', f'fill:url(#{g})'))
    s.append(R(112, ST, 3.5, SA - ST, 0, '', SKIN) + R(308.5, ST, 3.5, SA - ST, 0, '', SKIN2))
    s.append(P(f'M112 {ST}' + topdome(112, 312, ST, STH), st=DOME))
    s.append(P(f'M112 {SC}' + funnel(112, 312, SC, SCD), st=DOME))
    s.append(P(f'M112 {SA}' + funnel(112, 312, SA, SAD), st=DOME))
    s.append('</g>')
    return ''.join(s)
FUEL = {}
def liquid(stage):
    return ''.join(f'<g clip-path="url(#{c})">' + R(0, y0 - 4, 500, y1 - y0 + 8, 0, '', f'fill:url(#{g})') + '</g>' for c, y0, y1, g in FUEL[stage])
def domeY(x):
    """height of the ship's bottom dome at x, where an engine is bolted on"""
    return dome_at(112, 312, SA, SAD, x)
def engines_ship():
    """all nine hang from the oxygen tank's bottom dome: the 3 sea-level engines on a ring at its lowest point and the 6 vacuum
    engines round them; side on, 4 vacuum (2 behind) and the 3 sea-level show, all ending at the same level"""
    s = []
    for x in (168, 256): s.append(engine(x, domeY(x), 1702, 46, 'vac', back=True))
    # the sea-level engines hang from a thrust cone under the dome's lowest point
    top = ''.join(f'L{x} {domeY(x) - 2:.1f}' for x in (240, 226, 212, 198, 184))
    s.append(P(f'M174 1631H250{top}Z', 'ol', 'fill:url(#steelD)'))   # wide enough for the outer two engines' pipes
    for x in (190, 234): s.append(engine(x, 1631, 1702, 30, 'sl', back=True))
    s.append(engine(212, 1631, 1702, 32, 'sl'))
    for x in (140, 284): s.append(engine(x, domeY(x), 1702, 50, 'vac'))
    return ''.join(s)

# ---------------- the booster (same coordinates as rocket-big.js ART.booster) ----------------
BT, BTH, BC, BCD, BA, BAD = 177, 93, 645, 83, 1713, 89   # same measured depths as the ship's (see above)
B_HULL = 'M134.5 72H355.5V1335L378.5 1420V1880L356 1904H134L111.5 1880V1420L134.5 1335Z'
def booster():
    s = []
    # hot-staging ring on top: an open steel ring with vents (part 4)
    s.append(part('booster', '4', R(134.5, 3, 221, 69, 2, 'ol', 'fill:#1a2027')))
    s.append(part('booster', '4', R(134.5, 3, 221, 9, 1, 'ol', 'fill:url(#steel)') + R(134.5, 62, 221, 10, 1, 'ol', 'fill:url(#steel)')))
    # the ring's open sides are a zigzag of steel struts (as SpaceX's own pictures show)
    n = 9; w = 221 / n
    for i in range(n):
        x0 = 134.5 + i * w; xm = x0 + w / 2; x1 = x0 + w
        s.append(part('booster', '4', P(f'M{x0:g} 62L{xm-2.5:g} 12H{xm+2.5:g}L{x0+5:g} 62Z', 'ol', 'fill:url(#steel)') + P(f'M{x1:g} 62L{xm+2.5:g} 12H{xm-2.5:g}L{x1-5:g} 62Z', 'ol', 'fill:url(#steel)')))
    s.append(P(B_HULL, 'ol', 'fill:url(#steel)'))
    add_clip('bH', P(B_HULL))
    s.append(f'<g clip-path="url(#bH)">' + ''.join(P(f'M100 {y}H400', 'seam') for y in range(110, 1900, 38)) + '</g>')
    # grid fins: lattice panels standing out from the hull, one each side (part 3)
    for x0, x1 in ((5, 141), (346, 486)):
        g = R(x0, 150, x1 - x0, 26, 2, 'ol', 'fill:#15191d')
        g += f'<g clip-path="url(#gf{x0})">' + ''.join(P(f'M{x} 146L{x+34} 180M{x+34} 146L{x} 180', 'lat', 'stroke:#5d6670;stroke-width:1.6') for x in range(x0 - 34, x1 + 34, 10)) + '</g>'
        add_clip(f'gf{x0}', R(x0 + 2, 152, x1 - x0 - 4, 22))
        g += R(x0, 150, x1 - x0, 26, 2, 'ol', 'fill:none;stroke:#2b3238;stroke-width:2.5')
        g += R(141 if x0 < 100 else 340, 152, 6, 22, 1, 'ol', 'fill:url(#steelD)')
        s.append(part('booster', '3', g))
    st0 = len(s)
    CAV = 'M146 76H344V1902H146Z'
    s.append(P(CAV, st='fill:url(#back)'))
    add_clip('bC', P(CAV))
    s.append('<g clip-path="url(#bC)">' + ''.join(P(f'M146 {y}Q245 {y+9} 344 {y}', 'rib') for y in range(100, 1900, 40)) + '</g>')
    s.append(P('M134.5 76H146V1902H134.5Z', 'cut') + P('M344 76H355.5V1902H344Z', 'cut'))
    STRUCT['booster'] = ''.join(s[st0:]); t0 = len(s)
    # tanks: methane above (a third of the length), oxygen below, shared dome curving down; methane runs down a big pipe
    TOP = 'M150 136Q150 84 245 84Q340 84 340 136'
    ch4 = f'M146 {BT}' + topdome(146, 344, BT, BTH) + f'V{BC}' + funnel(344, 146, BC, BCD) + 'Z'
    lox = f'M146 {BC}' + funnel(146, 344, BC, BCD) + f'V{BA}' + funnel(344, 146, BA, BAD) + 'Z'
    add_clip('bCH4', P(ch4)); add_clip('bLOX', P(lox))
    FUEL['booster'] = [['bCH4', BT - BTH, BC + BCD + 2, 'ch4'], ['bLOX', BC, BA + BAD + 2, 'lox']]
    s.append(liquid('booster')); t0 = len(s)
    s.append('<g clip-path="url(#bC)">')
    s.append(''.join(P(f'M146 {y}Q245 {y+9} 344 {y}', 'rib', 'stroke:#fff;stroke-opacity:.12') for y in range(200, BA, 40)))
    s.append(R(146, BT, 3.5, BA - BT, 0, '', SKIN) + R(340.5, BT, 3.5, BA - BT, 0, '', SKIN2))
    s.append(P(f'M146 {BT}' + topdome(146, 344, BT, BTH), st=DOME))
    s.append(P(f'M146 {BC}' + funnel(146, 344, BC, BCD), st=DOME))
    s.append(P(f'M146 {BA}' + funnel(146, 344, BA, BAD), st=DOME))
    s.append('</g>')
    s.append(R(210, BC + BCD - 6, 70, 1872 - BC - BCD + 6, 4, 'ol', 'fill:url(#steel)'))
    s.append(''.join(P(f'M210 {y}H280', 'seam') for y in range(BC + BCD + 70, 1800, 80)))
    # landing tank: a small oxygen tank low in the main one, beside the pipe
    s.append(R(311, 1722, 4, 152, 1, 'ol', 'fill:url(#steelD)'))
    s.append(P('M288 1714V1530Q288 1512 298 1500L313 1468L328 1500Q338 1512 338 1530V1714Q338 1729 323 1729H303Q288 1729 288 1714Z', 'ol', 'fill:url(#white)'))
    part('booster', '2', ''.join(s[t0:])); e0 = len(s)
    # engine section: struts from the bottom dome to the thrust plate, every engine bolted to the plate
    s.append(''.join(R(x - 2, dome_at(146, 344, BA, BAD, x) + 3.5, 4, 1872.5 - dome_at(146, 344, BA, BAD, x), 1, 'ol', 'fill:url(#steelD)') for x in (163, 191, 299, 327)))   # clear of the big pipe, from under the dome's steel
    s.append(R(146, 1872, 198, 26, 4, 'ol', 'fill:url(#steel)'))  # engines hang below the hull, as on the approved outside picture
    for x in range(175, 316, 28):
        s.append(engine(x, 1897, 1960, 27, 'sl', back=True))
    for x in range(161, 330, 28):
        s.append(engine(x, 1897, 1964, 28, 'sl'))
    part('booster', '1', ''.join(s[e0:]))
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
Ls = labels([('Power system', 603, 228, 606), ('Life support', 640, 289, 640)], 'R', 400, SX) + bracket(678, 1582, -2, 'Ship tanks', 'L') + intext(212, 880, 'Liquid methane') + intext(212, 1262, 'Liquid', 'oxygen')
Rb = labels([('Hot-staging ring', 37, 355, 37), ('Grid fins', 163, 486, 163), ('Landing tank', 1600, 338, 1600),
             ('Booster engines', 1935, 342, 1935)], 'R', 540, BX) + bracket(84, 1806, 392, 'Booster tanks', 'R') + intext(245, 450, 'Liquid methane') + intext(178, 1180, 'Liquid', 'oxygen')
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><style>{CSS}</style>'
       f'<defs>{DEFS}{"".join(CLIPS)}</defs><rect width="{W}" height="{H}" fill="#070b11"/>'
       f'<g transform="translate({SX} 300)">{sh}{L}{Ls}</g><g transform="translate({BX} 40)">{bo}{Rb}</g></svg>')
open(OUT + 'cutaway-mockup.svg', 'w').write(svg)
import re, json
def ns(x): return re.sub(r'url\(#', 'url(#ra-', x)
art = {'defs': re.sub(r'id="', 'id="ra-', ns(DEFS + ''.join(CLIPS))),
       'struct': {k: ns(v) for k, v in STRUCT.items()},
       'parts': {st: {k: ns(v) for k, v in d.items()} for st, d in PARTS.items()},
       'fuel': {st: [['ra-' + c, a, b, 'ra-' + g] for c, a, b, g in f] for st, f in FUEL.items()}}
WEB = os.path.join(os.path.dirname(__file__), '../../mockups/lightkeeper/rocket-art.js')
open(WEB, 'w').write('/* MADE by tools/rocket/mockup.py from Claude\'s cutaway mock-up (29 Dec): the large rocket view draws every part from here, so a\n   part\'s blueprint and its finished picture are the same outline. A picture, like an image file: edit the script, not this. */\n'
                     'window.ROCKET_ART = ' + json.dumps(art, separators=(',', ':')) + ';\n')
print(sorted(PARTS['ship']), sorted(PARTS['booster']))
open(OUT + 'index.html', 'w').write('<!doctype html><meta charset="utf-8"><title>Cutaway mock-up</title><style>body{margin:0;background:#070b11}svg{display:block;margin:0 auto;max-width:100%;height:auto}</style>' + svg)
print('wrote', OUT)
