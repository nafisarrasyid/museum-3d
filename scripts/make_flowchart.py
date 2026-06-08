"""Render an attractive landscape user-workflow flowchart for the NFU museum site."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import random

# --------- Theme ---------
BG_TOP = (15, 19, 28)
BG_BOTTOM = (28, 22, 14)
CREAM = (245, 232, 199)
CREAM_DIM = (180, 168, 140)
CREAM_FAINT = (140, 128, 102)
GOLD = (196, 166, 98)
GOLD_BRIGHT = (228, 198, 122)
ROSE = (192, 57, 43)
PURPLE = (167, 139, 250)
PEACH = (200, 135, 107)
DARK_CARD = (32, 28, 24)
DARK_CARD_EDGE = (62, 52, 38)

W, H = 3300, 1850


def load_font(names, size):
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except Exception:
            continue
    return ImageFont.load_default()


F_TITLE  = load_font(["arialbd.ttf", "seguibl.ttf"], 100)
F_SUBTTL = load_font(["arial.ttf", "segoeui.ttf"], 34)
F_STAGE  = load_font(["arialbd.ttf", "seguisb.ttf"], 36)
F_BODY   = load_font(["arial.ttf", "segoeui.ttf"], 24)
F_SMALL  = load_font(["arial.ttf", "segoeui.ttf"], 22)
F_TAG    = load_font(["arialbd.ttf", "seguisb.ttf"], 22)
F_NUM    = load_font(["arialbd.ttf", "seguibl.ttf"], 30)
F_LABEL  = load_font(["arialbd.ttf"], 20)


# --------- Background ---------
img = Image.new("RGBA", (W, H), BG_TOP + (255,))
draw = ImageDraw.Draw(img, "RGBA")

for y in range(H):
    t = y / H
    r = int(BG_TOP[0] * (1 - t) + BG_BOTTOM[0] * t)
    g = int(BG_TOP[1] * (1 - t) + BG_BOTTOM[1] * t)
    b = int(BG_TOP[2] * (1 - t) + BG_BOTTOM[2] * t)
    draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

random.seed(7)
for _ in range(380):
    x = random.randint(0, W)
    y = random.randint(0, H)
    a = random.randint(20, 110)
    s = random.choice([1, 1, 1, 2])
    draw.ellipse([x, y, x + s, y + s], fill=(255, 245, 220, a))

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for r, a in [(1300, 18), (900, 28), (560, 42), (320, 70)]:
    gd.ellipse([W/2 - r, -r/2, W/2 + r, r/2 + r/2], fill=(GOLD[0], GOLD[1], GOLD[2], a))
glow = glow.filter(ImageFilter.GaussianBlur(50))
img = Image.alpha_composite(img, glow)
draw = ImageDraw.Draw(img, "RGBA")


# --------- Header ---------
title_y = 60
draw.text((W/2, title_y), "USER WORKFLOW", font=F_TITLE, fill=CREAM, anchor="mt")
draw.text((W/2, title_y + 120), "TAIWAN  ·  MUSEUM  ·  EXPERIENCE",
          font=F_SUBTTL, fill=GOLD, anchor="mt")
draw.line([(W/2 - 260, title_y + 185), (W/2 + 260, title_y + 185)], fill=GOLD, width=2)
draw.ellipse([W/2 - 7, title_y + 178, W/2 + 7, title_y + 192], fill=GOLD_BRIGHT)
draw.text((W/2, title_y + 220),
          "How visitors journey through the immersive museum site",
          font=F_SMALL, fill=CREAM_DIM, anchor="mt")


# --------- Drawing primitives ---------
def rounded_card(xy, fill, edge, radius=22, edge_width=2, shadow=True):
    global img, draw
    x0, y0, x1, y1 = xy
    if shadow:
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        sd.rounded_rectangle([x0+8, y0+12, x1+8, y1+12], radius=radius, fill=(0, 0, 0, 140))
        blurred = sh.filter(ImageFilter.GaussianBlur(14))
        img = Image.alpha_composite(img, blurred)
        draw = ImageDraw.Draw(img, "RGBA")
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=edge, width=edge_width)


def horizontal_arrow(x0, x1, cy, color=GOLD, width=6):
    draw.line([(x0, cy), (x1 - 24, cy)], fill=color, width=width)
    ah = 18
    draw.polygon([(x1, cy), (x1 - ah*1.4, cy - ah), (x1 - ah*1.4, cy + ah)], fill=color)


def down_arrow_at(cx, tip_y, color=GOLD):
    ah = 16
    draw.polygon([(cx, tip_y),
                  (cx - ah, tip_y - ah*1.4),
                  (cx + ah, tip_y - ah*1.4)], fill=color)


def up_arrow_at(cx, tip_y, color=GOLD):
    ah = 16
    draw.polygon([(cx, tip_y),
                  (cx - ah, tip_y + ah*1.4),
                  (cx + ah, tip_y + ah*1.4)], fill=color)


def step_badge(cx, cy, n, color=GOLD):
    r = 32
    draw.ellipse([cx - r - 5, cy - r - 5, cx + r + 5, cy + r + 5], outline=color, width=2)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    draw.text((cx, cy + 1), str(n), font=F_NUM, fill=(20, 16, 10), anchor="mm")


# --------- Custom mini icons ---------
def icon_landing(cx, cy, color):
    r = 30
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=color, width=5)
    draw.ellipse([cx-r/2, cy-r, cx+r/2, cy+r], outline=color, width=4)
    draw.line([(cx-r+2, cy), (cx+r-2, cy)], fill=color, width=4)


def icon_info(cx, cy, color):
    r = 30
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=color, width=5)
    draw.ellipse([cx-5, cy-16, cx+5, cy-6], fill=color)
    draw.rounded_rectangle([cx-5, cy-2, cx+5, cy+18], radius=2, fill=color)


def icon_compass(cx, cy, color):
    r = 30
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=color, width=5)
    pts_outer = [(cx, cy-22), (cx+8, cy), (cx, cy+22), (cx-8, cy)]
    draw.polygon(pts_outer, outline=color, width=3)
    draw.polygon([(cx, cy-22), (cx+8, cy), (cx-8, cy)], fill=color)


def icon_building(cx, cy, color):
    draw.polygon([(cx-30, cy-6), (cx, cy-26), (cx+30, cy-6)], fill=color)
    draw.rectangle([cx-32, cy-8, cx+32, cy-2], fill=color)
    draw.rectangle([cx-22, cy-2, cx+22, cy+20], outline=color, width=4)
    draw.rectangle([cx-7, cy+6, cx+7, cy+20], fill=color)
    draw.rectangle([cx-28, cy+20, cx+28, cy+26], fill=color)
    draw.rectangle([cx-16, cy+4, cx-11, cy+10], fill=color)
    draw.rectangle([cx+11, cy+4, cx+16, cy+10], fill=color)


def icon_grid(cx, cy, color):
    s = 13
    g = 5
    for ix in range(2):
        for iy in range(2):
            x = cx - s - g/2 + ix*(s+g)
            y = cy - s - g/2 + iy*(s+g)
            draw.rounded_rectangle([x, y, x+s, y+s], radius=3, outline=color, width=4)


def icon_diamond(cx, cy, color):
    pts = [(cx, cy-26), (cx+26, cy-4), (cx, cy+26), (cx-26, cy-4)]
    draw.polygon(pts, outline=color, width=5)
    draw.line([(cx-26, cy-4), (cx+26, cy-4)], fill=color, width=3)
    draw.line([(cx, cy-26), (cx-13, cy-4)], fill=color, width=2)
    draw.line([(cx, cy-26), (cx+13, cy-4)], fill=color, width=2)
    draw.line([(cx-13, cy-4), (cx, cy+26)], fill=color, width=2)
    draw.line([(cx+13, cy-4), (cx, cy+26)], fill=color, width=2)


def icon_music(cx, cy, color):
    draw.ellipse([cx-12, cy+4, cx+2, cy+16], fill=color)
    draw.line([(cx+1, cy+10), (cx+1, cy-14)], fill=color, width=3)
    draw.line([(cx+1, cy-14), (cx+12, cy-8)], fill=color, width=3)


def icon_globe_small(cx, cy, color):
    r = 13
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=color, width=2)
    draw.ellipse([cx-r/2, cy-r, cx+r/2, cy+r], outline=color, width=1)
    draw.line([(cx-r, cy), (cx+r, cy)], fill=color, width=1)


def icon_sparkle(cx, cy, color):
    for dx, dy in [(0, -14), (0, 14), (-14, 0), (14, 0)]:
        draw.line([(cx, cy), (cx+dx, cy+dy)], fill=color, width=2)
    draw.ellipse([cx-3, cy-3, cx+3, cy+3], fill=color)


# --------- Stage card (landscape: vertical layout inside) ---------
def stage_card(x, y, step_num, icon_fn, title, body_lines,
               accent=GOLD, w=470, h=290):
    x0, y0, x1, y1 = x, y, x + w, y + h
    rounded_card((x0, y0, x1, y1), DARK_CARD, DARK_CARD_EDGE)
    draw.rounded_rectangle((x0, y0, x1, y0 + 8), radius=6, fill=accent)
    step_badge(x0 + 50, y0 + 50, step_num, accent)
    icon_cx = x0 + w/2
    icon_cy = y0 + 115
    draw.ellipse([icon_cx-46, icon_cy-46, icon_cx+46, icon_cy+46],
                 outline=accent, width=3)
    icon_fn(icon_cx, icon_cy, accent)
    draw.text((x0 + w/2, y0 + 188), title, font=F_STAGE, fill=CREAM, anchor="mm")
    for i, line in enumerate(body_lines):
        draw.text((x0 + 24, y0 + 222 + i*28), line, font=F_BODY, fill=CREAM_DIM, anchor="lt")
    return x0, y0, x1, y1


# --------- Stages: single horizontal row ---------
CARD_W = 470
CARD_H = 290
ARROW_GAP = 100
STAGE_Y = title_y + 320

TOTAL_W = CARD_W * 6 + ARROW_GAP * 5
START_X = (W - TOTAL_W) / 2

stage_x = [START_X + i * (CARD_W + ARROW_GAP) for i in range(6)]

stage_defs = [
    (1, icon_landing, "Landing — Welcome",
     ["• Cinematic hero introduction",
      "• Choose language (EN / 中文 / ID)",
      "• Ambient music starts on user gesture"], GOLD),
    (2, icon_info, "Discover Taiwan",
     ["• Scroll to the Taiwan context section",
      "• History, geography & museum culture",
      "• Sets the scene for the journey"], GOLD),
    (3, icon_compass, "Explore — Choose a Museum",
     ["• Gallery of three museums with city icons",
      "• Click a card to enter its detail view",
      "• Branches into one of three paths"], GOLD_BRIGHT),
    (4, icon_building, "Museum Detail — 3D Building",
     ["• Museum building rotates 360° (GLTF)",
      "• History, tagline & artifact count",
      "• \"View Collection\" continues forward"], GOLD_BRIGHT),
    (5, icon_grid, "Collection Gallery",
     ["• Grid of artifact cards (selected museum)",
      "• Hover to preview, click to open detail",
      "• Back returns to museum detail"], GOLD),
    (6, icon_diamond, "Artifact Detail — 3D Model",
     ["• 3D artifact model (GLTF) rotate & zoom",
      "• Quick facts, long description, photos",
      "• Back navigates to gallery / detail / home"], GOLD_BRIGHT),
]

card_rects = []
for i, (n, icn, title, body, accent) in enumerate(stage_defs):
    rect = stage_card(stage_x[i], STAGE_Y, n, icn, title, body,
                      accent=accent, w=CARD_W, h=CARD_H)
    card_rects.append(rect)

# Horizontal arrows: 1→2, 2→3 (on the left), 4→5, 5→6 (on the right)
def arrow_between(left_idx, right_idx):
    left = card_rects[left_idx]
    right = card_rects[right_idx]
    cy = (left[1] + left[3]) / 2
    horizontal_arrow(left[2] + 8, right[0] - 4, cy, GOLD)

arrow_between(0, 1)
arrow_between(1, 2)
arrow_between(3, 4)
arrow_between(4, 5)


# --------- Branching: stage 3 → 3 museums → stage 4 (clean U routing) ---------
stage3_rect = card_rects[2]
stage4_rect = card_rects[3]
stage3_cx = (stage3_rect[0] + stage3_rect[2]) / 2
stage3_bot_y = stage3_rect[3]
stage4_cx = (stage4_rect[0] + stage4_rect[2]) / 2
stage4_top_y = stage4_rect[1]

# Museum cards: 3 cards centered horizontally, below the stage row
M_W = 460
M_H = 280
M_GAP = 50
total_m_w = M_W * 3 + M_GAP * 2
m_start_x = (W - total_m_w) / 2
M_Y = STAGE_Y + CARD_H + 200
museum_centers_x = [m_start_x + i*(M_W + M_GAP) + M_W/2 for i in range(3)]

museums = [
    ("Southern Branch",  "Palace of treasures",   PEACH,  icon_building),
    ("Yunlin Puppet",    "Budaixi heritage",      ROSE,   icon_building),
]

# Trunk Y positions (bus lines that hold the branching)
trunk_top_y = M_Y - 80
trunk_bot_y = M_Y + M_H + 80

# Trunk extends from leftmost relevant point to rightmost
trunk_left_x  = min(museum_centers_x[0],  stage3_cx, stage4_cx)
trunk_right_x = max(museum_centers_x[-1], stage3_cx, stage4_cx)

# 1) Stage 3 bottom-mid → DOWN to trunk_top
draw.line([(stage3_cx, stage3_bot_y + 4),
           (stage3_cx, trunk_top_y)], fill=GOLD, width=6)

# 2) Trunk_top horizontal
draw.line([(trunk_left_x, trunk_top_y),
           (trunk_right_x, trunk_top_y)], fill=GOLD, width=6)

# 3) From trunk_top, three vertical arrows DOWN into each museum top
for cx in museum_centers_x:
    draw.line([(cx, trunk_top_y), (cx, M_Y - 6)], fill=GOLD, width=5)
    down_arrow_at(cx, M_Y + 4, GOLD)

# Draw museum cards (after arrows, so card edges sit on top of arrow tail)
for i, (name, desc, color, icn) in enumerate(museums):
    mx = m_start_x + i * (M_W + M_GAP)
    my = M_Y
    rounded_card((mx, my, mx + M_W, my + M_H), DARK_CARD, color, edge_width=2)
    draw.rounded_rectangle((mx, my, mx + M_W, my + 6), radius=6, fill=color)

    icn_cx = mx + M_W / 2
    icn_cy = my + 80
    draw.ellipse([icn_cx-44, icn_cy-44, icn_cx+44, icn_cy+44],
                 outline=color, width=3)
    icn(icn_cx, icn_cy, color)

    draw.text((mx + M_W/2, my + 158), name, font=F_STAGE, fill=CREAM, anchor="mm")
    draw.text((mx + M_W/2, my + 198), desc, font=F_BODY, fill=CREAM_DIM, anchor="mm")

    chip_w, chip_h = 200, 38
    chip_x0 = mx + M_W/2 - chip_w/2
    chip_y0 = my + 225
    draw.rounded_rectangle((chip_x0, chip_y0, chip_x0 + chip_w, chip_y0 + chip_h),
                           radius=19,
                           fill=(color[0], color[1], color[2], 50),
                           outline=color, width=1)
    draw.text((mx + M_W/2, chip_y0 + chip_h/2 + 1), "VIEW MUSEUM",
              font=F_TAG, fill=color, anchor="mm")

# 4) From each museum bottom → DOWN to trunk_bot (no arrowhead — just feeders)
for cx in museum_centers_x:
    draw.line([(cx, M_Y + M_H + 6), (cx, trunk_bot_y)], fill=GOLD, width=5)

# 5) Trunk_bot horizontal
draw.line([(trunk_left_x, trunk_bot_y),
           (trunk_right_x, trunk_bot_y)], fill=GOLD, width=6)

# 6) Trunk_bot → stage 4 top-mid (UP arrow)
draw.line([(stage4_cx, trunk_bot_y),
           (stage4_cx, stage4_top_y - 4)], fill=GOLD, width=6)
up_arrow_at(stage4_cx, stage4_top_y - 14, GOLD)


# --------- Branching labels ---------
draw.text((W/2, trunk_top_y - 26),
          "Choose one of the three museums",
          font=F_TAG, fill=GOLD_BRIGHT, anchor="mm")
draw.text((W/2, trunk_bot_y + 26),
          "Continue into the chosen museum's 3D space",
          font=F_TAG, fill=GOLD_BRIGHT, anchor="mm")


# --------- Always-on controls strip ---------
legend_y = M_Y + M_H + 200
legend_h = 140
legend_x0 = 200
legend_x1 = W - 200
rounded_card((legend_x0, legend_y, legend_x1, legend_y + legend_h),
             (24, 20, 16), GOLD, radius=18, edge_width=1, shadow=True)
draw.text((legend_x0 + 30, legend_y + 22), "ALWAYS-ON CONTROLS",
          font=F_TAG, fill=GOLD, anchor="lt")

items = [
    (icon_music,        "Music Player",  "ambient soundtrack"),
    (icon_globe_small,  "Language",      "EN  /  中文  /  ID"),
    (icon_sparkle,      "Particles",     "ambient field"),
]
strip_y = legend_y + 95
slot_w = (legend_x1 - legend_x0) / 3
for i, (icn, label, sub) in enumerate(items):
    cx = legend_x0 + slot_w * i + 90
    icn(cx, strip_y, GOLD)
    draw.text((cx + 30, strip_y - 16), label, font=F_LABEL, fill=CREAM, anchor="lt")
    draw.text((cx + 30, strip_y + 8), sub, font=F_SMALL, fill=CREAM_FAINT, anchor="lt")

# Footer
draw.text((W/2, legend_y + legend_h + 50),
          "End of journey  ·  User can navigate back at any step",
          font=F_SMALL, fill=CREAM_DIM, anchor="mm")
draw.text((W/2, legend_y + legend_h + 85),
          "NFU  ·  Taiwan Heritage  ·  Generated workflow diagram",
          font=F_SMALL, fill=GOLD, anchor="mm")

# Crop to content
final_h = int(legend_y + legend_h + 130)
img = img.crop((0, 0, W, final_h))

out_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "user-flow-chart.png"))
img.convert("RGB").save(out_path, "PNG", optimize=True)
print(f"Saved: {out_path}  ({img.size[0]}x{img.size[1]})")
