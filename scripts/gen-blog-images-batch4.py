"""
Featured images for the fourth batch of guides (16 Dec 2026): the two GST
articles written alongside the GST service page.

Reuses the drawing helpers and house style of gen-blog-images-batch2.py rather
than copying them, the same way batch 3 does, so the batches cannot drift
apart. Each image draws the thing its article is actually about:

  gst-returns    the monthly cycle on a calendar line, with the 20th marked,
                 the quarterly QRMP alternative beneath it with payment still
                 landing monthly, and a nil period drawn as an empty slot that
                 is still a filing
  gst-ecommerce  a seller, a platform and two buyers: one inside Gujarat, one
                 across the state line, with only the crossing one carrying
                 "from the first sale"

Neither image states a rate, a fee or a percentage. The articles deliberately
publish none, because none could be read from an official source on
16 Dec 2026, and an image is not a loophole for a figure the text will not
claim (master rule 13).

Run:  python3 scripts/gen-blog-images-batch4.py
"""

import importlib.util
import os

here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("batch2", os.path.join(here, "gen-blog-images-batch2.py"))
b2 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b2)

from PIL import ImageDraw  # noqa: E402

W, H, BLUE, WHITE, LABEL, SUB = b2.W, b2.H, b2.BLUE, b2.WHITE, b2.LABEL, b2.SUB
base, label, small, dot, blend, save, font = b2.base, b2.label, b2.small, b2.dot, b2.blend, b2.save, b2.font


def gst_returns():
    """Monthly above, quarterly below, and a nil period that is still a filing."""
    im = base()
    d = ImageDraw.Draw(im)
    x0, x1 = int(W * 0.08), int(W * 0.92)

    # Monthly: twelve periods, each a filing.
    y = int(H * 0.20)
    small(d, (x0, y - 36), "Monthly filer", fill=WHITE)
    d.line([(x0, y), (x1, y)], fill=blend(BLUE, 170), width=3)
    for i in range(12):
        x = x0 + int((x1 - x0) * i / 11)
        # The fourth period is drawn hollow: no sales, still a return.
        dot(d, x, y, 11, 235, outline=(i == 3))
    nx = x0 + int((x1 - x0) * 3 / 11)
    small(d, (nx, y + 26), "nil", fill=WHITE, anchor="ma")
    small(d, (nx, y + 26 + int(W / 52)), "still filed", fill=SUB, anchor="ma")
    small(d, (x1, y - 36), "GSTR-3B by the 20th", fill=LABEL, anchor="ra")

    # Quarterly: four returns, but payment still lands every month.
    y2 = int(H * 0.48)
    small(d, (x0, y2 - 36), "Quarterly filer (QRMP)", fill=WHITE)
    d.line([(x0, y2), (x1, y2)], fill=blend(BLUE, 130), width=3)
    for q in range(4):
        x = x0 + int((x1 - x0) * q / 3)
        dot(d, x, y2, 13, 220)
    # Payment ticks between the quarterly returns: the cycle that does not slow.
    for i in range(12):
        x = x0 + int((x1 - x0) * i / 11)
        if i % 3 != 0:
            d.line([(x, y2 + 20), (x, y2 + 36)], fill=blend(BLUE, 190), width=3)
    small(d, (x0, y2 + 46), "Four returns, tax still paid every month", fill=SUB)

    return label(
        im,
        "Every period, including the empty ones",
        "GST returns after registration: GSTR-1, GSTR-3B and nil returns",
    )


def gst_ecommerce():
    """Seller to platform to two buyers, one of them across the state line."""
    im = base()
    d = ImageDraw.Draw(im)

    sx, sy = int(W * 0.12), int(H * 0.34)
    px, py = int(W * 0.40), int(H * 0.34)

    # Seller and platform.
    d.rounded_rectangle([sx - 58, sy - 30, sx + 58, sy + 30], radius=10, outline=blend(BLUE, 210), width=3)
    small(d, (sx, sy), "Seller", fill=WHITE, anchor="mm")
    d.rounded_rectangle([px - 70, py - 34, px + 70, py + 34], radius=10, fill=blend(BLUE, 70), outline=blend(BLUE, 210), width=3)
    small(d, (px, py), "Platform", fill=WHITE, anchor="mm")
    d.line([(sx + 58, sy), (px - 70, py)], fill=blend(BLUE, 200), width=4)

    # The state line, dashed, the same device as the GST threshold image.
    lx = int(W * 0.68)
    for yy in range(int(H * 0.08), int(H * 0.62), 18):
        d.line([(lx, yy), (lx, yy + 9)], fill=blend(BLUE, 170), width=3)
    small(d, (lx - 14, int(H * 0.06)), "Gujarat", anchor="ra")
    small(d, (lx + 14, int(H * 0.06)), "Other state", anchor="la")

    # Within-state buyer: stays well left of the line, so neither the dot nor
    # its two labels can collide with the dashed border or with each other.
    bx1, by1 = int(W * 0.57), int(H * 0.16)
    d.line([(px + 70, py - 10), (bx1 - 14, by1 + 6)], fill=blend(BLUE, 150), width=3)
    dot(d, bx1, by1, 12, 190)
    small(d, (bx1 + 22, by1 - 10), "Buyer in Gujarat", fill=LABEL)
    small(d, (bx1 + 22, by1 + 12), "Threshold may still apply", fill=SUB)

    # Inter-state buyer: crosses the line, and carries the rule that overrides
    # the threshold. Drawn in white because it is the article's whole point.
    by2 = int(H * 0.52)
    d.line([(px + 70, py + 12), (lx + 86, by2)], fill=WHITE, width=4)
    d.polygon([(lx + 86, by2 - 11), (lx + 108, by2), (lx + 86, by2 + 11)], fill=WHITE)
    dot(d, lx + 150, by2, 12, 230)
    small(d, (lx + 24, by2 + 30), "Buyer in another state", fill=WHITE)
    small(d, (lx + 24, by2 + 30 + int(W / 52)), "Goods: register from the first sale", fill=SUB)

    return label(
        im,
        "The buyer's state decides it",
        "GST for e-commerce and marketplace sellers in Gujarat",
    )


if __name__ == "__main__":
    save(gst_returns(), "gst-returns-after-registration")
    save(gst_ecommerce(), "gst-ecommerce-marketplace-sellers")
