"""Generate the downloadable Spanish and English checklists (requires reportlab)."""
import json
import re
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / "src/components/client/lead-magnet.tsx").read_text()
items = re.findall(r'^  "(.*)",$', source, re.M)
assert len(items) == 10
dictionary = json.loads((ROOT / "src/i18n/en.json").read_text())
target = ROOT / "public/assets"
target.mkdir(parents=True, exist_ok=True)

for english in (False, True):
    filename = "automation-checklist-en.pdf" if english else "checklist-automatizacion.pdf"
    title = "10 signs your business needs automation" if english else "10 señales para revisar tu operación"
    subtitle = "Mark each situation that applies to your business." if english else "Marca cada situación que reconozcas en tu negocio."
    closing = ("Choose one checked item. Record its frequency, time spent and impact before deciding what to automate."
               if english else "Elige un punto marcado. Anota su frecuencia, el tiempo que consume y su impacto antes de decidir qué automatizar.")
    heading = ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=24, leading=29, textColor=colors.HexColor("#0b2d5b"), spaceAfter=18)
    body = ParagraphStyle("body", fontName="Helvetica", fontSize=11, leading=16, alignment=TA_LEFT, textColor=colors.HexColor("#253745"))
    story = [Paragraph("DATALINK TECH CORP", body), Spacer(1, 22), Paragraph(title, heading), Paragraph(subtitle, body), Spacer(1, 20)]
    rows = [["[  ]", Paragraph(dictionary[item] if english else item, body)] for item in items]
    table = Table(rows, colWidths=[32, 460])
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 10),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
        ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.HexColor("#ccd0cf")),
    ]))
    story += [table, Spacer(1, 24), Paragraph(closing, body), Spacer(1, 20), Paragraph("www.datalinkcorporation.com", body)]
    SimpleDocTemplate(str(target / filename), pagesize=(612, 792), rightMargin=60, leftMargin=60, topMargin=48, bottomMargin=42, title=title, author="DataLink Tech Corp").build(story)
