"""Generate favicons and the social share image from the existing Totherise logo.

Run from the project root:  python scripts/generate_assets.py
Requires Pillow. The source logo is public/totherise-logo.png (a 640x640 JPEG
with a black background); it is blended with "screen" so black drops out.
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
LOGO = PUBLIC / "totherise-logo.png"
PURPLE = (139, 92, 246)
PURPLE_LIGHT = (196, 181, 253)
PINK = (217, 70, 239)
WHITE = (255, 255, 255)
MUTED = (212, 212, 216)


def load_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    for candidate in (name, "segoeui.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


def add_glow(base: Image.Image, box, color, alpha=110, blur=120) -> Image.Image:
    glow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse(box, fill=(*color, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(blur))
    out = base.convert("RGBA")
    out.alpha_composite(glow)
    return out.convert("RGB")


def make_icon(size: int, out_name: str) -> None:
    bg_top, bg_bottom = (13, 8, 26), (5, 5, 8)
    base = Image.new("RGB", (size, size), bg_bottom)
    for y in range(size):
        t = y / max(1, size - 1)
        color = tuple(round(bg_top[i] + (bg_bottom[i] - bg_top[i]) * t) for i in range(3))
        ImageDraw.Draw(base).line([(0, y), (size, y)], fill=color)

    logo = Image.open(LOGO).convert("RGB")
    mark = logo.crop((76, 262, 230, 380))  # purple TR monogram only
    target_w = round(size * 0.78)
    target_h = round(mark.height * target_w / mark.width)
    mark = mark.resize((target_w, target_h), Image.Resampling.LANCZOS)

    layer = Image.new("RGB", (size, size), (0, 0, 0))
    layer.paste(mark, ((size - target_w) // 2, (size - target_h) // 2))
    icon = ImageChops.screen(base, layer)
    icon.save(PUBLIC / out_name, optimize=True)


def make_og() -> None:
    W, H = 1200, 630
    base = Image.new("RGB", (W, H), (5, 5, 8))
    for y in range(H):
        t = y / (H - 1)
        color = (
            round(7 + (5 - 7) * t),
            round(5 + (6 - 5) * t),
            round(15 + (12 - 15) * t),
        )
        ImageDraw.Draw(base).line([(0, y), (W, y)], fill=color)

    base = add_glow(base, (-180, -260, 520, 360), PURPLE, alpha=120, blur=140)
    base = add_glow(base, (760, 330, 1420, 900), PINK, alpha=90, blur=150)
    base = add_glow(base, (380, 520, 860, 900), PURPLE, alpha=70, blur=160)

    logo = Image.open(LOGO).convert("RGB")
    wordmark = logo.crop((58, 244, 584, 398))  # mark + TOTHERISE wordmark with margin
    target_w = 680
    target_h = round(wordmark.height * target_w / wordmark.width)
    wordmark = wordmark.resize((target_w, target_h), Image.Resampling.LANCZOS)

    layer = Image.new("RGB", (W, H), (0, 0, 0))
    layer.paste(wordmark, ((W - target_w) // 2, 112))
    base = ImageChops.screen(base, layer)

    draw = ImageDraw.Draw(base)
    accent = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    accent_draw = ImageDraw.Draw(accent)
    accent_draw.rounded_rectangle(((W - 76) // 2, 356, (W + 76) // 2, 362), radius=3, fill=(*PURPLE, 255))
    base = Image.alpha_composite(base.convert("RGBA"), accent).convert("RGB")
    draw = ImageDraw.Draw(base)

    tagline_font = load_font("segoeuib.ttf", 38)
    sub_font = load_font("segoeui.ttf", 27)
    url_font = load_font("segoeuib.ttf", 28)

    def center_text(y: int, text: str, font, fill) -> None:
        width = draw.textlength(text, font=font)
        draw.text(((W - width) / 2, y), text, font=font, fill=fill)

    center_text(392, "Websites. AI Automation. Digital Marketing.", tagline_font, WHITE)
    center_text(452, "Helping businesses grow online from Sikar, Rajasthan", sub_font, MUTED)
    center_text(548, "totherise.in", url_font, PURPLE_LIGHT)

    base.save(PUBLIC / "og-image.png", optimize=True)


if __name__ == "__main__":
    make_icon(16, "favicon-16x16.png")
    make_icon(32, "favicon-32x32.png")
    make_icon(48, "favicon-48x48.png")
    make_icon(180, "apple-touch-icon.png")
    make_icon(256, "favicon.ico")
    make_og()
    print("Generated favicons and og-image.png")
