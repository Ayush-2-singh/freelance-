"""Generate /projects/campus.webp thumbnail matching the DOT portfolio's dark purple/pink style."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

W, H = 2930, 1636  # matches other project thumbs

# Base dark background
img = Image.new("RGB", (W, H), "#0a0a12")
draw = ImageDraw.Draw(img, "RGBA")

# Ambient gradient glows (purple -> pink, like the site)
def glow(cx, cy, radius, color, alpha):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    for r in range(radius, 0, -4):
        a = int(alpha * ((1 - r / radius) ** 1.4))
        ld.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(*color, a))
    return Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")

img = glow(W * 0.25, H * 0.3, 700, (168, 85, 247), 70)   # purple
img = glow(W * 0.75, H * 0.7, 700, (236, 72, 153), 60)   # pink
img = glow(W * 0.85, H * 0.2, 450, (59, 130, 246), 45)   # blue hint
draw = ImageDraw.Draw(img, "RGBA")

# Subtle grid pattern
for x in range(0, W, 90):
    draw.line([(x, 0), (x, H)], fill=(255, 255, 255, 10), width=2)
for y in range(0, H, 90):
    draw.line([(0, y), (W, y)], fill=(255, 255, 255, 10), width=2)

def font(size, bold=True):
    try:
        return ImageFont.truetype("/System/Library/Fonts/Supplemental/ArialBold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf", size)
    except Exception:
        return ImageFont.load_default()

def font_mono(size, bold=True):
    try:
        return ImageFont.truetype("/System/Library/Fonts/Supplemental/Courier New Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Courier New.ttf", size)
    except Exception:
        return ImageFont.load_default()

def rr(d, xy, radius, fill=None, outline=None, width=1):
    d.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)

# Card panel (like the site's glass project card)
panel = Image.new("RGBA", (W, H), (0, 0, 0, 0))
pd = ImageDraw.Draw(panel)
rr(pd, [430, 300, 2500, 1336], 46, fill=(255, 255, 255, 14), outline=(255, 255, 255, 40), width=3)
img = Image.alpha_composite(img.convert("RGBA"), panel).convert("RGB")
draw = ImageDraw.Draw(img, "RGBA")

# Tag chip
rr(draw, [560, 430, 560 + 360, 500], 34, fill=(168, 85, 247, 60), outline=(168, 85, 247, 160), width=3)
draw.text((600, 442), "COMMUNITY PLATFORM", font=font_mono(30), fill=(216, 180, 254, 255))

# Title
draw.text((556, 545), "Campus", font=font(140, True), fill=(255, 255, 255, 255))
draw.text((556, 695), "Connect", font=font(140, True), fill=(216, 180, 254, 255))

# Gradient underline
for i in range(900):
    t = i / 900
    r = int(168 + (236 - 168) * t)
    g = int(85 + (72 - 85) * t)
    b = int(247 + (153 - 247) * t)
    draw.rectangle([556 + i, 880, 556 + i + 1, 888], fill=(r, g, b, 255))

# Subtitle
draw.text((560, 920), "Every college. One community.", font=font(56, False), fill=(226, 232, 240, 230))

# Tech chips
chips = ["Next.js", "Supabase", "PostgreSQL"]
cx = 560
for chip in chips:
    w = int(draw.textlength(chip, font=font_mono(34))) + 80
    rr(draw, [cx, 1010, cx + w, 1080], 35, fill=(255, 255, 255, 18), outline=(255, 255, 255, 55), width=2)
    draw.text((cx + 40, 1022), chip, font=font_mono(34), fill=(226, 232, 240, 220))
    cx += w + 30

# Small phone-mockup motif (right side)
px, py, pw, ph = 1850, 470, 420, 800
rr(draw, [px, py, px + pw, py + ph], 40, fill=(15, 15, 25, 235), outline=(168, 85, 247, 120), width=3)
# phone header
rr(draw, [px + 30, py + 40, px + pw - 30, py + 110], 30, fill=(168, 85, 247, 70))
draw.ellipse([px + 55, py + 60, px + 95, py + 100], fill=(255, 255, 255, 235))
draw.text((px + 110, py + 62), "Global Pulse", font=font_mono(28), fill=(255, 255, 255, 235))
# feed cards
for i, (badge, tcol) in enumerate([
    ("HACKATHON", (236, 72, 153)),
    ("NOTES", (168, 85, 247)),
    ("DSA", (59, 130, 246)),
]):
    yy = py + 150 + i * 210
    rr(draw, [px + 30, yy, px + pw - 30, yy + 180], 24, fill=(255, 255, 255, 14), outline=(255, 255, 255, 35), width=2)
    rr(draw, [px + 60, yy + 28, px + 60 + 230, yy + 76], 24, fill=(*tcol, 70), outline=(*tcol, 180), width=2)
    draw.text((px + 84, yy + 36), badge, font=font_mono(26), fill=(255, 255, 255, 235))
    draw.text((px + 60, yy + 100), "Registrations open — 48h left!" if i == 0 else ("DBMS PYQs uploaded by a senior." if i == 1 else "Weekly contest #12 — win aura."), font=font(34, False), fill=(226, 232, 240, 230))

# Bottom gradient accent (like the site)
for y in range(H - 80, H):
    t = (y - (H - 80)) / 80
    a = int(120 * t)
    draw.rectangle([0, y, W, y + 1], fill=(168, 85, 247, a))

out = os.path.join(os.path.dirname(__file__), "..", "public", "projects", "campus.webp")
img.save(os.path.normpath(out), "WEBP", quality=82)
print("Saved:", os.path.normpath(out), os.path.getsize(os.path.normpath(out)) // 1024, "KB")
