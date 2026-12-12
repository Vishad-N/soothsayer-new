"""
The ArcFolios home section. All wording is from ARCFOLIOS in data/productPages.ts (the hero,
plus the six stage names and lines that label the drawing). Colours are the brand guidelines'.

The drawing: an idea travels along the arc through six stages while the folio in the middle
shows what happens at each one.
"""
import base64
import math
from pathlib import Path

CRIMSON, CHARCOAL, GREY, OFF, WHITE = "#a62646", "#2b2d30", "#a8a9ad", "#faf9f9", "#ffffff"

STAGES = [
    ("Capture", "A short guided conversation turns a spark into a structured first draft."),
    ("Compare", "Internal, external and strategy checks run in parallel, each returning findings with sources."),
    ("Synthesize", "One summary, a novelty verdict and scores for originality, internal overlap, strategy fit and timing."),
    ("Close the gaps", "The biggest gaps become targeted questions, each shown with its evidence."),
    ("Regenerate", "The answers produce a second draft. The contributor sees what changed and approves it."),
    ("Hand off", "The reviewer receives the full dossier, exported to Word and PowerPoint in your branding."),
]

CX, CY, R = 320, 330, 270


def node(i):
    a = math.radians(200 - 44 * i)
    return CX + R * math.cos(a), CY - R * math.sin(a)


def word(x, y, text, size=20, fill=CHARCOAL, anchor="middle", weight=600):
    return f'<text x="{x:.0f}" y="{y:.0f}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{fill}">{text}</text>'


def bar(x, y, w, fill="#dcdddf", h=9, cls="", delay=0.0):
    style = f' style="animation-delay:{delay}s"' if cls else ""
    return f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2}" fill="{fill}"{style}/>'


def tick(x, y, r=12, cls="", delay=0.0):
    return (f'<g class="{cls}" style="animation-delay:{delay}s;transform-origin:{x}px {y}px"><circle cx="{x}" cy="{y}" r="{r}" fill="url(#af-red)"/>'
            f'<path d="M{x - r * .45} {y}l{r * .32} {r * .32} {r * .58} {-r * .66}" fill="none" stroke="{WHITE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>')


# ---------------------------------------------------------------- the six scenes
# each is drawn inside the folio: x 178..462, y 270..486

def capture():
    out = ['<g class="af-pop">',
           f'<path d="M196 288h150a16 16 0 0116 16v30a16 16 0 01-16 16H222l-20 18v-18h-6a16 16 0 01-16-16v-30a16 16 0 0116-16z" fill="#eeeeef"/>']
    out += [f'<circle class="af-dot" cx="{234 + i * 24}" cy="319" r="7" fill="{CHARCOAL}" style="animation-delay:{i * .18}s"/>' for i in range(3)]
    out.append("</g>")
    out.append('<g class="af-pop" style="animation-delay:.35s"><path d="M278 382h166a16 16 0 0116 16v56a16 16 0 01-16 16h-6v18l-20-18H278a16 16 0 01-16-16v-56a16 16 0 0116-16z" fill="url(#af-red)"/>')
    out += [bar(282, 402 + i * 20, w, "#ffffff", 8, "af-write", .6 + i * .3) for i, w in enumerate((152, 128, 96))]
    out.append("</g>")
    return "".join(out)


def compare():
    icons = [
        '<path d="M-7 -10h9l5 5v15h-14zM2 -10v5h5M-4 1h8M-4 5h8"/>',
        '<circle r="10"/><path d="M-10 0h20M0 -10c6 6 6 14 0 20M0 -10c-6 6-6 14 0 20"/>',
        '<circle r="10"/><circle r="4.5"/><path d="M0 0l10-10M6 -10h4v4"/>',
    ]
    out = []
    for i, (name, icon) in enumerate(zip(("Internal", "External", "Strategy"), icons)):
        y = 300 + i * 66
        out.append(f'<g class="af-pop" style="animation-delay:{i * .12}s"><circle cx="206" cy="{y + 8}" r="24" fill="url(#af-red)"/>'
                   f'<g transform="translate(206 {y + 8})" fill="none" stroke="{WHITE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{icon}</g>'
                   + word(244, y + 4, name, 21, anchor="start")
                   + bar(244, y + 16, 208, "#e6e7e8") + bar(244, y + 16, 208, "url(#af-red)", 9, "af-load", i * .12) + "</g>")
    return "".join(out)


def synthesize():
    out = []
    for i, (name, share) in enumerate((("Originality", 82), ("Internal overlap", 34), ("Strategy fit", 71), ("Timing", 58))):
        x, y = 250 + (i % 2) * 140, 306 + (i // 2) * 108
        out.append(f'<g class="af-pop" style="animation-delay:{i * .12}s"><circle cx="{x}" cy="{y}" r="32" fill="none" stroke="#e6e7e8" stroke-width="10"/>'
                   f'<circle class="af-ring" cx="{x}" cy="{y}" r="32" fill="none" stroke="url(#af-red)" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="{share} 100" transform="rotate(-90 {x} {y})" style="animation-delay:{.2 + i * .15}s"/>'
                   f'<circle cx="{x}" cy="{y}" r="9" fill="{CHARCOAL}"/>' + word(x, y + 62, name, 17) + "</g>")
    return "".join(out)


def gaps():
    out = [f'<rect x="196" y="280" width="248" height="200" rx="14" fill="{OFF}" stroke="#dcdddf" stroke-width="2"/>',
           bar(218, 302, 148), bar(218, 322, 196)]
    for i, y in enumerate((346, 418)):
        out.append(f'<rect class="af-gap" x="214" y="{y}" width="176" height="44" rx="10" fill="#f6e9ec" stroke="{CRIMSON}" stroke-width="2" stroke-dasharray="7 6"/>')
        out.append(bar(228, y + 12, 112, "#d9a8b3", 7) + bar(228, y + 26, 136, "#d9a8b3", 7))
        out.append(f'<g class="af-bob" style="animation-delay:{i * .5}s;transform-origin:430px {y + 22}px"><circle cx="430" cy="{y + 22}" r="26" fill="url(#af-red)"/>' + word(430, y + 33, "?", 32, WHITE) + "</g>")
    out.append(bar(218, 400, 170))
    return "".join(out)


def regenerate():
    return (
        f'<g class="af-pop"><rect x="188" y="300" width="96" height="132" rx="12" fill="{OFF}" stroke="#c9cacd" stroke-width="2"/>'
        + "".join(bar(204, 322 + i * 22, w) for i, w in enumerate((64, 52, 62, 40))) + word(236, 464, "First draft", 17, "#6d6f73") + "</g>"
        + f'<g class="af-spin" style="transform-origin:320px 366px" fill="none" stroke="url(#af-red)" stroke-width="5" stroke-linecap="round"><path d="M300 366a20 20 0 0134-14M340 366a20 20 0 01-34 14"/><path d="M336 340v13h-13M304 392v-13h13"/></g>'
        + f'<g class="af-pop" style="animation-delay:.4s"><rect x="356" y="300" width="96" height="132" rx="12" fill="{WHITE}" stroke="{CHARCOAL}" stroke-width="2.5"/>'
        + bar(372, 322, 64, CHARCOAL) + bar(372, 344, 52, "url(#af-red)", 9, "af-write", .8) + bar(372, 366, 62, CHARCOAL) + bar(372, 388, 58, "url(#af-red)", 9, "af-write", 1.1)
        + word(404, 464, "Second draft", 17) + "</g>" + tick(452, 302, 17, "af-stamp", 1.4)
    )


def handoff():
    return (
        f'<g class="af-send"><path d="M188 330h40l10 12h56a8 8 0 018 8v66a8 8 0 01-8 8H188a8 8 0 01-8-8v-78a8 8 0 018-8z" fill="url(#af-ink)"/>'
        f'<rect x="196" y="354" width="90" height="56" rx="6" fill="{WHITE}"/>' + bar(206, 366, 68) + bar(206, 382, 52) + bar(206, 398, 60, "url(#af-red)", 6) + "</g>"
        + f'<path class="af-march" d="M318 378h46" stroke="{CRIMSON}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 11" fill="none"/>'
        + f'<g class="af-pop" style="animation-delay:.3s"><circle cx="418" cy="354" r="26" fill="url(#af-red)"/><path d="M374 430c0-30 20-46 44-46s44 16 44 46z" fill="url(#af-red)"/></g>'
        + tick(446, 334, 15, "af-stamp", 1.0)
        + "".join(f'<g class="af-pop" style="animation-delay:{.5 + i * .15}s"><rect x="{x}" y="442" width="{w}" height="36" rx="18" fill="{WHITE}" stroke="{CHARCOAL}" stroke-width="2"/>' + word(x + w / 2, 466, t, 17) + "</g>"
                  for i, (t, x, w) in enumerate((("Word", 194, 90), ("PowerPoint", 298, 142))))
    )


def drawing():
    x0, y0 = node(0)
    x5, y5 = node(5)
    arc = f"M{x0:.1f} {y0:.1f}A{R} {R} 0 1 1 {x5:.1f} {y5:.1f}"
    out = [
        '<svg class="af-art" viewBox="-60 0 760 560" role="img" aria-label="An idea moves along an arc through six stages: capture, compare, synthesize, close the gaps, regenerate and hand off">',
        '<defs>',
        f'<linearGradient id="af-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4536f"/><stop offset="0.55" stop-color="{CRIMSON}"/><stop offset="1" stop-color="#6f1128"/></linearGradient>',
        f'<linearGradient id="af-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55585d"/><stop offset="1" stop-color="{CHARCOAL}"/></linearGradient>',
        f'<linearGradient id="af-sweep" gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="590" y2="0"><stop offset="0" stop-color="#e0758c"/><stop offset="0.5" stop-color="{CRIMSON}"/><stop offset="1" stop-color="#6f1128"/></linearGradient>',
        f'<radialGradient id="af-blush"><stop offset="0" stop-color="{CRIMSON}" stop-opacity="0.2"/><stop offset="1" stop-color="{CRIMSON}" stop-opacity="0"/></radialGradient>',
        f'<radialGradient id="af-shade"><stop offset="0" stop-color="{CHARCOAL}" stop-opacity="0.22"/><stop offset="1" stop-color="{CHARCOAL}" stop-opacity="0"/></radialGradient>',
        f'<path id="af-path" d="{arc}"/>',
        '</defs>',
        f'<circle class="af-breathe" cx="{CX}" cy="{CY}" r="330" fill="url(#af-blush)" style="transform-origin:{CX}px {CY}px"/>',
        # concentric guide arcs, slowly turning
        f'<circle class="af-turn" cx="{CX}" cy="{CY}" r="{R + 26}" fill="none" stroke="{GREY}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="2 12" style="transform-origin:{CX}px {CY}px"/>',
        f'<circle class="af-turn back" cx="{CX}" cy="{CY}" r="{R - 30}" fill="none" stroke="{CRIMSON}" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="40 24 4 24" style="transform-origin:{CX}px {CY}px"/>',
        f'<use href="#af-path" fill="none" stroke="#e4e4e6" stroke-width="14" stroke-linecap="round"/>',
        f'<path class="af-progress" d="{arc}" pathLength="100" fill="none" stroke="url(#af-sweep)" stroke-width="14" stroke-linecap="round"/>',
    ]
    # ideas keep streaming along the arc
    out += [f'<circle r="3.5" fill="{WHITE}" opacity="0.9"><animateMotion dur="7s" begin="-{i * 1.4:.1f}s" repeatCount="indefinite"><mpath href="#af-path"/></animateMotion></circle>' for i in range(5)]
    # the folio: two sheets fanned behind the live one
    out += [
        '<ellipse cx="320" cy="528" rx="190" ry="22" fill="url(#af-shade)"/>',
        f'<g class="af-fan left"><rect x="164" y="194" width="312" height="310" rx="22" fill="url(#af-red)"/></g>',
        f'<g class="af-fan right"><rect x="164" y="194" width="312" height="310" rx="22" fill="url(#af-ink)"/></g>',
        f'<rect x="164" y="194" width="312" height="310" rx="22" fill="{WHITE}" stroke="#dcdddf" stroke-width="1.5"/>',
        '<rect x="296" y="208" width="48" height="6" rx="3" fill="url(#af-red)"/>',
    ]
    for i, scene in enumerate((capture, compare, synthesize, gaps, regenerate, handoff)):
        out.append(f'<g class="af-scene{" on" if i == 0 else ""}" data-stage="{i}">' + word(320, 250, STAGES[i][0], 27, weight=700) + scene() + "</g>")
    # the traveller sits on the arc and swings from station to station
    out.append(f'<g class="af-rider" style="transform-origin:{CX}px {CY}px"><circle class="af-breathe" cx="{CX}" cy="{CY - R}" r="34" fill="url(#af-blush)" style="transform-origin:{CX}px {CY - R}px"/></g>')
    for i, (name, _) in enumerate(STAGES):
        x, y = node(i)
        w = len(name) * 9.4 + 34
        ly = y + 46 if i in (0, 5) else y - 40
        out.append(f'<g class="af-node{" on" if i == 0 else ""}" data-stage="{i}">'
                   f'<circle class="af-halo" cx="{x:.1f}" cy="{y:.1f}" r="27" style="transform-origin:{x:.1f}px {y:.1f}px"/>'
                   f'<circle class="af-bead" cx="{x:.1f}" cy="{y:.1f}" r="18"/>'
                   f'<text class="af-num" x="{x:.1f}" y="{y + 6:.1f}" text-anchor="middle">{i + 1}</text>'
                   f'<g class="af-tag"><rect x="{x - w / 2:.0f}" y="{ly - 17:.0f}" width="{w:.0f}" height="32" rx="16"/><text x="{x:.0f}" y="{ly + 4:.0f}" text-anchor="middle">{name}</text></g></g>')
    return "".join(out) + "</svg>"


COUNTS = {
    6: '<path d="M8 46C24 4 72 4 88 46" fill="none" stroke="#a8a9ad" stroke-width="2"/>' + "".join(
        f'<circle class="c" cx="{x}" cy="{y}" r="6" style="animation-delay:{i * .2}s"/>' for i, (x, y) in enumerate(((8, 46), (18.5, 28), (36, 16.5), (60, 16.5), (77.5, 28), (88, 46)))),
    3: "".join(f'<path d="M8 {y}H70" stroke="#a8a9ad" stroke-width="5" stroke-linecap="round"/><circle class="c" cx="84" cy="{y}" r="7"/>' for y in (10, 28, 46)),
    4: "".join(f'<rect class="c" x="{x}" y="{y}" width="23" height="23" rx="6" style="animation-delay:{i * .3}s"/>' for i, (x, y) in enumerate(((22, 3), (50, 3), (22, 31), (50, 31)))),
}


def section(root):
    logo = base64.b64encode((root / "public/images/solutions/arcfolios-logo.svg").read_bytes()).decode()
    html = (Path(__file__).parent / "arcfolios.template.html").read_text(encoding="utf-8")
    tabs = "".join(f'<li><button type="button" aria-pressed="{str(i == 0).lower()}">{n}</button></li>' for i, (n, _) in enumerate(STAGES))
    lines = "".join(f'<p class="af-line{" on" if i == 0 else ""}">{t}</p>' for i, (_, t) in enumerate(STAGES))
    for key, value in (("%%LOGO%%", "data:image/svg+xml;base64," + logo), ("%%DRAWING%%", drawing()), ("%%TABS%%", tabs), ("%%LINES%%", lines),
                       ("%%C6%%", COUNTS[6]), ("%%C3%%", COUNTS[3]), ("%%C4%%", COUNTS[4])):
        html = html.replace(key, value)
    return html
