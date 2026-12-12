"""
ArcFolios, option 2: a charcoal radar. One idea sits in the middle; a sweep searches the three
places ArcFolios checks and the findings light up, while the outer ring holds the four scores.
The example ideas are the page's own illustrative examples. Brand colours only.
"""
import base64
import math
from pathlib import Path

CRIMSON, CHARCOAL, GREY, OFF, WHITE = "#a62646", "#2b2d30", "#a8a9ad", "#faf9f9", "#ffffff"
SWEEP = 6.0  # seconds per turn

EXAMPLES = [
    ("Plant continuous improvement", "Add a vision check at the end of the line to catch missing fasteners.", "Finds whether another plant already trialed it and links the idea to quality targets."),
    ("Engineering and R&amp;D", "A lighter bracket design using a new alloy.", "Prior-art triage across research and patents, before engineering time is spent."),
    ("Warranty and quality", "Use warranty claim text to spot an emerging failure earlier.", "Surfaces existing quality analytics work and names the cost line the idea would move."),
    ("Duplicates across sites", "Two plants submit the same scheduling idea in the same month.", "Flags the overlap so the sites build one case together."),
]


def at(bearing, r):
    """A point at `bearing` degrees clockwise from twelve o'clock."""
    a = math.radians(bearing)
    return 300 + r * math.sin(a), 300 - r * math.cos(a)


def arc(a, b, r):
    (x0, y0), (x1, y1) = at(a, r), at(b, r)
    return f"M{x0:.1f} {y0:.1f}A{r} {r} 0 0 1 {x1:.1f} {y1:.1f}"


def radar():
    out = [
        '<svg class="rb-art" viewBox="0 0 600 600" role="img" aria-label="One idea in the centre, searched in three places at once: internal, external and strategy, and scored on originality, internal overlap, strategy fit and timing">',
        f'<defs><radialGradient id="rb-core"><stop offset="0" stop-color="{CRIMSON}" stop-opacity=".75"/><stop offset="1" stop-color="{CRIMSON}" stop-opacity="0"/></radialGradient>'
        f'<linearGradient id="rb-orb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4536f"/><stop offset=".6" stop-color="{CRIMSON}"/><stop offset="1" stop-color="#6f1128"/></linearGradient></defs>',
        '<circle cx="300" cy="300" r="270" fill="url(#rb-core)" opacity=".35"/>',
    ]
    out += [f'<circle cx="300" cy="300" r="{r}" fill="none" stroke="{GREY}" stroke-opacity="{o}" stroke-width="1.2"/>' for r, o in ((85, .45), (140, .3), (200, .45))]
    for b in (60, 180, 300):
        x, y = at(b, 200)
        out.append(f'<path d="M300 300L{x:.1f} {y:.1f}" stroke="{GREY}" stroke-opacity=".35" stroke-dasharray="3 7"/>')
    # the sweep: thin wedges of falling strength make a soft trail behind the leading edge
    out.append('<g class="rb-sweep">')
    for i in range(18):
        a, b = -4 * (i + 1), -4 * i
        (x0, y0), (x1, y1) = at(a, 200), at(b, 200)
        out.append(f'<path d="M300 300L{x0:.1f} {y0:.1f}A200 200 0 0 1 {x1:.1f} {y1:.1f}Z" fill="#d4536f" opacity="{0.5 * (1 - i / 18) ** 1.6:.3f}"/>')
    x, y = at(0, 200)
    out.append(f'<path d="M300 300L{x:.1f} {y:.1f}" stroke="{WHITE}" stroke-width="2.5" stroke-linecap="round"/></g>')
    # findings: each lights as the sweep crosses it
    out.append('<g class="rb-finds">')
    for bearing, r, size in ((22, 170, 8), (46, 112, 6), (324, 158, 7), (84, 176, 7), (112, 108, 9), (158, 162, 6), (208, 140, 8), (238, 178, 6), (280, 106, 7)):
        x, y = at(bearing, r)
        d = f"{bearing / 360 * SWEEP - SWEEP:.2f}s"
        out.append(f'<g class="rb-find" style="animation-delay:{d}"><path d="M300 300L{x:.1f} {y:.1f}" stroke="#d4536f" stroke-width="1.4"/>'
                   f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{size * 2.4}" fill="url(#rb-core)"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{size}" fill="{WHITE}"/></g>')
    out.append("</g>")
    for name, bearing in (("Internal", 0), ("External", 120), ("Strategy", 240)):
        x, y = at(bearing, 130 if bearing == 0 else 142)
        out.append(f'<rect x="{x - 60:.0f}" y="{y - 19:.0f}" width="120" height="38" rx="19" fill="{WHITE}"/>'
                   f'<text x="{x:.0f}" y="{y + 7:.0f}" text-anchor="middle" font-size="19" font-weight="700" fill="{CHARCOAL}">{name}</text>')
    # the four scores around the rim
    for i, share in enumerate((.82, .38, .70, .56)):
        a, b = i * 90 + 7, i * 90 + 83
        out.append(f'<path d="{arc(a, b, 232)}" fill="none" stroke="{GREY}" stroke-opacity=".28" stroke-width="14" stroke-linecap="round"/>'
                   f'<path class="rb-score" d="{arc(a, a + (b - a) * share, 232)}" pathLength="100" fill="none" stroke="url(#rb-orb)" stroke-width="14" stroke-linecap="round" style="animation-delay:{i * .35}s"/>')
    for name, x, y in (("Originality", 510, 62), ("Internal overlap", 492, 548), ("Strategy fit", 92, 548), ("Timing", 92, 62)):
        w = len(name) * 10.4 + 30
        out.append(f'<rect x="{x - w / 2:.0f}" y="{y - 20}" width="{w:.0f}" height="38" rx="8" fill="{CHARCOAL}" stroke="{GREY}" stroke-opacity=".6"/>'
                   f'<text x="{x}" y="{y + 6}" text-anchor="middle" font-size="18" font-weight="600" fill="{WHITE}">{name}</text>')
    out.append('<circle class="rb-ping" cx="300" cy="300" r="50" fill="none" stroke="#d4536f" stroke-width="2.5"/>'
               '<circle class="rb-ping" cx="300" cy="300" r="50" fill="none" stroke="#d4536f" stroke-width="2.5" style="animation-delay:-1.2s"/>'
               '<circle cx="300" cy="300" r="50" fill="url(#rb-orb)" stroke="#fff" stroke-width="3"/>'
               f'<text x="300" y="309" text-anchor="middle" font-size="26" font-weight="700" fill="{WHITE}">Idea</text>')
    return "".join(out) + "</svg>"


def section(root):
    logo = base64.b64encode((root / "public/images/solutions/arcfolios-logo-reverse.svg").read_bytes()).decode()
    html = (Path(__file__).parent / "arcfolios2.template.html").read_text(encoding="utf-8")
    tabs = "".join(f'<li><button type="button" aria-pressed="{str(i == 0).lower()}">{area}</button></li>' for i, (area, _, _) in enumerate(EXAMPLES))
    cases = "".join(f'<dl class="rb-case{" on" if i == 0 else ""}"><div><dt>Example idea</dt><dd class="rb-idea">{idea}</dd></div><div><dt>What ArcFolios adds</dt><dd>{adds}</dd></div></dl>'
                    for i, (_, idea, adds) in enumerate(EXAMPLES))
    for key, value in (("%%LOGO%%", "data:image/svg+xml;base64," + logo), ("%%RADAR%%", radar()), ("%%TABS%%", tabs), ("%%CASES%%", cases)):
        html = html.replace(key, value)
    return html
