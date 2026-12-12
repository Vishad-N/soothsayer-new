"""Assembles avantiq-section.html, the client review page: two options for the AvantiQ home
section (stream.*, avantiq2.*) and two for ArcFolios (arcfolios.*, arcfolios2.*), all inline."""
import base64
from pathlib import Path

from arcfolios import section as arcfolios
from arcfolios2 import section as arcfolios_2
from avantiq2 import section as avantiq_2
from stream import art

here = Path(__file__).parent
root = here / "../.."
logo = (root / "public/images/solutions/avantiq-logo-reverse.svg").read_bytes()

LABEL_CSS = ("<style>:root{--option-bg:#0b0c0d;--option-ink:#fafbf9}.option{display:flex;justify-content:center;padding:16px;background:var(--option-bg);color:var(--option-ink);"
             "font:600 15px/1.4 Inter,system-ui,Arial,sans-serif}</style>\n")


def label(text):
    """A black strip naming each option, so the client can say which one they mean."""
    return f'<p class="option">{text}</p>\n'


html = (here / "stream.template.html").read_text(encoding="utf-8")
html = html.replace("%%LOGO%%", "data:image/svg+xml;base64," + base64.b64encode(logo).decode())
html = html.replace("%%FIGURE%%", art())
html = html.replace("</head>", LABEL_CSS + "</head>")
html = html.replace('<section class="avq"', label("AvantiQ: option 1") + '<section class="avq"')
html = html.replace("%%ARCFOLIOS%%", label("AvantiQ: option 2") + avantiq_2(root)
                    + label("ArcFolios: option 1") + arcfolios(root)
                    + label("ArcFolios: option 2") + arcfolios_2(root))
(here / "avantiq-section.html").write_text(html, encoding="utf-8", newline="\n")
print("avantiq-section.html", len(html), "bytes")
