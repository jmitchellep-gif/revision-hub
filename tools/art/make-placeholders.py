#!/usr/bin/env python3
"""Plain outline placeholders for pictures that have no final art yet (John, 26 Dec 2026:
"very obvious that they are placeholders ... simple outlines, no details").

One style for all: a single-weight outline in --ph-line on --ph-bg (or on transparency /
pure black where the page needs it), and a small "Placeholder" label. Each file keeps the
size and name of the picture it stands in for, so final art drops straight in.
The old stand-ins are in git history.

Run from the repo root:  python3 tools/art/make-placeholders.py
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "mockups", "lightkeeper", "img")
LINE = (154, 161, 184)      # --ph-line in tokens.css (same as --night-dim)
BG = (3, 5, 13)             # --ph-bg in tokens.css (same as --bg)
FILL = (44, 52, 80)         # --ph-fill: flat fill for a "built" rocket part
BLACK = (0, 0, 0)
S = 3                        # supersampling for smooth lines
FONT = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
if not os.path.exists(FONT):
    FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


class Pic:
    def __init__(self, w, h, bg=BG, line_px=None):
        self.w, self.h = w, h
        mode = "RGBA"
        col = (0, 0, 0, 0) if bg is None else bg + (255,)
        self.im = Image.new(mode, (w * S, h * S), col)
        self.d = ImageDraw.Draw(self.im)
        self.lw = (line_px or max(2, round(min(w, h) / 250))) * S

    def p(self, pts):
        return [(x * S, y * S) for x, y in pts]

    def line(self, pts, closed=False, dash=None):
        pts = self.p(pts)
        if closed:
            pts = pts + [pts[0]]
        if not dash:
            self.d.line(pts, fill=LINE, width=self.lw, joint="curve")
            for x, y in (pts[0], pts[-1]):
                r = self.lw / 2
                self.d.ellipse([x - r, y - r, x + r, y + r], fill=LINE)
            return
        on, off = dash[0] * S, dash[1] * S
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            L = math.hypot(x2 - x1, y2 - y1)
            t = 0
            while t < L:
                a, b = t / L, min(t + on, L) / L
                self.d.line([(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a),
                             (x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)], fill=LINE, width=self.lw)
                t += on + off

    def poly_fill(self, pts, fill):
        self.d.polygon(self.p(pts), fill=fill)

    def rect(self, x1, y1, x2, y2, **k):
        self.line([(x1, y1), (x2, y1), (x2, y2), (x1, y2)], closed=True, **k)

    def ellipse(self, cx, cy, rx, ry, a0=0, a1=360, rot=0, n=120):
        pts = []
        for i in range(n + 1):
            t = math.radians(a0 + (a1 - a0) * i / n)
            x, y = rx * math.cos(t), ry * math.sin(t)
            c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
            pts.append((cx + x * c - y * s, cy + x * s + y * c))
        self.line(pts, closed=(a1 - a0) >= 360)

    def label(self, at=None, text="Placeholder", size=None, vertical=False):
        """at=None: top-left corner. at=(x, y): centred on x, top at y (survives cropping and zoom)."""
        size = (size or max(22, round(self.h * 0.028))) * S
        f = ImageFont.truetype(FONT, size)
        if vertical:
            box = f.getbbox(text)
            lay = Image.new("RGBA", (box[2] + 4, box[3] + 4), (0, 0, 0, 0))
            ImageDraw.Draw(lay).text((2, 2), text, font=f, fill=LINE)
            lay = lay.rotate(90, expand=True)
            self.im.alpha_composite(lay, (int(at[0] * S - lay.width / 2), int(at[1] * S - lay.height / 2)))
        elif at is None:
            pad = round(size * 0.9)
            self.d.text((pad, pad), text, font=f, fill=LINE)
        else:
            self.d.text((at[0] * S, at[1] * S), text, font=f, fill=LINE, anchor="mt")

    def save(self, rel, mode="RGB", label=True, at=None):
        if label and rel not in NO_LABEL:
            self.label(at)
        out = self.im.resize((self.w, self.h), Image.LANCZOS)
        if mode == "RGB":
            base = Image.new("RGB", out.size, BG)
            base.paste(out, mask=out.split()[3])
            out = base
        path = os.path.join(ROOT, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        if path.endswith(".jpg"):
            out.convert("RGB").save(path, quality=90)
        else:
            out.save(path)
        print("wrote", rel, out.size)


# pictures students meet in a big moment: no "Placeholder" word on them (31 Dec, for the demo)
NO_LABEL = {"moments/first-star.jpg", "moments/core.jpg", "moments/all-lit.jpg", "moments/all-main.jpg", "rocket/l1-pad-dusk.jpg",
            # the launch stills and the deck outline can show on the demo route too (31 Dec)
            "rocket/l2-ready.jpg", "rocket/l3-liftoff.jpg", "rocket/l4-staging.jpg", "rocket/l5-booster-landing.jpg", "rocket/l7-to-the-galaxy.jpg", "observatory-room.png"}

# ---------- the rocket (side-on, upper stage on the booster) ----------
def rocket_outline(pc, cx, top, bottom, width, dash=None, fill=None, window=True, ring=True, flaps=True):
    """Ship + booster in proportion; top..bottom is the whole stack."""
    H = bottom - top
    hw = width / 2
    k = H / 1572.0                       # layout was measured on the 756 x 1673 cutaway
    y_nose = top + 190 * k               # end of the nose curve
    y_ship = top + 656 * k               # ship base
    y_ring = top + 724 * k               # ring base
    y_skirt = top + 1472 * k             # booster engine skirt starts
    # nose: a blunt ogive
    nose = []
    for i in range(31):
        t = i / 30
        y = top + (y_nose - top) * t
        x = hw * math.sin(t * math.pi / 2) ** 0.55
        nose.append((cx - x, y))
    right = [(2 * cx - x, y) for (x, y) in reversed(nose)]
    ship = nose + [(cx - hw, y_ship), (cx + hw, y_ship)] + right
    if fill:
        pc.poly_fill(ship, fill)
    pc.line(ship, closed=True, dash=dash)
    # flaps: forward pair high on the ship, aft pair at its base
    fw, fh = width * 0.28, (y_ship - top) * 0.16
    for sgn in ((-1, 1) if flaps else ()):
        x0 = cx + sgn * hw
        yf = top + (y_nose - top) * 0.75
        pc.line([(x0, yf), (x0 + sgn * fw * 0.8, yf + fh * 0.35), (x0 + sgn * fw * 0.8, yf + fh), (x0, yf + fh)], dash=dash)
        ya = y_ship - fh * 1.25
        pc.line([(x0, ya), (x0 + sgn * fw, ya + fh * 0.45), (x0 + sgn * fw, y_ship), (x0, y_ship)], dash=dash)
    if window:
        wx, wy, ww, wh = cx - hw * 0.55, top + (y_nose - top) * 0.62, hw * 1.1, (y_nose - top) * 0.55
        r = ww * 0.3
        pc.line(rounded(wx, wy, wx + ww, wy + wh, r), closed=True, dash=dash)
        pc.line([(cx, wy), (cx, wy + wh)], dash=dash)
    # hot-staging ring
    if ring:
        if fill:
            pc.poly_fill([(cx - hw, y_ship), (cx + hw, y_ship), (cx + hw, y_ring), (cx - hw, y_ring)], fill)
        pc.rect(cx - hw, y_ship, cx + hw, y_ring, dash=dash)
    # booster
    body = [(cx - hw, y_ring), (cx + hw, y_ring), (cx + hw, y_skirt), (cx + hw * 1.1, bottom), (cx - hw * 1.1, bottom), (cx - hw, y_skirt)]
    if fill:
        pc.poly_fill(body, fill)
    pc.line(body, closed=True, dash=dash)
    pc.line([(cx - hw, y_skirt), (cx + hw, y_skirt)], dash=dash)
    # grid fins: small squares on each side near the top
    g = width * 0.08
    for sgn in (-1, 1):
        x0 = cx + sgn * hw
        x1 = x0 + sgn * g
        pc.rect(min(x0, x1), y_ring + 12 * k, max(x0, x1), y_ring + 12 * k + g * 2.2, dash=dash)


def rounded(x1, y1, x2, y2, r, n=10):
    pts = []
    for cx, cy, a0 in ((x2 - r, y1 + r, -90), (x2 - r, y2 - r, 0), (x1 + r, y2 - r, 90), (x1 + r, y1 + r, 180)):
        for i in range(n + 1):
            t = math.radians(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return pts


def flame(pc, cx, y, w, h):
    pc.line([(cx - w / 2, y), (cx - w * 0.3, y + h * 0.6), (cx, y + h), (cx + w * 0.3, y + h * 0.6), (cx + w / 2, y)])


def tower(pc, x, ground, h, w, arms_at=None, arm_len=None, side=1):
    pc.rect(x, ground - h, x + w, ground)
    if arms_at is not None:
        ax = x + w if side > 0 else x
        for dy in (0, 14):
            pc.line([(ax, arms_at + dy), (ax + side * arm_len, arms_at + dy)])


def galaxy(pc, cx, cy, r, tilt=0.45, rot=-20, arms=2):
    pc.ellipse(cx, cy, r * 0.18, r * 0.18 * tilt * 1.6, rot=rot)
    for a in range(arms):
        pts = []
        for i in range(90):
            t = i / 89
            ang = math.radians(a * 360 / arms) + t * 3.6
            rr = r * (0.18 + 0.82 * t)
            x, y = rr * math.cos(ang), rr * math.sin(ang) * tilt
            c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
            pts.append((cx + x * c - y * s, cy + x * s + y * c))
        pc.line(pts)


def star(pc, x, y, r):
    pc.line([(x - r, y), (x + r, y)])
    pc.line([(x, y - r), (x, y + r)])


def main():
    # --- rocket build page (756 x 1673; parts' rectangles are in these pixels) ---
    # hull kept inside the parts' rectangles (rocket.html), so every line shows and lines up
    cx, top, bot, wid = 379, 62, 1628, 110
    pc = Pic(756, 1673)
    rocket_outline(pc, cx, top, bot, wid, flaps=False)
    pc.label((cx, 1150), size=40, vertical=True)
    pc.save("rocket/r1-starship-cutaway.jpg", label=False)
    pc = Pic(756, 1673, bg=None)
    rocket_outline(pc, cx, top, bot, wid, fill=FILL + (255,), flaps=False)
    pc.label((cx, 1150), size=40, vertical=True)
    pc.save("rocket/r1-cut.png", mode="RGBA", label=False)
    pc = Pic(756, 1673, bg=None)
    rocket_outline(pc, cx, top, bot, wid, dash=(10, 8), flaps=False)
    pc.label((cx, 1150), size=40, vertical=True)
    pc.save("rocket/r1-blueprint.png", mode="RGBA", label=False)
    pc = Pic(756, 1673, bg=None)
    rocket_outline(pc, cx, top, bot, wid, dash=(10, 8), flaps=False)
    pc.save("rocket/r1-sil.png", mode="RGBA", label=False)

    W, H = 1344, 756
    ground = 640

    # --- launch stills (1344 x 756) ---
    def pad_scene(name, catch=False, ground=ground, rh=440):
        pc = Pic(W, H)
        pc.line([(0, ground), (W, ground)])
        if not catch:
            tower(pc, 700, ground, rh + 30, 34, arms_at=ground - rh * 0.77, arm_len=40, side=-1)
            rocket_outline(pc, 640, ground - rh, ground - 20, 38 * rh / 440)
            pc.rect(600, ground - 20, 680, ground)
        else:
            tower(pc, 700, ground, 470, 34, arms_at=ground - 410, arm_len=60, side=-1)
            # booster alone, held by the arms
            hw = 19
            pc.line([(640 - hw, ground - 430), (640 + hw, ground - 430), (640 + hw, ground - 170), (640 - hw, ground - 170)], closed=True)
            pc.rect(600, ground - 20, 680, ground)
        pc.save(name, at=(W / 2, 96))

    pad_scene("rocket/l1-pad-dusk.jpg", ground=470, rh=300)
    pad_scene("rocket/l2-ready.jpg")
    pad_scene("rocket/l5-booster-landing.jpg", catch=True)

    pc = Pic(W, H)
    pc.line([(0, ground), (W, ground)])
    tower(pc, 700, ground, 470, 34)
    rocket_outline(pc, 640, 130, 540, 38)
    flame(pc, 640, 542, 46, 92)
    pc.save("rocket/l3-liftoff.jpg", at=(W / 2, 64))

    # draw tilted rockets by rotating a small transparent layer
    def tilted(draw_fn, w, h, angle, at):
        lay = Pic(w, h, bg=None, line_px=3)
        draw_fn(lay)
        img = lay.im.rotate(angle, resample=Image.BICUBIC, expand=True)
        pc.im.alpha_composite(img, (int(at[0] * S - img.width / 2), int(at[1] * S - img.height / 2)))
    pc = Pic(W, H)
    pc.ellipse(W / 2, H + 2600, 3000, 2650, a0=250, a1=290)
    tilted(lambda L: rocket_outline(L, 40, 10, 250, 32, ring=False), 80, 260, -35, (720, 250))
    lay_booster = lambda L: L.line([(30, 10), (60, 10), (60, 230), (30, 230)], closed=True)
    tilted(lay_booster, 90, 240, -35, (615, 520))
    pc.save("rocket/l4-staging.jpg", at=(W / 2, 96))

    pc = Pic(W, H)
    galaxy(pc, 735, 160, 80)
    tilted(lambda L: rocket_outline(L, 30, 8, 118, 20, ring=False), 60, 130, -60, (590, 215))
    pc.save("rocket/l7-to-the-galaxy.jpg", at=(W / 2, 60))

    # --- big moments (moment.html GEN) ---
    pc = Pic(W, H); galaxy(pc, W / 2, H / 2 + 20, 170); star(pc, W / 2 + 85, H / 2 - 5, 12)
    pc.save("moments/first-star.jpg", at=(W / 2, 96))
    pc = Pic(W, H); pc.ellipse(W / 2, H / 2 + 20, 75, 45); pc.ellipse(W / 2, H / 2 + 20, 160, 95)
    pc.save("moments/core.jpg", at=(W / 2, 96))
    pc = Pic(W, H); galaxy(pc, W / 2, H / 2 + 20, 170)
    for i in range(12):
        a = i * 2.4
        star(pc, W / 2 + math.cos(a) * (35 + 11 * i), H / 2 + 20 + math.sin(a) * (18 + 6 * i), 7)
    pc.save("moments/all-lit.jpg", at=(W / 2, 96))
    pc = Pic(W, H)
    for (x, y, r, rot) in ((590, 290, 80, -20), (770, 250, 60, 30), (545, 430, 70, 10), (720, 425, 45, -40)):
        galaxy(pc, x, y, r, rot=rot)
    pc.save("moments/all-main.jpg", at=(W / 2, 96))

    # --- observation deck (Home after launch); the window is see-through so the galaxy shows ---
    # one big window: the lower half of an ellipse, at the size and place of the stand-in's window
    hole = Image.new("L", (W * S, H * S), 0)
    ImageDraw.Draw(hole).ellipse([(672 - 430) * S, -386 * S, (672 + 430) * S, 386 * S], fill=255)
    pc = Pic(W, H)
    pc.im.putalpha(Image.eval(hole, lambda v: 0 if v >= 128 else 255))   # see-through window
    pc.ellipse(672, 0, 430, 386, a0=0, a1=180)
    pc.line([(W / 2, 0), (W / 2, 386)])                        # the window's centre bar
    pc.save("observatory-room.png", mode="RGBA", at=(W / 2, 404))

    # --- rocket part pictures (pop-ups) ---
    parts = {
        "booster-engines": lambda p, w, h: [p.line([(x - 26, 120), (x + 26, 120), (x + 44, 260), (x - 44, 260)], closed=True) for x in (w / 2 - 110, w / 2, w / 2 + 110)],
        "booster-tanks": lambda p, w, h: (p.rect(w / 2 - 70, 90, w / 2 + 70, h - 40), p.line([(w / 2 - 70, h / 2), (w / 2 + 70, h / 2)])),
        "grid-fins-legs": lambda p, w, h: (p.rect(w / 2 - 90, 90, w / 2 + 90, h - 90), [p.line([(w / 2 - 90 + 45 * i, 90), (w / 2 - 90 + 45 * i, h - 90)]) for i in range(1, 4)], [p.line([(w / 2 - 90, 90 + (h - 180) * j / 4), (w / 2 + 90, 90 + (h - 180) * j / 4)]) for j in range(1, 4)]),
        "staging-ring": lambda p, w, h: (p.ellipse(w / 2, h / 2 - 40, 150, 34), p.ellipse(w / 2, h / 2 + 40, 150, 34, a0=0, a1=180), p.line([(w / 2 - 150, h / 2 - 40), (w / 2 - 150, h / 2 + 40)]), p.line([(w / 2 + 150, h / 2 - 40), (w / 2 + 150, h / 2 + 40)])),
        "vacuum-engines": lambda p, w, h: [p.line([(x - 20, 90), (x + 20, 90), (x + 70, 290), (x - 70, 290)], closed=True) for x in (w / 2 - 80, w / 2 + 80)],
        "upper-tanks": lambda p, w, h: (p.rect(w / 2 - 70, 90, w / 2 + 70, h - 40), p.line([(w / 2 - 70, h * 0.55), (w / 2 + 70, h * 0.55)])),
        "star-tracker-wheels": lambda p, w, h: (p.rect(w / 2 - 80, h / 2 - 50, w / 2 + 40, h / 2 + 50), p.ellipse(w / 2 + 80, h / 2, 40, 40)),
        "life-support": lambda p, w, h: (p.rect(w / 2 - 130, h / 2 - 40, w / 2 + 20, h / 2 + 130), p.rect(w / 2 + 50, h / 2 - 70, w / 2 + 110, h / 2 + 130)),
        "power-system": lambda p, w, h: (p.rect(w / 2 - 150, h / 2 - 60, w / 2 + 150, h / 2 + 60), p.line([(w / 2, h / 2 - 60), (w / 2, h / 2 + 60)])),
        "flight-computer": lambda p, w, h: (p.rect(w / 2 - 110, h / 2 - 80, w / 2 + 110, h / 2 + 80), p.rect(w / 2 - 80, h / 2 - 50, w / 2 + 80, h / 2 + 20)),
        "camera-spectrometer": lambda p, w, h: (p.rect(w / 2 - 120, h / 2 - 60, w / 2 + 40, h / 2 + 60), p.ellipse(w / 2 + 90, h / 2, 50, 50)),
        "gold-mirror": lambda p, w, h: (p.line([(w / 2 - 180, h / 2 - 40), (w / 2 + 140, h / 2 - 40), (w / 2 + 140, h / 2 + 40), (w / 2 - 180, h / 2 + 40)], closed=True), p.ellipse(w / 2 + 140, h / 2, 14, 40)),
        "radiation-shielding": lambda p, w, h: [p.ellipse(w / 2, h + 260, 260 + 30 * i, 420 + 30 * i, a0=235, a1=305) for i in range(3)],
        "window-shutters": lambda p, w, h: (p.line(rounded(w / 2 - 80, 110, w / 2 + 80, h - 30, 45), closed=True), p.line([(w / 2, 110), (w / 2, h - 30)]), p.line([(w / 2 - 80, (h + 80) / 2), (w / 2 + 80, (h + 80) / 2)])),
        "solar-dish": lambda p, w, h: [p.rect(w / 2 - 160 + 110 * i, h / 2 - 50, w / 2 - 70 + 110 * i, h / 2 + 50) for i in range(3)],
    }
    for name, fn in parts.items():
        f = os.path.join(ROOT, "rocket", "parts", name + ".png")
        w, h = Image.open(f).size
        pc = Pic(w, h, bg=BG, line_px=3)
        fn(pc, w, h)
        pc.label(size=round(w * 0.075))             # same size on screen: the pop-up scales by width
        pc.save(os.path.join("rocket", "parts", name + ".png"), label=False)

    # --- three artefacts that are factually wrong (pure black, the page blends black away) ---
    w, h = 418, 470
    lab = (w / 2, 372)                            # inside the close-up's round fade
    pc = Pic(w, h, bg=BLACK, line_px=3)          # Apollo 15 hammer and feather
    pc.rect(120, 120, 280, 150)
    pc.rect(188, 150, 212, 330)
    pc.line([(268, 335), (318, 100)])
    pc.ellipse(296, 200, 22, 92, rot=12)
    pc.save("artefacts/hammer-feather.png", at=lab)
    pc = Pic(w, h, bg=BLACK, line_px=3)          # Galileo's telescope: a long plain tube
    pc.line([(80, 320), (98, 338), (338, 118), (320, 100)], closed=True)
    pc.save("artefacts/galileo-telescope.png", at=lab)
    pc = Pic(w, h, bg=BLACK, line_px=3)          # Trieste's depth gauge: dial with no numbers
    pc.ellipse(w / 2, 215, 120, 120)
    pc.ellipse(w / 2, 215, 100, 100)
    pc.line([(w / 2, 215), (w / 2 + 60, 160)])
    pc.save("artefacts/depth-gauge.png", at=lab)
    pc = Pic(w, h, bg=BLACK, line_px=3)          # core skills: the silicon-28 sphere, a plain circle on a small stand
    pc.ellipse(w / 2, 200, 110, 110)
    pc.line([(w / 2 - 50, 330), (w / 2 + 50, 330)])
    pc.line([(w / 2 - 24, 330), (w / 2 - 14, 306)])
    pc.line([(w / 2 + 24, 330), (w / 2 + 14, 306)])
    pc.save("artefacts/silicon-sphere.png", at=lab)


if __name__ == "__main__":
    main()
