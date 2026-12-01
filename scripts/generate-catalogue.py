#!/usr/bin/env python3
"""Generate the downloadable catalogue. Requires ReportLab and Pillow."""

from io import BytesIO
import json
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "sk-medical-equipment-catalogue.pdf"
PAGE_W, PAGE_H = A4
MARGIN = 39
GUTTER = 14
CARD_W = (PAGE_W - 2 * MARGIN - GUTTER) / 2
CARD_PAD = 12
CONTENT_W = CARD_W - 2 * CARD_PAD
PHOTO_H = 115
TOP = 78
BOTTOM = PAGE_H - 58

INK = colors.HexColor("#0C5776")
TEXT = colors.HexColor("#293F4A")
MUTED = colors.HexColor("#465F6B")
CYAN = colors.HexColor("#2D99AE")
PALE = colors.HexColor("#EEF9FA")
LINE = colors.HexColor("#CFDFE4")

TITLE = ParagraphStyle("product", fontName="Helvetica-Bold", fontSize=15, leading=17, textColor=INK)
DESCRIPTION = ParagraphStyle("description", fontName="Helvetica", fontSize=10, leading=13, textColor=TEXT)
CELL = ParagraphStyle("cell", fontName="Helvetica", fontSize=9, leading=11, textColor=TEXT)
TABLE_HEAD = ParagraphStyle("header", parent=CELL, fontName="Helvetica-Bold", textColor=INK)

COMPANY = json.loads((ROOT / "lib/company-details.json").read_text())
CATALOGUE = json.loads((ROOT / "lib/catalogue-data.json").read_text())
WHATSAPP = "https://wa.me/" + COMPANY["phoneUrl"].removeprefix("tel:+")


def paragraph(text, style):
    return Paragraph(escape(text.replace("–", "-").replace("—", "-")), style)


def image_reader(filename, width, height):
    with Image.open(PUBLIC / "images" / filename) as source:
        if "A" in source.getbands():
            rgba = source.convert("RGBA")
            white = Image.new("RGB", source.size, "white")
            white.paste(rgba, mask=rgba.getchannel("A"))
            photo = white
        else:
            photo = source.convert("RGB")

    if filename == "sk-logo.webp":
        return ImageReader(photo)
    photo.thumbnail((round(width * 2.75), round(height * 2.75)), Image.Resampling.LANCZOS)
    buffer = BytesIO()
    photo.save(buffer, format="JPEG", quality=91, optimize=True)
    return ImageReader(buffer)


def draw_photo(pdf, filename, x, top, width, height):
    photo = image_reader(filename, width, height)
    image_width, image_height = photo.getSize()
    scale = min(width / image_width, height / image_height)
    fitted_w, fitted_h = image_width * scale, image_height * scale
    pdf.drawImage(photo, x + (width - fitted_w) / 2, PAGE_H - top - (height + fitted_h) / 2,
                  fitted_w, fitted_h)


def draw_text(pdf, value, x, baseline, size=11, color=TEXT, bold=False):
    pdf.setFont("Helvetica-Bold" if bold else "Helvetica", size)
    pdf.setFillColor(color)
    pdf.drawString(x, PAGE_H - baseline, value)


def link_text(pdf, label, url, x, baseline, size=11):
    draw_text(pdf, label, x, baseline, size, INK, True)
    width = pdf.stringWidth(label, "Helvetica-Bold", size)
    pdf.linkURL(url, (x, PAGE_H - baseline - 4, x + width, PAGE_H - baseline + size))


def variant_table(variants):
    if not variants:
        return None
    columns = [("Code", 60, lambda row: row["code"])]
    if any(row.get("size") or row.get("colour") for row in variants):
        columns.append(("Size / option", 105, lambda row: ", ".join(
            value for value in (row.get("colour"), row.get("size")) if value
        )))
    if any(row.get("pack") for row in variants):
        columns.append(("Pack / contents", 64, lambda row: row.get("pack", "")))
    if len(columns) == 1:
        widths = [CONTENT_W]
    else:
        widths = [width * CONTENT_W / sum(item[1] for item in columns) for _, width, _ in columns]
    contents = [[paragraph(name, TABLE_HEAD) for name, _, _ in columns]]
    contents += [[paragraph(get_value(variant), CELL) for _, _, get_value in columns] for variant in variants]
    table = Table(contents, colWidths=widths)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PALE),
        ("LINEBELOW", (0, 0), (-1, 0), 0.5, LINE),
        ("LINEBELOW", (0, 1), (-1, -1), 0.35, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    return table


class ProductCard:
    def __init__(self, product):
        self.product = product
        self.title = paragraph(product["name"], TITLE)
        self.description = paragraph(product["description"], DESCRIPTION)
        self.title_h = self.title.wrap(CONTENT_W, PAGE_H)[1]
        self.description_h = self.description.wrap(CONTENT_W, PAGE_H)[1]
        self.table = variant_table(product.get("variants"))
        self.table_h = self.table.wrap(CONTENT_W, PAGE_H)[1] if self.table else 0
        self.brand_h = 14 if product.get("brand") else 0
        self.height = (2 * CARD_PAD + PHOTO_H + 12 + self.brand_h + self.title_h + 5 +
                       self.description_h + (8 + self.table_h if self.table else 0))

    def draw(self, pdf, x, top, row_height):
        pdf.setStrokeColor(LINE)
        pdf.setLineWidth(0.55)
        pdf.roundRect(x, PAGE_H - top - row_height, CARD_W, row_height, 6, stroke=1, fill=0)
        x += CARD_PAD
        top += CARD_PAD

        photos = self.product["photos"]
        if len(photos) == 1:
            draw_photo(pdf, photos[0]["file"], x, top, CONTENT_W, PHOTO_H)
        else:
            slot = CONTENT_W / len(photos)
            for index, photo in enumerate(photos):
                draw_photo(pdf, photo["file"], x + index * slot + 3, top, slot - 6, PHOTO_H - 14)
                draw_text(pdf, photo["option"], x + index * slot + 5, top + PHOTO_H - 1, 8, MUTED)

        top += PHOTO_H + 12
        if self.brand_h:
            draw_text(pdf, self.product["brand"], x, top + 8.5, 9.5, INK, True)
            top += self.brand_h
        self.title.drawOn(pdf, x, PAGE_H - top - self.title_h)
        top += self.title_h + 5
        self.description.drawOn(pdf, x, PAGE_H - top - self.description_h)
        if self.table:
            top += self.description_h + 8
            self.table.drawOn(pdf, x, PAGE_H - top - self.table_h)


def paginate():
    pages = [[]]
    contents = []
    top = TOP

    for category in CATALOGUE:
        cards = [ProductCard(product) for product in category["products"]]
        for index in range(0, len(cards), 2):
            row = cards[index:index + 2]
            row_h = max(card.height for card in row)
            needs_heading = index == 0
            if top + (33 if needs_heading else 0) + row_h > BOTTOM:
                pages.append([])
                top = TOP
                needs_heading = True
            if needs_heading:
                title = category["name"] if index == 0 else category["name"] + " (continued)"
                bookmark = category["slug"] if index == 0 else None
                if bookmark:
                    contents.append((title, len(pages) + 1, bookmark))
                pages[-1].append((top, title, bookmark))
                top += 33
            if top + row_h > BOTTOM:
                raise ValueError(f"Product row exceeds an A4 page: {row[0].product['name']}")
            pages[-1].append((top, row, row_h))
            top += row_h + GUTTER
        top += 10

    return pages, contents


def draw_chrome(pdf, page, total, cover=False):
    pdf.setFillColor(CYAN)
    pdf.rect(0, PAGE_H - 5, PAGE_W, 5, fill=1, stroke=0)
    if cover:
        draw_photo(pdf, "sk-logo.webp", MARGIN, 39, 252, 42)
    else:
        draw_photo(pdf, "sk-logo.webp", MARGIN, 28, 174, 28)
        pdf.setStrokeColor(LINE)
        pdf.line(MARGIN, PAGE_H - 66, PAGE_W - MARGIN, PAGE_H - 66)
    pdf.setStrokeColor(LINE)
    pdf.line(MARGIN, 40, PAGE_W - MARGIN, 40)
    link_text(pdf, "Ask about availability", WHATSAPP, MARGIN, PAGE_H - 24, 9)
    draw_text(pdf, COMPANY["phone"], MARGIN + 107, PAGE_H - 24, 9, MUTED)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 9)
    pdf.drawRightString(PAGE_W - MARGIN, 24, f"{page} / {total}")


def draw_contents(pdf, contents, total):
    draw_chrome(pdf, 1, total, cover=True)
    pdf.bookmarkPage("contents")
    pdf.addOutlineEntry("Contents", "contents")
    width = PAGE_W - 2 * MARGIN
    pdf.setFillColor(PALE)
    pdf.roundRect(MARGIN, PAGE_H - 258, width, 152, 9, fill=1, stroke=0)
    draw_text(pdf, "Product catalogue", MARGIN + 22, 168, 39, INK, True)
    draw_text(pdf, "Medical equipment and consumables", MARGIN + 23, 198, 14, TEXT)
    draw_text(pdf, COMPANY["location"], MARGIN + 23, 221, 11, MUTED)

    draw_text(pdf, "Contents", MARGIN, 304, 24, INK, True)
    for index, (title, page, bookmark) in enumerate(contents):
        baseline = 339 + 28 * index
        draw_text(pdf, title, MARGIN, baseline, 12, TEXT)
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 11)
        pdf.drawRightString(PAGE_W - MARGIN, PAGE_H - baseline, str(page))
        pdf.setStrokeColor(LINE)
        pdf.line(MARGIN, PAGE_H - baseline - 8, PAGE_W - MARGIN, PAGE_H - baseline - 8)
        pdf.linkRect("", bookmark, (MARGIN, PAGE_H - baseline - 8,
                                    PAGE_W - MARGIN, PAGE_H - baseline + 13), thickness=0)

    draw_text(pdf, COMPANY["name"], MARGIN, 620, 15, INK, True)
    draw_text(pdf, COMPANY["location"], MARGIN, 642, 11)
    draw_text(pdf, "Phone and WhatsApp", MARGIN, 663, 11)
    link_text(pdf, COMPANY["phone"], WHATSAPP, MARGIN + 111, 663)
    link_text(pdf, COMPANY["email"], "mailto:" + COMPANY["email"], MARGIN, 684)
    link_text(pdf, COMPANY["website"], "https://" + COMPANY["website"], MARGIN, 705)
    pdf.showPage()


def main():
    pages, contents = paginate()
    pdf = Canvas(str(OUTPUT), pagesize=A4, pageCompression=1)
    pdf.setTitle("SK Medical Equipment Limited Product Catalogue")
    pdf.setAuthor(COMPANY["name"])
    pdf.setCreator(COMPANY["name"])
    pdf.setSubject("Medical equipment and consumables catalogue")
    total = len(pages) + 1
    draw_contents(pdf, contents, total)

    for number, layout in enumerate(pages, start=2):
        draw_chrome(pdf, number, total)
        for top, content, detail in layout:
            if isinstance(content, str):
                if detail:
                    pdf.bookmarkHorizontalAbsolute(detail, PAGE_H - top + 8)
                    pdf.addOutlineEntry(content, detail)
                draw_text(pdf, content, MARGIN, top + 20, 21, INK, True)
            else:
                for column, card in enumerate(content):
                    card.draw(pdf, MARGIN + (CARD_W + GUTTER) * column, top, detail)
        pdf.showPage()
    pdf.save()
    print(f"{OUTPUT} ({total} A4 pages)")


if __name__ == "__main__":
    main()
