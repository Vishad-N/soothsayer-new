"""
The AvantiQ stream: four building blocks pour into a forge (Build), come out as five
application ribbons, pass through one guarded aperture (Govern) and gather in a single
lens (Operate). Drawn twice from the same parts: left to right on wide screens, top to
bottom on phones. Motion is CSS and SMIL.
"""
import math

APPS = [
    ("Financial research", '<path d="M6 3h8l4 4v6M6 3v18h6M14 3v4h4M9 11h5M9 15h3"/><circle cx="16.5" cy="17" r="3"/><path d="M19 19.5l2.5 2.5"/>'),
    ("Customer support", '<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="13" width="4.5" height="6" rx="2"/><rect x="16.5" y="13" width="4.5" height="6" rx="2"/><path d="M19 19c0 2-2.5 3-6 3"/>'),
    ("Red-flag detection", '<path d="M5 22V3M5 4h11l-2.2 4L16 12H5"/>'),
    ("Production disruption", '<path d="M3 21V10l6 4v-4l6 4V5h5v16zM3 21h18"/><path d="M7 18h2M12 18h2M16.5 18h1.5"/>'),
    ("Dealership finance", '<path d="M4 16v-3.5l2.2-5A2 2 0 0 1 8 6.3h8a2 2 0 0 1 1.8 1.2l2.2 5V16zM4 16v2.5M20 16v2.5M4 12.5h16M7 14.5h2M15 14.5h2"/>'),
]
BLOCKS = [
    ("Agents", '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16h5M2.5 12v3M21.5 12v3"/>'),
    ("Tools", '<path d="M14.5 6.5a4 4 0 0 0-5.3 5L4 16.7 7.3 20l5.2-5.2a4 4 0 0 0 5-5.3L15 12l-3-3z"/>'),
    ("Prompts", '<path d="M4 5h16v11H10l-5 4v-4H4zM8 9.5h8M8 12.5h5"/>'),
    ("Workflows", '<rect x="3" y="4" width="6" height="5" rx="1.5"/><rect x="15" y="15" width="6" height="5" rx="1.5"/><circle cx="18" cy="6.5" r="2.5"/><path d="M9 6.5h6.5M18 9v6"/>'),
]
GUARDS = ["Approved models", "Scoped data", "Guardrails"]
METRICS = ["Runs", "Health", "Tokens", "Model cost"]


def icon(body, x, y, size=24, colour="#fafbf9", width=1.7):
    k = size / 24
    return (f'<g transform="translate({x - size / 2:.1f} {y - size / 2:.1f}) scale({k:.3f})" fill="none" stroke="{colour}" '
            f'stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round">{body}</g>')


def pill(x, y, text, size=14, cls="", w=None):
    w = w or len(text) * size * 0.56 + 28
    h = size * 2.1
    return (f'<g class="{cls}"><rect x="{x - w / 2:.1f}" y="{y - h / 2:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{h / 2:.1f}" class="s-pill"/>'
            f'<text x="{x}" y="{y + size * 0.36:.1f}" text-anchor="middle" font-size="{size}" font-weight="500" fill="#fafbf9">{text}</text></g>')


def spark(path_id, dur, begin, r=7, fill="spark"):
    return (f'<circle r="{r}" fill="url(#{fill})"><animateMotion dur="{dur}s" begin="-{begin:.2f}s" repeatCount="indefinite">'
            f'<mpath href="#{path_id}"/></animateMotion></circle>')


class Drawing:
    def __init__(self, tall):
        self.tall = tall
        self.k = "t" if tall else "w"
        if tall:
            self.box = (390, 1000)
            self.blocks = [(x, 46) for x in (52, 147, 243, 338)]
            self.forge = (195, 208)
            self.nodes = [(x, 378 if i % 2 == 0 else 408) for i, x in enumerate((46, 120, 195, 270, 344))]
            self.gate = (195, 560)
            self.pinch = [(195 + (i - 2) * 40, 560) for i in range(5)]
            self.lens = (195, 818)
        else:
            self.box = (1360, 620)
            self.blocks = [(76, y) for y in (116, 236, 372, 492)]
            self.forge = (306, 304)
            self.nodes = [(584, y) for y in (96, 200, 304, 408, 512)]
            self.gate = (866, 304)
            self.pinch = [(866, 304 + (i - 2) * 54) for i in range(5)]
            self.lens = (1176, 304)

    # a smooth cubic between two points that leaves and arrives along the direction of travel
    def ease(self, a, b):
        if self.tall:
            m = (a[1] + b[1]) / 2
            return f"C{a[0]:.0f} {m:.0f} {b[0]:.0f} {m:.0f} {b[0]:.0f} {b[1]:.0f}"
        m = (a[0] + b[0]) / 2
        return f"C{m:.0f} {a[1]:.0f} {m:.0f} {b[1]:.0f} {b[0]:.0f} {b[1]:.0f}"

    def off(self, p, n):
        """Shifts a point across the direction of travel."""
        return (p[0] + n, p[1]) if self.tall else (p[0], p[1] + n)

    def route(self, i, spread=0.0):
        """Application i: forge, its node, the aperture, the lens. `spread` fans the silk strands."""
        f, n, g, e = self.forge, self.off(self.nodes[i], spread), self.off(self.pinch[i], -spread * 0.5), self.lens
        return f"M{f[0]} {f[1]}" + self.ease(f, n) + self.ease(n, g) + self.ease(g, e)

    def defs(self):
        k, (w, h) = self.k, self.box
        axis = f'x1="0" y1="0" x2="0" y2="{h}"' if self.tall else f'x1="0" y1="0" x2="{w}" y2="0"'

        def radial(i, c, a, mid=0.0):
            return (f'<radialGradient id="{i}"><stop offset="0" stop-color="{c}" stop-opacity="{a}"/>'
                    f'<stop offset="{mid}" stop-color="{c}" stop-opacity="{a * 0.55}"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></radialGradient>')

        return (
            "<defs>"
            f'<linearGradient id="{k}-silk" gradientUnits="userSpaceOnUse" {axis}><stop offset="0.15" stop-color="#3fbfa2"/><stop offset="0.45" stop-color="#a6f0da"/><stop offset="0.68" stop-color="#e9f7a8"/><stop offset="0.9" stop-color="#ffcb05"/></linearGradient>'
            f'<linearGradient id="{k}-gold" gradientUnits="userSpaceOnUse" {axis}><stop offset="0.15" stop-color="#fff6c2"/><stop offset="0.55" stop-color="#ffe056"/><stop offset="1" stop-color="#ffb700"/></linearGradient>'
            '<linearGradient id="orb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bff5e5"/><stop offset="0.45" stop-color="#2f7d6d"/><stop offset="1" stop-color="#0a211c"/></linearGradient>'
            '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3ae"/><stop offset="0.5" stop-color="#ffcb05"/><stop offset="1" stop-color="#b98a00"/></linearGradient>'
            '<linearGradient id="glassfill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fe3cc" stop-opacity="0.42"/><stop offset="0.5" stop-color="#2f7d6d" stop-opacity="0.2"/><stop offset="1" stop-color="#0b241e" stop-opacity="0.85"/></linearGradient>'
            + radial("spark", "#fff8d0", 1, 0.35) + radial("mint", "#a6f0da", 0.9, 0.3) + radial("halo-g", "#ffcb05", 0.5, 0.4) + radial("halo-t", "#4ad3b4", 0.45, 0.4)
            + "</defs>"
        )

    def intake(self):
        """The four building blocks, pouring into the forge."""
        k, f, out = self.k, self.forge, ['<g class="s-intake">']
        for i, ((name, body), p) in enumerate(zip(BLOCKS, self.blocks)):
            start = (p[0], p[1] + 30) if self.tall else (p[0] + 34, p[1])
            path = f"M{start[0]} {start[1]}" + self.ease(start, f)
            pid = f"{k}-in-{i}"
            out.append(f'<path id="{pid}" d="{path}" fill="none" stroke="url(#{k}-silk)" stroke-opacity="0.35" stroke-width="1.4"/>')
            out.append(f'<path class="s-stream" d="{path}" fill="none" stroke="#a6f0da" stroke-width="2.4" stroke-linecap="round" style="animation-delay:-{i * 0.4}s"/>')
            out += [spark(pid, 2.8, i * 0.7 + j * 1.4, 8, "mint") for j in range(2)]
            r = 29 if self.tall else 33
            out.append(f'<g class="s-float" style="animation-delay:-{i * 1.3}s"><rect x="{p[0] - r}" y="{p[1] - r}" width="{r * 2}" height="{r * 2}" rx="19" fill="url(#glassfill)" stroke="#bff5e5" stroke-opacity="0.55"/>'
                       + icon(body, p[0], p[1], 34 if self.tall else 38) + "</g>")
            ty = p[1] + (50 if self.tall else 58)
            if self.tall:
                ty = p[1] - 38
            out.append(f'<text x="{p[0]}" y="{ty}" text-anchor="middle" font-size="{13 if self.tall else 15}" font-weight="500" fill="#cfe0da">{name}</text>')
        return "".join(out) + "</g>"

    def silk(self):
        k, out = self.k, []
        for i in range(5):
            main = self.route(i)
            pid = f"{k}-route-{i}"
            out.append(f'<g class="s-ribbon" data-app="{i}">')
            out.append(f'<path d="{main}" fill="none" stroke="url(#{k}-silk)" stroke-width="22" stroke-opacity="0.09" stroke-linecap="round"/>')
            # fine strands that breathe around the main line
            for j, n in enumerate((-15, -8, 8, 15)):
                out.append(f'<path class="s-strand" d="{self.route(i, n * (0.7 if self.tall else 1))}" fill="none" stroke="url(#{k}-silk)" stroke-width="0.9" style="animation-delay:-{(i + j) * 0.8}s"/>')
            out.append(f'<path id="{pid}" class="s-main" d="{main}" fill="none" stroke="url(#{k}-silk)" stroke-width="2.6"/>')
            out.append(f'<g class="s-hot"><path d="{main}" fill="none" stroke="url(#{k}-gold)" stroke-width="18" stroke-opacity="0.2" stroke-linecap="round"/>'
                       f'<path d="{main}" fill="none" stroke="url(#{k}-gold)" stroke-width="5" stroke-linecap="round"/>'
                       f'<path class="s-comet" d="{main}" pathLength="1000" fill="none" stroke="#fffdf0" stroke-width="5" stroke-linecap="round"/></g>')
            out += [spark(pid, 6, i * 0.9 + j * 2, 6) for j in range(3)]
            out.append("</g>")
        return "".join(out)

    def forge_art(self):
        x, y = self.forge
        r = 58 if self.tall else 76

        def hexagon(rad, turn=0):
            return "M" + "L".join(f"{x + rad * math.cos(math.radians(60 * i + turn)):.1f} {y + rad * math.sin(math.radians(60 * i + turn)):.1f}" for i in range(6)) + "Z"

        return (
            f'<g class="s-forge"><circle cx="{x}" cy="{y}" r="{r * 1.9}" fill="url(#halo-t)"/>'
            f'<g class="s-spin" style="transform-origin:{x}px {y}px"><path d="{hexagon(r * 1.18)}" fill="none" stroke="#a6f0da" stroke-opacity="0.5" stroke-dasharray="2 9" stroke-width="2"/></g>'
            f'<g class="s-spin back" style="transform-origin:{x}px {y}px"><path d="{hexagon(r, 30)}" fill="url(#glassfill)" stroke="#bff5e5" stroke-width="1.6" stroke-linejoin="round"/></g>'
            f'<g class="s-spin" style="transform-origin:{x}px {y}px;animation-duration:14s"><path d="{hexagon(r * 0.66)}" fill="#0d2a23" fill-opacity="0.85" stroke="#ffcb05" stroke-width="2" stroke-linejoin="round"/></g>'
            f'<circle class="s-beat" cx="{x}" cy="{y}" r="{r * 0.62}" fill="url(#halo-g)" style="transform-origin:{x}px {y}px"/>'
            f'<path class="s-beat" style="transform-origin:{x}px {y}px" d="M{x} {y - r * 0.34}C{x + 3} {y - 8} {x + 8} {y - 3} {x + r * 0.34} {y}C{x + 8} {y + 3} {x + 3} {y + 8} {x} {y + r * 0.34}C{x - 3} {y + 8} {x - 8} {y + 3} {x - r * 0.34} {y}C{x - 8} {y - 3} {x - 3} {y - 8} {x} {y - r * 0.34}Z" fill="url(#gold)"/>'
            "</g>"
        )

    def apps(self):
        out = []
        for i, ((name, body), (x, y)) in enumerate(zip(APPS, self.nodes)):
            r = 24 if self.tall else 27
            out.append(f'<g class="s-app" data-app="{i}">')
            if not self.tall:
                w = len(name) * 8.2 + 84
                out.append(f'<rect class="s-chip" x="{x - w / 2:.0f}" y="{y - 27}" width="{w:.0f}" height="54" rx="27"/>')
                cx = x - w / 2 + 27
                out.append(f'<circle class="s-badge" cx="{cx:.0f}" cy="{y}" r="21"/>' + icon(body, cx, y, 24))
                out.append(f'<text x="{cx + 33:.0f}" y="{y + 5}" font-size="15" font-weight="600" fill="#fafbf9">{name}</text>')
            else:
                out.append(f'<circle class="s-chip" cx="{x}" cy="{y}" r="{r}"/><circle class="s-badge" cx="{x}" cy="{y}" r="{r - 5}"/>' + icon(body, x, y, 22))
            out.append("</g>")
        if self.tall:
            for i, (name, _) in enumerate(APPS):
                out.append(pill(195, 458, name, 14, f"s-name\" data-app=\"{i}"))
        return "".join(out)

    def aperture(self):
        x, y = self.gate
        a, b = (178, 30) if self.tall else (36, 188)
        out = [f'<g class="s-gate"><ellipse cx="{x}" cy="{y}" rx="{a * 1.1}" ry="{b * 1.15}" fill="url(#halo-g)" opacity="0.35"/>',
               f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="url(#glassfill)" fill-opacity="0.5" stroke="url(#gold)" stroke-width="2.4"/>',
               f'<ellipse class="s-ringdash" cx="{x}" cy="{y}" rx="{a * (1.06 if self.tall else 1.45)}" ry="{b * (1.45 if self.tall else 1.06)}" fill="none" stroke="#ffcb05" stroke-opacity="0.65" stroke-dasharray="3 12" stroke-width="1.6"/>',
               f'<ellipse class="s-scan" cx="{x}" cy="{y}" rx="{a}" ry="{b}" pathLength="1000" fill="none" stroke="#fff6c2" stroke-width="5" stroke-linecap="round"/>']
        # what is not approved bounces off and fades
        if self.tall:
            bounces = [(f"M30 480Q60 530 70 538Q40 520 6 500", 0.0), (f"M360 486Q330 530 318 538Q352 522 386 506", 1.7)]
        else:
            bounces = [("M720 66Q812 110 842 142Q790 108 742 40", 0.0), ("M720 548Q812 502 842 468Q790 502 742 576", 1.7), ("M746 30Q830 90 854 122Q830 60 826 16", 3.1)]
        for path, begin in bounces:
            out.append(f'<g class="s-reject"><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#fafbf9" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
                       f'<animateMotion dur="3.6s" begin="-{begin}s" repeatCount="indefinite" path="{path}"/>'
                       f'<animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.2;0.65;1" dur="3.6s" begin="-{begin}s" repeatCount="indefinite"/></g>')
        # the shield at the head of the aperture
        sx, sy = (x, y + 52) if self.tall else (x, y - b - 4)
        out.append(f'<g transform="translate({sx} {sy})"><path d="M0 -22L19 -15V0C19 12 10 20 0 24C-10 20 -19 12 -19 0V-15Z" fill="url(#gold)" stroke="#fff6c2"/>'
                   '<path d="M-8 0l6 6 11-12" fill="none" stroke="#1b2b28" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>')
        if self.tall:
            for text, px in zip(GUARDS, (74, 202, 318)):
                out.append(pill(px, y + 98, text, 12.5, "s-guard"))
        else:
            for i, text in enumerate(GUARDS):
                out.append(pill(x + (i - 1) * 138, y + b + 66, text, 13.5, "s-guard"))
        return "".join(out) + "</g>"

    def lens_art(self):
        x, y = self.lens
        r = 82 if self.tall else 100
        out = [f'<g class="s-lens"><circle cx="{x}" cy="{y}" r="{r * 1.85}" fill="url(#halo-g)" opacity="0.7"/>',
               f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#orb)" stroke="#bff5e5" stroke-opacity="0.7" stroke-width="1.5"/>']
        # four concentric dials, one per measure
        for i, (share, dur) in enumerate(((72, 9), (86, 13), (55, 11), (38, 15))):
            rr = r - 12 - i * 11
            out.append(f'<circle cx="{x}" cy="{y}" r="{rr}" fill="none" stroke="#fafbf9" stroke-opacity="0.12" stroke-width="5"/>'
                       f'<circle class="s-spin{" back" if i % 2 else ""}" style="transform-origin:{x}px {y}px;animation-duration:{dur}s" cx="{x}" cy="{y}" r="{rr}" fill="none" stroke="url(#gold)" stroke-opacity="{1 - i * 0.17:.2f}" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="{share} 100"/>')
        out.append(f'<circle cx="{x}" cy="{y}" r="{r - 56}" fill="#0b241e"/>')
        for i, h in enumerate((12, 22, 16, 28)):
            out.append(f'<rect class="s-bar" x="{x - 19 + i * 11}" y="{y + 14 - h}" width="6" height="{h}" rx="3" fill="url(#gold)" style="animation-delay:-{i * 0.4}s"/>')
        out.append(f'<ellipse cx="{x - r * 0.3}" cy="{y - r * 0.58}" rx="{r * 0.42}" ry="{r * 0.17}" fill="#ffffff" opacity="0.2" transform="rotate(-24 {x - r * 0.3} {y - r * 0.58})"/>')
        if self.tall:
            for text, (px, py) in zip(METRICS, ((52, 738), (338, 738), (52, 898), (338, 898))):
                out.append(pill(px, py, text, 13, "s-metric", 92))
            out.append(f'<text x="{x}" y="{y + r + 38}" text-anchor="middle" font-size="15" font-weight="600" fill="#ffcb05">One view</text>')
        else:
            for text, (px, py) in zip(METRICS, ((x - 62, y - 146), (x + 94, y - 146), (x - 62, y + 146), (x + 94, y + 146))):
                out.append(pill(px, py, text, 14, "s-metric", 112))
            out.append(f'<text x="{x}" y="{y + r + 100}" text-anchor="middle" font-size="17" font-weight="600" fill="#ffcb05">One view</text>')
        return "".join(out) + "</g>"

    def svg(self):
        w, h = self.box
        top = -18 if self.tall else 0
        markup = (
            f'<svg class="s-art {"s-tall" if self.tall else "s-wide"}" viewBox="0 {top} {w} {h - top}" role="img" '
            'aria-label="Agents, tools, prompts and workflows flow into AvantiQ, come out as five agent applications, pass one set of guardrails and report into a single view">'
            + self.defs() + self.intake() + self.silk() + self.forge_art() + self.aperture() + self.apps() + self.lens_art()
            + "</svg>"
        )
        for name in ("orb", "gold", "glassfill", "spark", "mint", "halo-g", "halo-t"):
            markup = markup.replace(f'id="{name}"', f'id="{self.k}-u-{name}"').replace(f"url(#{name})", f"url(#{self.k}-u-{name})")
        return markup


def art():
    return Drawing(False).svg() + Drawing(True).svg()
