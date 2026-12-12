"""
AvantiQ, option 2: a light mosaic of tiles. A Q assembles itself from building blocks, Build,
Govern and Operate each get a small live drawing, and the five reference applications run as
transit lines. Wording is the same as option 1.
"""
import base64
from pathlib import Path

DEEP, GREEN, GOLD, OFF, INK, MINT = "#1b3f39", "#28574f", "#ffcb05", "#fafbf9", "#1b2b28", "#d8e7e1"

Q = ["0111110", "1111111", "1100011", "1100011", "1100111", "1111111", "0111110", "0000011"]

APPS = [
    ("Financial research", ("Evidence collection", "Analysis", "Research report")),
    ("Customer support", ("Customer context", "Support reasoning", "Response")),
    ("Red-flag detection", ("Case inputs", "Risk analysis", "Findings")),
    ("Production disruption", ("Operational evidence", "Impact", "Response guidance")),
    ("Dealership finance", ("Business question", "Guarded data query", "Answer")),
]


def mosaic():
    out = ['<svg class="qb-q" viewBox="-14 -14 336 380" aria-hidden="true">']
    for r, row in enumerate(Q):
        for c, on in enumerate(row):
            if on == "1":
                tail = r == 7 or (r, c) == (4, 4)
                # each block flies in from its own direction
                dx, dy = (c - 3) * 38, (r - 3.5) * 38
                out.append(f'<rect class="qb-cell" x="{c * 44}" y="{r * 44}" width="40" height="40" rx="11" fill="{OFF if tail else DEEP}" '
                           f'style="--dx:{dx:.0f}px;--dy:{dy:.0f}px;--d:{(r + c) * 0.07:.2f}s;transform-origin:{c * 44 + 20}px {r * 44 + 20}px"/>')
    return "".join(out) + "</svg>"


def build_art():
    out = [f'<svg viewBox="0 0 360 210" aria-hidden="true"><rect x="8" y="16" width="144" height="178" rx="14" fill="{OFF}" stroke="{MINT}" stroke-width="2"/>']
    for i, y in enumerate((38, 76, 114)):
        out.append(f'<rect x="24" y="{y}" width="112" height="24" rx="7" fill="#fff" stroke="{MINT}" stroke-width="1.5"/>'
                   f'<rect class="qb-type" x="34" y="{y + 9}" width="{(76, 58, 88)[i]}" height="6" rx="3" fill="{GREEN}" style="animation-delay:{i * .5}s"/>')
    out.append(f'<rect class="qb-press" x="24" y="154" width="112" height="26" rx="13" fill="{GOLD}"/>')
    out.append(f'<path class="qb-dash" d="M162 105h34" stroke="{GREEN}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10" fill="none"/>')
    out.append(f'<path d="M208 34h42l10 12h82a8 8 0 018 8v6H208a0 0 0 010 0z" fill="{GOLD}"/><rect x="208" y="52" width="142" height="142" rx="12" fill="{DEEP}"/>')
    for i, (indent, w) in enumerate(((0, 70), (18, 76), (18, 60), (0, 52), (18, 84))):
        y = 70 + i * 24
        out.append(f'<g class="qb-file" style="animation-delay:{1.4 + i * .25}s"><rect x="{224 + indent}" y="{y}" width="12" height="14" rx="3" fill="{GOLD}"/>'
                   f'<rect x="{244 + indent}" y="{y + 4}" width="{w}" height="6" rx="3" fill="{MINT}"/></g>')
    return "".join(out) + "</svg>"


def govern_art():
    out = [f'<svg viewBox="0 0 360 210" aria-hidden="true">'
           f'<circle class="qb-orbit" cx="68" cy="105" r="62" fill="none" stroke="{GREEN}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 10" style="transform-origin:68px 105px"/>'
           f'<path d="M68 58l38 14v30c0 25-17 42-38 52-21-10-38-27-38-52V72z" fill="{DEEP}"/>'
           f'<path class="qb-check" d="M50 104l13 13 25-27" pathLength="100" fill="none" stroke="{GOLD}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>']
    for i, name in enumerate(("Approved models", "Scoped data", "Guardrails")):
        y = 40 + i * 50
        out.append(f'<rect x="146" y="{y}" width="208" height="40" rx="20" fill="{OFF}" stroke="{MINT}" stroke-width="1.5"/>'
                   f'<text x="162" y="{y + 25}" font-size="14" font-weight="600" fill="{INK}">{name}</text>'
                   f'<rect class="qb-track" x="302" y="{y + 10}" width="40" height="20" rx="10" style="animation-delay:{i * .5}s"/>'
                   f'<circle class="qb-knob" cx="312" cy="{y + 20}" r="7" fill="#fff" style="animation-delay:{i * .5}s"/>')
    return "".join(out) + "</svg>"


def operate_art():
    line = "M12 128C40 120 52 82 82 90S124 134 152 108 196 52 228 66 278 102 306 66 336 40 348 32"
    out = [f'<svg viewBox="0 0 360 210" aria-hidden="true"><defs><linearGradient id="qb-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GOLD}" stop-opacity=".55"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/></linearGradient></defs>']
    out += [f'<path d="M12 {y}H348" stroke="{MINT}" stroke-width="1.5"/>' for y in (40, 78, 116, 154)]
    out += [f'<rect class="qb-col" x="{20 + i * 28}" y="{154 - h}" width="14" height="{h}" rx="5" fill="{MINT}" style="animation-delay:-{i * .23:.2f}s"/>'
            for i, h in enumerate((28, 46, 36, 62, 40, 74, 52, 66, 46, 82, 60, 92))]
    out.append(f'<path d="{line}V154H12z" fill="url(#qb-area)"/><path class="qb-trace" d="{line}" pathLength="100" fill="none" stroke="{DEEP}" stroke-width="4" stroke-linecap="round"/>')
    out.append(f'<circle r="7" fill="{GOLD}" stroke="{DEEP}" stroke-width="3"><animateMotion dur="5s" repeatCount="indefinite" path="{line}"/></circle>')
    for text, x, w in (("Runs", 12, 62), ("Health", 82, 72), ("Tokens", 162, 76), ("Model cost", 246, 102)):
        out.append(f'<rect x="{x}" y="170" width="{w}" height="30" rx="15" fill="{DEEP}"/><text x="{x + w / 2}" y="190" text-anchor="middle" font-size="13.5" font-weight="600" fill="{OFF}">{text}</text>')
    return "".join(out) + "</svg>"


def lines():
    out = []
    for i, (name, steps) in enumerate(APPS):
        stops = "".join(f'<li style="--s:{j}">{s}</li>' for j, s in enumerate(steps))
        out.append(f'<div class="qb-route" style="--r:{i}"><h4>{name}</h4><ol>{stops}</ol></div>')
    return "".join(out)


def section(root):
    images = root / "public/images/solutions"
    logo = base64.b64encode((images / "avantiq-logo-reverse.svg").read_bytes()).decode()
    html = (Path(__file__).parent / "avantiq2.template.html").read_text(encoding="utf-8")
    for key, value in (("%%LOGO%%", "data:image/svg+xml;base64," + logo), ("%%MOSAIC%%", mosaic()), ("%%BUILD%%", build_art()),
                       ("%%GOVERN%%", govern_art()), ("%%OPERATE%%", operate_art()), ("%%LINES%%", lines())):
        html = html.replace(key, value)
    return html
