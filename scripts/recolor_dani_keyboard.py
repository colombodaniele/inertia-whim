"""Deterministically recolor only red keyboard pixels; preserve the original photo."""
from pathlib import Path
import colorsys
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'Pictures/optimized/IW_2026-10-24_Blue_Look_JR3A4500_V3.jpg'
OUTPUT = SOURCE.with_name(SOURCE.stem + '-keyboard-blue.webp')


def recolor():
    original = Image.open(SOURCE).convert('RGB')
    result = original.copy()
    # Restrict the color selection to the keyboard casing, below the hands.
    mask = Image.new('L', original.size)
    ImageDraw.Draw(mask).polygon([(0, 1140), (745, 1138), (820, 1150),
                                 (1000, 1200), (1000, 1320), (0, 1320)], fill=255)
    before, after, region = original.load(), result.load(), mask.load()
    changed = 0
    for y in range(1138, 1321):
        for x in range(original.width):
            if not region[x, y]:
                continue
            r, g, b = before[x, y]
            # Select reds by channel dominance; feather weak red edges smoothly.
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            strength = min(1.0, max(0.0, (r - g - 3) / 20)) if h < 0.12 or h > 0.8 else 0
            if not strength:
                continue
            target = colorsys.hsv_to_rgb(0.55, s * 0.7, v * 0.78)
            after[x, y] = tuple(round(c * (1 - strength) + t * 255 * strength)
                                for c, t in zip((r, g, b), target))
            changed += 1
    # Lossless output preserves every unselected pixel exactly after decoding.
    result.save(OUTPUT, format='WEBP', lossless=True, method=6)
    decoded = Image.open(OUTPUT).convert('RGB')
    assert decoded.tobytes() == result.tobytes(), 'Output must be lossless'
    assert changed > 1000, 'Keyboard selection must contain red pixels'
    for y in range(original.height):
        for x in range(original.width):
            if not region[x, y]:
                assert decoded.getpixel((x, y)) == before[x, y]
    print(f'PASS: {changed} selected keyboard pixels; outside mask unchanged; {OUTPUT.stat().st_size} bytes')


if __name__ == '__main__':
    recolor()
