"""Renders public/assets/og-card.png, the 1200x630 image social platforms show.

Social crawlers do not render SVG, so the site's logo.svg cannot be used as an
og:image. Re-run after changing the wordmark or brand colours:
    python3 scripts/make-og-image.py
"""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

BRAND = "#b84e30"
BRAND_SOFT = "#d4805c"
PAPER = "#f8f6f2"
INK = "#111111"
MUTED = "#5a5a5a"

fig = plt.figure(figsize=(12, 6.3), dpi=100)
fig.patch.set_facecolor(PAPER)
ax = fig.add_axes([0, 0, 1, 1])
ax.set_xlim(0, 12), ax.set_ylim(0, 6.3)
ax.axis("off")

# Faint constellation, matching the hero background.
rng = np.random.default_rng(7)
pts = rng.uniform([0, 0], [12, 6.3], (46, 2))
for i, a in enumerate(pts):
    for b in pts[i + 1:]:
        d = np.hypot(*(a - b))
        if d < 1.7:
            ax.plot(*zip(a, b), color=BRAND_SOFT, lw=0.6, alpha=0.16, zorder=1)
ax.scatter(*pts.T, s=7, color=BRAND_SOFT, alpha=0.4, zorder=2)

# Node-graph mark, the same shape as the site logo.
cx, cy, r = 2.15, 4.35, 0.62
ring = plt.Circle((cx, cy), r, facecolor=PAPER, edgecolor=BRAND, lw=3.2, zorder=3)
ax.add_patch(ring)
top = (cx, cy + 0.30)
mid = [(cx - 0.30, cy), (cx, cy), (cx + 0.30, cy)]
bot = [(cx - 0.16, cy - 0.30), (cx + 0.16, cy - 0.30)]
for m in mid:
    ax.plot(*zip(top, m), color=BRAND_SOFT, lw=2.2, zorder=4)
    for b in bot:
        ax.plot(*zip(m, b), color=BRAND_SOFT, lw=2.2, zorder=4)
for p in [top] + mid + bot:
    ax.add_patch(plt.Circle(p, 0.072, facecolor=PAPER, edgecolor=BRAND, lw=1.8, zorder=5))

ax.text(3.15, 4.18, "AIO GUIDE", color=BRAND, fontsize=68, fontweight="bold",
        family="DejaVu Sans", va="center", zorder=6)
ax.text(2.15, 2.72, "Lessons, worked derivations, and auto-graded practice",
        color=INK, fontsize=25, family="DejaVu Sans", zorder=6)
ax.text(2.15, 2.12, "for the USA AI Olympiad, from Round 1 through Camp.",
        color=INK, fontsize=25, family="DejaVu Sans", zorder=6)
ax.text(2.15, 1.20, "www.aioinitiative.com  ·  unofficial student guide",
        color=MUTED, fontsize=19, family="DejaVu Sans", zorder=6)

fig.savefig("public/assets/og-card.png", facecolor=PAPER)
print("wrote public/assets/og-card.png")
