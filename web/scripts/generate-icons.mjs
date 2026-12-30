import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const iconsDir = path.resolve(__dirname, '..', 'public', 'icons');
fs.mkdirSync(iconsDir, { recursive: true });

const pyCode = `
import os, sys
from PIL import Image, ImageDraw

out_dir = sys.argv[1]
S = 1024
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Gradient rounded square background (#0d7c86 -> #084f5e)
grad = Image.new("RGBA", (S, S), (0, 0, 0, 0))
gdraw = ImageDraw.Draw(grad)
for y in range(S):
    t = y / (S - 1)
    r = int(13 * (1 - t) + 8 * t)
    g = int(124 * (1 - t) + 79 * t)
    b = int(134 * (1 - t) + 94 * t)
    gdraw.line([(0, y), (S, y)], fill=(r, g, b, 255))

mask = Image.new("L", (S, S), 0)
mdraw = ImageDraw.Draw(mask)
mdraw.rounded_rectangle([0, 0, S - 1, S - 1], radius=224, fill=255)
img.paste(grad, (0, 0), mask)

# Subtle outer orbit ring
draw.ellipse([120, 120, S - 120, S - 120], outline=(255, 255, 255, 42), width=14)

# Articulated musculoskeletal crest
white = (255, 255, 255, 255)
teal = (45, 212, 191, 255)
coral = (240, 108, 88, 255)
dark = (8, 79, 94, 255)

# Head
draw.ellipse([444, 168, 580, 304], fill=white)
# Spine
draw.line([(512, 328), (512, 552)], fill=white, width=52)
draw.ellipse([486, 302, 538, 354], fill=white)
draw.ellipse([486, 526, 538, 578], fill=white)

# Arms
def thick_poly(pts, w, color):
    for i in range(len(pts) - 1):
        draw.line([pts[i], pts[i+1]], fill=color, width=w)
    r = w // 2
    for px, py in pts:
        draw.ellipse([px - r, py - r, px + r, py + r], fill=color)

thick_poly([(512, 392), (372, 488), (308, 404)], 40, white)
thick_poly([(512, 392), (664, 464), (732, 380)], 40, white)

# Legs
thick_poly([(512, 552), (404, 700), (368, 840)], 44, white)
thick_poly([(512, 552), (624, 692), (696, 828)], 44, white)

# Muscle vector curve (coral)
draw.arc([390, 320, 620, 560], start=200, end=330, fill=coral, width=22)
draw.arc([370, 480, 630, 740], start=35, end=145, fill=coral, width=22)

# Force vector arrow
thick_poly([(708, 354), (808, 268)], 24, coral)
draw.polygon([(836, 244), (772, 256), (806, 302)], fill=coral)

# Joint nodes
def joint(cx, cy, r, fill):
    draw.ellipse([cx - r - 9, cy - r - 9, cx + r + 9, cy + r + 9], fill=dark)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill)

joint(512, 392, 26, teal)
joint(512, 552, 28, coral)
joint(404, 700, 22, teal)
joint(624, 692, 22, teal)

targets = [
    ("favicon-64.png", 64),
    ("apple-touch-icon.png", 180),
    ("icon-192.png", 192),
    ("icon-512.png", 512),
]
for fname, sz in targets:
    resized = img.resize((sz, sz), Image.Resampling.LANCZOS)
    resized.save(os.path.join(out_dir, fname), format="PNG", optimize=True)
    print(f"Generated {fname} ({sz}x{sz})")
`;

execFileSync('python3', ['-c', pyCode, iconsDir], { stdio: 'inherit' });
