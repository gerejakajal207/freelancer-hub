import io
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT


def generate_invoice_pdf(invoice, client, user) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, rightMargin=20*mm, leftMargin=20*mm, topMargin=20*mm, bottomMargin=20*mm)

    INK  = colors.HexColor("#1a1714")
    GRAY = colors.HexColor("#8a847c")
    LINE = colors.HexColor("#e0dbd2")

    h1   = ParagraphStyle("h1",  fontSize=22, textColor=INK,  fontName="Helvetica-Bold")
    sm   = ParagraphStyle("sm",  fontSize=9,  textColor=GRAY, fontName="Helvetica", leading=14)
    smr  = ParagraphStyle("smr", fontSize=9,  textColor=GRAY, fontName="Helvetica", leading=14, alignment=TA_RIGHT)
    lbl  = ParagraphStyle("lbl", fontSize=8,  textColor=GRAY, fontName="Helvetica")
    bold = ParagraphStyle("bold",fontSize=11, textColor=INK,  fontName="Helvetica-Bold")

    story = []

    header = Table([
        [Paragraph("WorkLedger", h1), Paragraph(invoice.invoice_number, ParagraphStyle("n", fontSize=16, fontName="Helvetica-Bold", textColor=INK, alignment=TA_RIGHT))],
        [Paragraph(f"{user.first_name} {user.last_name}<br/>{user.email}", sm), Paragraph(f"Issued: {invoice.issue_date or '—'}<br/>Due: {invoice.due_date or '—'}", smr)],
    ], colWidths=[90*mm, 90*mm])
    header.setStyle(TableStyle([("VALIGN", (0,0), (-1,-1), "TOP")]))
    story += [header, HRFlowable(width="100%", thickness=1, color=LINE, spaceAfter=12)]

    story += [Paragraph("BILL TO", lbl), Spacer(1, 4), Paragraph(client.name, bold)]
    if client.email:    story.append(Paragraph(client.email, sm))
    if client.location: story.append(Paragraph(client.location, sm))
    story.append(Spacer(1, 16))

    rows = [["Description", "Qty", "Rate", "Amount"]]
    for item in invoice.items:
        rows.append([item.description, str(item.quantity), f"${item.rate:,.2f}", f"${item.amount:,.2f}"])

    t = Table(rows, colWidths=[100*mm, 20*mm, 30*mm, 30*mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,0), colors.HexColor("#f5f2ed")),
        ("FONTNAME",   (0,0), (-1,0), "Helvetica-Bold"),
        ("FONTNAME",   (0,1), (-1,-1), "Helvetica"),
        ("FONTSIZE",   (0,0), (-1,-1), 9),
        ("TEXTCOLOR",  (0,1), (-1,-1), INK),
        ("ALIGN",      (1,0), (-1,-1), "RIGHT"),
        ("TOPPADDING", (0,0), (-1,-1), 8),
        ("BOTTOMPADDING", (0,0), (-1,-1), 8),
        ("LINEBELOW",  (0,0), (-1,-1), 0.5, LINE),
        ("FONTNAME",   (-1,1), (-1,-1), "Helvetica-Bold"),
    ]))
    story += [t, Spacer(1, 12)]

    totals = [["Subtotal", f"${invoice.subtotal:,.2f}"]]
    if invoice.tax_pct:
        totals.append([f"Tax ({invoice.tax_pct}%)", f"${invoice.tax_amount:,.2f}"])
    totals.append(["Total Due", f"${invoice.total:,.2f}"])

    tt = Table(totals, colWidths=[140*mm, 40*mm])
    tt.setStyle(TableStyle([
        ("ALIGN",         (0,0),  (-1,-1), "RIGHT"),
        ("FONTNAME",      (0,0),  (-1,-2), "Helvetica"),
        ("TEXTCOLOR",     (0,0),  (-1,-2), GRAY),
        ("FONTNAME",      (0,-1), (-1,-1), "Helvetica-Bold"),
        ("FONTSIZE",      (0,-1), (-1,-1), 12),
        ("TEXTCOLOR",     (0,-1), (-1,-1), INK),
        ("LINEABOVE",     (0,-1), (-1,-1), 1, LINE),
        ("TOPPADDING",    (0,0),  (-1,-1), 5),
        ("BOTTOMPADDING", (0,0),  (-1,-1), 5),
    ]))
    story.append(tt)

    if invoice.notes:
        story += [Spacer(1,16), HRFlowable(width="100%", thickness=1, color=LINE, spaceAfter=8), Paragraph("Notes", lbl), Spacer(1,4), Paragraph(invoice.notes, sm)]

    doc.build(story)
    return buffer.getvalue()