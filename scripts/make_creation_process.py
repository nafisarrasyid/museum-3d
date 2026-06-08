"""Render the website creation process flowchart (landscape, 8 stages snake)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import math
import random

# --------- Theme ---------
BG_TOP = (15, 19, 28)
BG_BOTTOM = (28, 22, 14)
CREAM = (245, 232, 199)
CREAM_DIM = (180, 168, 140)
CREAM_FAINT = (140, 128, 102)
GOLD = (196, 166, 98)
GOLD_BRIGHT = (228, 198, 122)
PEACH = (200, 135, 107)
ROSE = (192, 57, 43)
PURPLE = (167, 139, 250)
DARK_CARD = (32, 28, 24)
DARK_CARD_EDGE = (62, 52, 38)

W, H = 3300, 2350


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
F_FINAL  = load_font(["arialbd.ttf", "seguibl.ttf"], 56)


# --------- Background ---------
img = Image.new("RGBA", (W, H), BG_TOP + (255,))
draw = ImageDraw.Draw(img, "RGBA")

for y in range(H):
    t = y / H
    r = int(BG_TOP[0] * (1 - t) + BG_BOTTOM[0] * t)
    g = int(BG_TOP[1] * (1 - t) + BG_BOTTOM[1] * t)
    b = int(BG_TOP[2] * (1 - t) + BG_BOTTOM[2] * t)
    draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

random.seed(11)
for _ in range(420):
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
draw.text((W/2, title_y), "WEBSITE CREATION PROCESS", font=F_TITLE, fill=CREAM, anchor="mt")
draw.text((W/2, title_y + 120), "FROM CONCEPT TO LIVE SITE",
          font=F_SUBTTL, fill=GOLD, anchor="mt")
draw.line([(W/2 - 290, title_y + 185), (W/2 + 290, title_y + 185)], fill=GOLD, width=2)
draw.ellipse([W/2 - 7, title_y + 178, W/2 + 7, title_y + 192], fill=GOLD_BRIGHT)
draw.text((W/2, title_y + 220),
          "How this Taiwan museum experience was built — eight stages of work",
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


def horizontal_arrow_right(x0, x1, cy, color=GOLD, width=6):
    draw.line([(x0, cy), (x1 - 24, cy)], fill=color, width=width)
    ah = 18
    draw.polygon([(x1, cy), (x1 - ah*1.4, cy - ah), (x1 - ah*1.4, cy + ah)], fill=color)


def horizontal_arrow_left(x0, x1, cy, color=GOLD, width=6):
    # x0 is the right end, x1 is the left end (where the arrowhead points)
    draw.line([(x0, cy), (x1 + 24, cy)], fill=color, width=width)
    ah = 18
    draw.polygon([(x1, cy), (x1 + ah*1.4, cy - ah), (x1 + ah*1.4, cy + ah)], fill=color)


def step_badge(cx, cy, n, color=GOLD):
    r = 32
    draw.ellipse([cx - r - 5, cy - r - 5, cx + r + 5, cy + r + 5], outline=color, width=2)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    draw.text((cx, cy + 1), str(n), font=F_NUM, fill=(20, 16, 10), anchor="mm")


# --------- Custom mini icons ---------
def icon_lightbulb(cx, cy, color):
    draw.ellipse([cx-20, cy-22, cx+20, cy+14], outline=color, width=5)
    draw.rectangle([cx-10, cy+14, cx+10, cy+19], fill=color)
    draw.rectangle([cx-8, cy+19, cx+8, cy+24], fill=color)
    # filament
    draw.line([(cx-6, cy-2), (cx+6, cy-2)], fill=color, width=3)
    # rays
    for dx, dy in [(-30, -8), (-22, -22), (0, -32), (22, -22), (30, -8)]:
        nx, ny = dx*0.6, dy*0.6
        draw.line([(cx+nx, cy+ny), (cx+dx, cy+dy)], fill=color, width=3)


def icon_magnifier(cx, cy, color):
    r = 16
    draw.ellipse([cx-r-5, cy-r-5, cx+r-5, cy+r-5], outline=color, width=5)
    # handle
    draw.line([(cx+8, cy+8), (cx+24, cy+24)], fill=color, width=6)
    # inner glint
    draw.line([(cx-12, cy-10), (cx-2, cy-14)], fill=color, width=2)


def icon_palette(cx, cy, color):
    # palette outline
    draw.ellipse([cx-28, cy-20, cx+28, cy+20], outline=color, width=4)
    # paint dots
    spots = [(-14, -8), (0, -12), (12, -7), (-12, 8), (10, 8)]
    for dx, dy in spots:
        draw.ellipse([cx+dx-5, cy+dy-5, cx+dx+5, cy+dy+5], fill=color)
    # small brush stroke
    draw.line([(cx+22, cy+14), (cx+30, cy+22)], fill=color, width=4)


def icon_gear(cx, cy, color):
    r_outer = 24
    r_inner = 16
    teeth = 8
    pts = []
    for i in range(teeth * 2):
        ang = (i / (teeth * 2)) * 2 * math.pi
        r = r_outer if i % 2 == 0 else r_inner
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    draw.polygon(pts, fill=color)
    # center hole
    draw.ellipse([cx-8, cy-8, cx+8, cy+8], fill=DARK_CARD)
    draw.ellipse([cx-8, cy-8, cx+8, cy+8], outline=color, width=2)


def icon_database(cx, cy, color):
    # 3 stacked cylinder discs
    for i in range(3):
        y = cy - 20 + i * 14
        draw.ellipse([cx-22, y-6, cx+22, y+6], outline=color, width=4)
        if i < 2:
            draw.line([(cx-22, y), (cx-22, y+14)], fill=color, width=4)
            draw.line([(cx+22, y), (cx+22, y+14)], fill=color, width=4)


def icon_code(cx, cy, color):
    # < /> code symbol
    draw.line([(cx-16, cy-14), (cx-30, cy)], fill=color, width=5)
    draw.line([(cx-30, cy), (cx-16, cy+14)], fill=color, width=5)
    draw.line([(cx+16, cy-14), (cx+30, cy)], fill=color, width=5)
    draw.line([(cx+30, cy), (cx+16, cy+14)], fill=color, width=5)
    # slash in middle
    draw.line([(cx+8, cy+16), (cx-8, cy-16)], fill=color, width=4)


def icon_sparkle_big(cx, cy, color):
    # main 4-point star
    for dx, dy in [(0, -24), (0, 24), (-24, 0), (24, 0)]:
        draw.line([(cx, cy), (cx+dx, cy+dy)], fill=color, width=4)
    draw.ellipse([cx-5, cy-5, cx+5, cy+5], fill=color)
    # accent star top-right
    sx, sy = cx+22, cy-22
    for dx, dy in [(0, -10), (0, 10), (-10, 0), (10, 0)]:
        draw.line([(sx, sy), (sx+dx, sy+dy)], fill=color, width=2)
    draw.ellipse([sx-2, sy-2, sx+2, sy+2], fill=color)


def icon_rocket(cx, cy, color):
    # nose cone
    draw.polygon([(cx-12, cy-10), (cx, cy-28), (cx+12, cy-10)], fill=color)
    # body outline
    draw.rectangle([cx-12, cy-10, cx+12, cy+12], outline=color, width=4)
    # window
    draw.ellipse([cx-6, cy-4, cx+6, cy+8], fill=color)
    # fins
    draw.polygon([(cx-12, cy+2), (cx-22, cy+18), (cx-12, cy+12)], fill=color)
    draw.polygon([(cx+12, cy+2), (cx+22, cy+18), (cx+12, cy+12)], fill=color)
    # flames
    draw.polygon([(cx-7, cy+12), (cx, cy+24), (cx+7, cy+12)], fill=color)
    draw.polygon([(cx-3, cy+18), (cx, cy+28), (cx+3, cy+18)], fill=color)


# --------- Stage card ---------
def stage_card(x, y, step_num, icon_fn, title, body_lines,
               accent=GOLD, w=470, h=300):
    x0, y0, x1, y1 = x, y, x + w, y + h
    rounded_card((x0, y0, x1, y1), DARK_CARD, DARK_CARD_EDGE)
    draw.rounded_rectangle((x0, y0, x1, y0 + 8), radius=6, fill=accent)
    step_badge(x0 + 50, y0 + 50, step_num, accent)
    icon_cx = x0 + w/2
    icon_cy = y0 + 120
    draw.ellipse([icon_cx-48, icon_cy-48, icon_cx+48, icon_cy+48],
                 outline=accent, width=3)
    icon_fn(icon_cx, icon_cy, accent)
    draw.text((x0 + w/2, y0 + 198), title, font=F_STAGE, fill=CREAM, anchor="mm")
    for i, line in enumerate(body_lines):
        draw.text((x0 + 24, y0 + 232 + i*28), line, font=F_BODY, fill=CREAM_DIM, anchor="lt")
    return x0, y0, x1, y1


# --------- Stage definitions ---------
stage_defs = [
    (1, icon_lightbulb, "Idea & Concept",
     ["• Define purpose & target audience",
      "• Showcase Taiwan museums online",
      "• Goal: immersive multi-language site"], GOLD),
    (2, icon_magnifier, "Research & References",
     ["• Gather museum info & history",
      "• Collect photos & 3D references",
      "• Study artifact details & context"], GOLD),
    (3, icon_palette, "Design Direction",
     ["• Define mood: cinematic & warm",
      "• Palette: gold / cream / dark navy",
      "• Sketch layouts & UI flow"], GOLD_BRIGHT),
    (4, icon_gear, "Tech Stack & Setup",
     ["• React + Vite for fast SPA build",
      "• Three.js / R3F for 3D rendering",
      "• Tailwind + Framer Motion for UI"], GOLD_BRIGHT),
    (5, icon_database, "Data & 3D Assets",
     ["• Build museumData.js (artifacts)",
      "• Translations: EN / 中文 / ID",
      "• Prepare GLTF models for the scene"], GOLD),
    (6, icon_code, "Component Development",
     ["• Build pages: Home → Detail → Gallery",
      "• Wire navigation & view state",
      "• Integrate 3D viewer with controls"], GOLD),
    (7, icon_sparkle_big, "Polish & Animations",
     ["• Framer Motion page transitions",
      "• Particle field, mist, music player",
      "• Tune lighting, materials & feel"], GOLD_BRIGHT),
    (8, icon_rocket, "Test & Launch",
     ["• Responsive tweaks (mobile / desktop)",
      "• Performance & bug fixes",
      "• Build & deploy to production"], GOLD_BRIGHT),
]


# --------- Layout: 2-row snake (4 cards each) ---------
CARD_W = 480
CARD_H = 320
ARROW_GAP = 100

ROW1_TOTAL_W = CARD_W * 4 + ARROW_GAP * 3
ROW_START_X = (W - ROW1_TOTAL_W) / 2
ROW1_Y = title_y + 320
ROW2_Y = ROW1_Y + CARD_H + 280

card_rects = []
# Row 1: stages 1-4 left to right
for i in range(4):
    sx = ROW_START_X + i * (CARD_W + ARROW_GAP)
    n, icn, title, body, accent = stage_defs[i]
    rect = stage_card(sx, ROW1_Y, n, icn, title, body, accent=accent, w=CARD_W, h=CARD_H)
    card_rects.append(rect)

# Row 2: stages 5-8 right to left, starting from rightmost position
for i in range(4):
    # i=0 is stage 5 (rightmost), i=3 is stage 8 (leftmost)
    sx = ROW_START_X + (3 - i) * (CARD_W + ARROW_GAP)
    n, icn, title, body, accent = stage_defs[4 + i]
    rect = stage_card(sx, ROW2_Y, n, icn, title, body, accent=accent, w=CARD_W, h=CARD_H)
    card_rects.append(rect)

# Row 1 horizontal arrows: 1→2, 2→3, 3→4
for i in range(3):
    left = card_rects[i]
    right = card_rects[i + 1]
    cy = (left[1] + left[3]) / 2
    horizontal_arrow_right(left[2] + 8, right[0] - 4, cy, GOLD)

# Bend: end of row 1 (stage 4) → down → start of row 2 (stage 5, rightmost)
stage4 = card_rects[3]
stage5 = card_rects[4]
bend_x = (stage4[2] + stage5[2]) / 2  # average right edges (same x since aligned)
# Actually stage 4 and stage 5 have the SAME right edge (both at column 4 / rightmost)
bend_x = stage4[2] + 60   # to the right of both cards
y_top = (stage4[1] + stage4[3]) / 2  # mid of row 1
y_bot = (stage5[1] + stage5[3]) / 2  # mid of row 2

# horizontal from stage 4 right edge to bend column
draw.line([(stage4[2] + 8, y_top), (bend_x, y_top)], fill=GOLD, width=6)
# vertical from row 1 to row 2 along bend column
draw.line([(bend_x, y_top), (bend_x, y_bot)], fill=GOLD, width=6)
# horizontal from bend column back to stage 5 right edge (with arrow head pointing LEFT into stage 5)
draw.line([(bend_x, y_bot), (stage5[2] + 24, y_bot)], fill=GOLD, width=6)
ah = 18
draw.polygon([(stage5[2] + 8, y_bot),
              (stage5[2] + 8 + ah*1.4, y_bot - ah),
              (stage5[2] + 8 + ah*1.4, y_bot + ah)], fill=GOLD)

# Row 2 horizontal arrows: 5→6, 6→7, 7→8 (RIGHT to LEFT direction)
# In card_rects: indices 4=stage5 (right), 5=stage6, 6=stage7, 7=stage8 (left)
for i in range(3):
    right_card = card_rects[4 + i]      # the card on the right (source)
    left_card = card_rects[4 + i + 1]   # the card on the left (target with arrowhead)
    cy = (right_card[1] + right_card[3]) / 2
    horizontal_arrow_left(right_card[0] - 8, left_card[2] + 4, cy, GOLD)

# After stage 8 (leftmost in row 2), arrow continues DOWN-RIGHT to "live website" card
stage8 = card_rects[7]
launch_x_start = stage8[0] + (stage8[2] - stage8[0]) / 2  # center bottom of stage 8
launch_y_start = stage8[3]


# --------- Final "Live Website" card ---------
final_w = 1400
final_h = 220
final_x = (W - final_w) / 2
final_y = ROW2_Y + CARD_H + 200

# Draw connector from stage 8 bottom-mid down + right to final card top-mid
fx_mid = (final_x + final_x + final_w) / 2
draw.line([(launch_x_start, launch_y_start + 4),
           (launch_x_start, launch_y_start + 80)], fill=GOLD_BRIGHT, width=6)
draw.line([(launch_x_start, launch_y_start + 80),
           (fx_mid, launch_y_start + 80)], fill=GOLD_BRIGHT, width=6)
draw.line([(fx_mid, launch_y_start + 80),
           (fx_mid, final_y - 4)], fill=GOLD_BRIGHT, width=6)
ah = 22
draw.polygon([(fx_mid, final_y + 14),
              (fx_mid - ah, final_y + 14 - ah*1.4),
              (fx_mid + ah, final_y + 14 - ah*1.4)], fill=GOLD_BRIGHT)

# Final card with rich gradient-like style
rounded_card((final_x, final_y, final_x + final_w, final_y + final_h),
             (40, 32, 22), GOLD_BRIGHT, radius=24, edge_width=3, shadow=True)
# accent top
draw.rounded_rectangle((final_x, final_y, final_x + final_w, final_y + 10),
                       radius=8, fill=GOLD_BRIGHT)
# Decorative stars at corners
for sx_, sy_ in [(final_x + 60, final_y + 60),
                 (final_x + final_w - 60, final_y + 60)]:
    for dx, dy in [(0, -12), (0, 12), (-12, 0), (12, 0)]:
        draw.line([(sx_, sy_), (sx_+dx, sy_+dy)], fill=GOLD_BRIGHT, width=3)
    draw.ellipse([sx_-3, sy_-3, sx_+3, sy_+3], fill=GOLD_BRIGHT)

draw.text((fx_mid, final_y + 75), "THE LIVE WEBSITE",
          font=F_FINAL, fill=CREAM, anchor="mm")
draw.text((fx_mid, final_y + 145),
          "Interactive Taiwan museum experience  ·  3D viewers  ·  Multi-language UI  ·  Ambient audio",
          font=F_BODY, fill=GOLD_BRIGHT, anchor="mm")
draw.text((fx_mid, final_y + 185),
          "What visitors see and explore today",
          font=F_SMALL, fill=CREAM_DIM, anchor="mm")


# --------- Footer ---------
foot_y = final_y + final_h + 60
draw.text((W/2, foot_y),
          "From idea to deployment  ·  Each stage builds on the last",
          font=F_SMALL, fill=CREAM_DIM, anchor="mm")
draw.text((W/2, foot_y + 35),
          "NFU  ·  Taiwan Heritage  ·  Generated process diagram",
          font=F_SMALL, fill=GOLD, anchor="mm")

# Crop to content
final_h_total = int(foot_y + 80)
img = img.crop((0, 0, W, final_h_total))

out_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "website-creation-process.png"))
img.convert("RGB").save(out_path, "PNG", optimize=True)
print(f"Saved: {out_path}  ({img.size[0]}x{img.size[1]})")
