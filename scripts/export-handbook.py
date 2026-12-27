"""Export the handbook's Markdown subset to editable Word. Requires python-docx 1.2."""
from pathlib import Path
import re

from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.shared import Inches, Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "RGS-Website-Handbook.docx"
SOURCE = ROOT / "docs" / "handbook.md"
BLUE = "134A83"
TEAL = "006D6C"


def xml(tag, **attrs):
    el = OxmlElement("w:" + tag)
    for key, value in attrs.items():
        el.set(qn("w:" + key), str(value))
    return el


def field(paragraph, value):
    paragraph._p.append(xml("fldSimple", instr=value))


def slug(label):
    return re.sub(r"[^\w -]", "", label.lower()).replace(" ", "-")


def style(document, name, size, *, before=0, after=6, bold=False, keep=False):
    styles = document.styles
    st = styles[name] if name in styles else styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
    st.font.name = "Times New Roman"
    st.font.size, st.font.bold = Pt(size), bold
    st.font.color.rgb = RGBColor.from_string("000000")
    fonts = st.element.get_or_add_rPr().rFonts
    for key in list(fonts.attrib):
        if "theme" in key.lower():
            del fonts.attrib[key]
    fmt = st.paragraph_format
    fmt.space_before, fmt.space_after = Pt(before), Pt(after)
    fmt.line_spacing = 1.1
    fmt.keep_with_next = keep
    fmt.widow_control = True
    return st


def setup(doc):
    page = doc.sections[0]
    page.page_width, page.page_height = Inches(8.5), Inches(11)
    page.left_margin = page.right_margin = Inches(1)
    page.top_margin = page.bottom_margin = Inches(1)
    page.header_distance = page.footer_distance = Inches(0.48)
    doc.core_properties.title = "Regent website developer handbook"
    doc.core_properties.author = "Regent Global Services"
    doc.core_properties.last_modified_by = "Regent Global Services"
    doc.core_properties.comments = ""
    doc.core_properties.language = "en-GB"
    style(doc, "Normal", 12)
    style(doc, "Title", 19, bold=True, keep=True)
    for border in doc.styles["Title"].element.xpath(".//w:pBdr/w:bottom"):
        border.set(qn("w:val"), "nil")
    style(doc, "Heading 1", 15, before=13, bold=True, keep=True)
    style(doc, "Heading 2", 13, before=9, bold=True, keep=True)
    style(doc, "Guide table", 10.5, before=3, after=3)
    style(doc, "Guide contents", 11, after=2)
    style(doc, "Guide code", 10, before=3, after=7)
    style(doc, "Guide small", 10, after=0)
    style(doc, "List Bullet", 12)
    for target, label in [(page.header, "REGENT GLOBAL SERVICES"),
                          (page.footer, "Website developer handbook")]:
        p = target.paragraphs[0]
        p.style = "Guide small"
        p.paragraph_format.tab_stops.add_tab_stop(Inches(6.5), WD_TAB_ALIGNMENT.RIGHT)
        r = p.add_run(label)
        r.font.color.rgb = RGBColor.from_string(TEAL)
        if label == "REGENT GLOBAL SERVICES":
            p.add_run("\tDevelopment and operations")
        else:
            p.add_run("\t")
            field(p, "PAGE")
    doc.settings.element.append(xml("updateFields", val="true"))


def link(p, text, url, anchors):
    if url.startswith("#"):
        node = xml("hyperlink", anchor=anchors[url[1:]])
    elif url.startswith("https://") or url.startswith("http://127.0.0.1:"):
        node = xml("hyperlink")
        node.set(qn("r:id"), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    else:
        raise ValueError("Unsupported link " + url)
    run = p.add_run(text)
    run.font.color.rgb = RGBColor.from_string(BLUE)
    run.underline = not url.startswith("#")
    node.append(run._r)
    p._p.append(node)


def inline(p, text, anchors, small=False):
    for token in re.split(r"(`[^`]+`|\*\*.*?\*\*|\[[^]]+]\([^)]+\))", text):
        if not token:
            continue
        if token.startswith("`") and token.endswith("`"):
            r = p.add_run(token[1:-1])
            r.font.name = "Consolas"
            r.font.size = Pt(9 if small else 10)
            r.font.color.rgb = RGBColor.from_string("143D5B")
        elif token.startswith("**") and token.endswith("**"):
            p.add_run(token[2:-2]).bold = True
        elif re.fullmatch(r"\[[^]]+]\([^)]+\)", token):
            label, href = token[1:-1].split("](", 1)
            link(p, label, href, anchors)
        else:
            p.add_run(token)


def table(doc, lines, anchors):
    rows = [[v.strip() for v in s.strip("|").split("|")] for s in lines]
    del rows[1]
    n = len(rows[0])
    widths = [2.25, 4.25] if n == 2 else [1.55, 1.75, 3.2]
    if rows[0][0] == "Slug":
        widths = [2.05, 1.25, 3.20]
    elif rows[0][0] == "Feed":
        widths = [1.8, 2.3, 2.4]
    elif rows[0][0].startswith("Pattern"):
        widths = [2.5, 4.0]
    t = doc.add_table(rows=0, cols=n)
    t.autofit = False
    for col, width in zip(t.columns, widths, strict=True):
        col.width = Inches(width)
    borders = xml("tblBorders")
    for edge in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        borders.append(xml(edge, val="single", sz="4", color="D9D9D9"))
    t._tbl.tblPr.append(borders)
    for i, row in enumerate(rows):
        tr = t.add_row()
        props = tr._tr.get_or_add_trPr()
        props.append(xml("cantSplit"))
        if i == 0:
            props.append(xml("tblHeader"))
        for c, width, text in zip(tr.cells, widths, row, strict=True):
            c.width = Inches(width)
            c._tc.get_or_add_tcPr().append(xml("shd", fill=(
                "D9EAF4" if i == 0 else "F3F8FA" if i % 2 == 0 else "FFFFFF"
            )))
            p = c.paragraphs[0]
            p.style = "Guide table"
            inline(p, text, anchors, small=True)
            if i == 0:
                p.paragraph_format.keep_with_next = True
                for r in p.runs:
                    r.bold = True


def export():
    lines = SOURCE.read_text(encoding="utf-8").splitlines()
    doc = Document()
    setup(doc)
    chapters = [s[3:] for s in lines if s.startswith("## ")]
    anchors = {slug(h): "chapter_" + h.split()[0] for h in chapters}
    contents = []
    i = 0
    while i < len(lines):
        s = lines[i].strip()
        i += 1
        if not s:
            continue
        if s.startswith("```"):
            start = i
            while lines[i] != "```":
                i += 1
            code = lines[start:i]
            i += 1
            p = doc.add_paragraph(style="Guide code")
            p.paragraph_format.line_spacing = 1.05
            # A page break inside a terminal block makes copy and paste unsafe.
            p.paragraph_format.keep_together = True
            run = p.add_run("\n".join(code))
            run.font.name = "Consolas"
            run.font.size = Pt(min(10, max(8.8, 840 / max(map(len, code)))))
            run.font.color.rgb = RGBColor.from_string("103756")
        elif s.startswith("|"):
            start = i - 1
            while i < len(lines) and lines[i].startswith("|"):
                i += 1
            table(doc, lines[start:i], anchors)
        elif s.startswith("# "):
            doc.add_paragraph(s[2:], "Title")
        elif s.startswith("## "):
            name = s[3:]
            p = doc.add_paragraph(style="Heading 1")
            if name == chapters[0]:
                p.paragraph_format.page_break_before = True
            key = slug(name)
            p._p.append(xml("bookmarkStart", id=i, name=anchors[key]))
            p.add_run(name)
            p._p.append(xml("bookmarkEnd", id=i))
        elif s.startswith("### "):
            doc.add_paragraph(s[4:], "Heading 2")
        elif s.startswith("- [") and "](#" in s:
            key = s.split("](#")[1][:-1]
            contents.append(key)
            p = doc.add_paragraph(style="Guide contents")
            inline(p, s[2:], anchors)
            p.paragraph_format.tab_stops.add_tab_stop(Inches(6.43), WD_TAB_ALIGNMENT.RIGHT)
            p.add_run("\t")
            field(p, "PAGEREF " + anchors[key] + " \\h")
        elif s.startswith("- "):
            inline(doc.add_paragraph(style="List Bullet"), s[2:], anchors)
        else:
            p = doc.add_paragraph()
            if re.match(r"^\d+\. ", s):
                p.paragraph_format.left_indent = Inches(.22)
                p.paragraph_format.first_line_indent = Inches(-.22)
            inline(p, s, anchors)
            if s == "**Regent Global Services**" or s.startswith("Developer and operations"):
                p.paragraph_format.keep_with_next = True
    if contents != list(anchors):
        raise ValueError("Contents and chapter headings differ")
    OUTPUT.parent.mkdir(exist_ok=True)
    doc.save(OUTPUT)
    print(f"Wrote {OUTPUT.name} with {len(chapters)} chapters and {len(doc.tables)} tables")


if __name__ == "__main__":
    export()
