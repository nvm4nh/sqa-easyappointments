# Ghep ban nhap Markdown thanh file Word theo mau UEH (ban 10/12).
# Cach chay (trong thu muc report/ban-nhap):
#   python ghep-docx-ban-nop.py ../Bao-cao-ban-nhap-2026-12-09.docx ../Bao-cao-ban-nhap-2026-12-10.docx
# Can: pip install python-docx docxcompose pypandoc_binary
# File mau (tham so 1) la ban Word truoc: giu bia, muc luc, danh muc hinh/bang/tu viet tat,
# thay phan noi dung bang cac file .md. Sau khi ghep, mo bang Word va cap nhat truong (F9)
# hoac chay cap-nhat-muc-luc.ps1 de dien muc luc, danh muc hinh, danh muc bang.
import sys, re, io, os, copy, tempfile
import docx, pypandoc
from docxcompose.composer import Composer
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH

tpl, out = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__))
FILES = ['00-mo-dau.md', '01-chuong-1.md', '02-chuong-2.md', '03-chuong-3.md', '04-chuong-4.md',
         '05-chuong-5.md', '06-ket-luan.md', '07-tai-lieu-tham-khao.md', '08-phu-luc.md']

# 1. Ghep Markdown (07 duoc luu voi ky tu thoat \# \* \[ ... nen bo dau \ truoc khi ghep)
parts = []
for f in FILES:
    s = io.open(os.path.join(here, f), encoding='utf-8').read().replace('\r\n', '\n')
    if f.startswith('07'):
        s = re.sub(r'\\([#*\[\]&_])', r'\1', s)
    parts.append(s.strip() + '\n')
md = '\n\n'.join(parts)
body_path = os.path.join(tempfile.mkdtemp(), 'body.docx')
pypandoc.convert_text(md, 'docx', format='markdown', outputfile=body_path,
                      extra_args=['--resource-path=' + here])

# 2. File mau: giu bia + muc luc + 3 danh muc (den het bang tu viet tat), bo phan con lai
d = docx.Document(tpl)
b = d.element.body
children = list(b.iterchildren())
keep_until = None
for i, el in enumerate(children):
    txt = ''.join(t.text or '' for t in el.iter(qn('w:t')))
    if el.tag == qn('w:p') and txt.strip() == 'Lời mở đầu':
        keep_until = i
        break
assert keep_until, 'khong tim thay "Lời mở đầu" trong file mau'
for el in children[keep_until:]:
    if el.tag != qn('w:sectPr'):
        b.remove(el)


def field_paragraph(p, instr, placeholder):
    """Thay noi dung doan p bang mot truong Word (TOC theo kieu doan)."""
    for r in list(p._p):
        if r.tag != qn('w:pPr'):
            p._p.remove(r)
    def run(child):
        r = OxmlElement('w:r'); r.append(child); p._p.append(r)
    fc = OxmlElement('w:fldChar'); fc.set(qn('w:fldCharType'), 'begin'); fc.set(qn('w:dirty'), 'true'); run(fc)
    it = OxmlElement('w:instrText'); it.set(qn('xml:space'), 'preserve'); it.text = instr; run(it)
    fc = OxmlElement('w:fldChar'); fc.set(qn('w:fldCharType'), 'separate'); run(fc)
    t = OxmlElement('w:t'); t.text = placeholder; run(t)
    fc = OxmlElement('w:fldChar'); fc.set(qn('w:fldCharType'), 'end'); run(fc)

STYLE_FIG, STYLE_TAB = 'Chú thích hình', 'Chú thích bảng'
for p in d.paragraphs:
    if p.text.startswith('[CẦN BỔ SUNG: Tạo tự động trong Word (References'):
        field_paragraph(p, f' TOC \\h \\z \\t "{STYLE_FIG},1" ', 'Nhấn F9 để cập nhật danh mục hình.')
    elif p.text.startswith('[CẦN BỔ SUNG: Tạo tự động trong Word sau khi chốt'):
        field_paragraph(p, f' TOC \\h \\z \\t "{STYLE_TAB},1" ', 'Nhấn F9 để cập nhật danh mục bảng.')

# 3. Dinh dang phan noi dung nhu ghep-docx.py (bang co vien, dong tieu de dam, Heading 1 sang trang)
bd = docx.Document(body_path)
for t in bd.tables:
    tp = t._tbl.tblPr
    for el in tp.findall(qn('w:tblStyle')): tp.remove(el)
    borders = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        e = OxmlElement('w:' + side); e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), '4')
        e.set(qn('w:space'), '0'); e.set(qn('w:color'), 'auto'); borders.append(e)
    tp.append(borders)
    for el in tp.findall(qn('w:tblW')): tp.remove(el)
    w = OxmlElement('w:tblW'); w.set(qn('w:type'), 'dxa'); w.set(qn('w:w'), '9070'); tp.append(w)
    # Do rong cot theo noi dung (truoc day cac cot chia deu, cot ngan bi phi cho, cot dai bi ep hep)
    lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tp.append(lay)
    for tc in list(t._tbl.iter(qn('w:tcW'))): tc.getparent().remove(tc)
    ncol = len(t.columns)
    TEXT_W = 9070  # 16 cm (A4, le trai 3 cm, le phai 2 cm)
    base, avg = [], []
    for j in range(ncol):
        texts = [r.cells[j].text for r in t.rows if j < len(r.cells)]
        longest = max([len(w) for x in texts for w in x.split()] or [3])
        base.append(max(min(longest * 135 + 260, 2600), 700))  # du rong de tu dai nhat khong bi ngat
        avg.append(sum(len(x) for x in texts) / max(len(texts), 1))
    if sum(base) >= TEXT_W:
        widths = [int(b * TEXT_W / sum(base)) for b in base]
    else:
        extra = TEXT_W - sum(base)
        widths = [int(b + extra * a / (sum(avg) or 1)) for b, a in zip(base, avg)]
    grid = t._tbl.find(qn('w:tblGrid'))
    if grid is not None:
        for g, wv in zip(grid, widths): g.set(qn('w:w'), str(wv))
    for r in t.rows:
        for j, c in enumerate(r.cells[:ncol]):
            tcPr = c._tc.get_or_add_tcPr()
            e = OxmlElement('w:tcW'); e.set(qn('w:w'), str(widths[j])); e.set(qn('w:type'), 'dxa'); tcPr.insert(0, e)
    for c in t.rows[0].cells:
        for p in c.paragraphs:
            for r in p.runs: r.bold = True
for p in bd.paragraphs:
    if p.style.name == 'Heading 1':
        p.paragraph_format.page_break_before = True

c = Composer(d)
c.append(bd)

# 4. Kieu chu thich hinh / bang de Word tao danh muc tu dong
for name in (STYLE_FIG, STYLE_TAB):
    if name not in [s.name for s in d.styles]:
        st = d.styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
        st.base_style = d.styles['Normal']
        st.font.italic = True
        st.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        st.paragraph_format.space_after = docx.shared.Pt(6)
n_fig = n_tab = 0
for p in d.paragraphs:
    if re.match(r'^Hình (?:\d+|[A-F])\.\d+\. ', p.text):
        p.style = d.styles[STYLE_FIG]; n_fig += 1
    elif re.match(r'^Bảng (?:\d+|[A-F])\.\d+\. ', p.text):
        p.style = d.styles[STYLE_TAB]; n_tab += 1
        p.paragraph_format.keep_with_next = True  # chu thich bang khong tach khoi bang
# anh: can giua
for p in d.paragraphs:
    if p._p.find('.//' + qn('w:drawing')) is not None:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.keep_with_next = True  # anh khong tach khoi chu thich hinh

# 5. Dinh dang chu theo yeu cau: Times New Roman, co 13, cach dong 1.5 (bang: co 13, cach dong don de bang gon)
from docx.shared import Pt, RGBColor
FONT = 'Times New Roman'
def set_font(el_rpr):
    rf = el_rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts'); el_rpr.insert(0, rf)
    for a in list(rf.attrib):
        if a.endswith('Theme'): del rf.attrib[a]
    for a in ('ascii', 'hAnsi', 'eastAsia', 'cs'): rf.set(qn('w:' + a), FONT)
# font mac dinh cua tai lieu
dd = d.styles.element.find(qn('w:docDefaults'))
if dd is not None:
    rpr = dd.find('.//' + qn('w:rPr'))
    if rpr is not None: set_font(rpr)
for st in d.styles:
    if st.type in (WD_STYLE_TYPE.PARAGRAPH, WD_STYLE_TYPE.CHARACTER, WD_STYLE_TYPE.TABLE):
        set_font(st.element.get_or_add_rPr())
for st in d.styles:
    if st.type != WD_STYLE_TYPE.PARAGRAPH: continue
    n = st.name
    if n.startswith('Heading'):
        lvl = int(n.split()[-1]) if n.split()[-1].isdigit() else 3
        st.font.size = Pt({1: 16, 2: 14}.get(lvl, 13)); st.font.bold = True
        st.font.color.rgb = RGBColor(0, 0, 0)
        st.paragraph_format.line_spacing = 1.5
    elif n == 'Compact':
        st.font.size = Pt(13); st.paragraph_format.line_spacing = 1.0
    else:
        st.font.size = Pt(13); st.paragraph_format.line_spacing = 1.5
if 'Verbatim Char' in [x.name for x in d.styles]:
    d.styles['Verbatim Char'].font.size = None
body_el = d.element.body
for r in body_el.iter(qn('w:rPr')):
    if r.find(qn('w:rFonts')) is not None: set_font(r)
for p in body_el.iter(qn('w:p')):
    ppr = p.find(qn('w:pPr'))
    if ppr is None:
        ppr = OxmlElement('w:pPr'); p.insert(0, ppr)
    sp = ppr.find(qn('w:spacing'))
    if sp is None:
        sp = OxmlElement('w:spacing')
        after = [qn('w:' + t) for t in ('ind', 'contextualSpacing', 'mirrorIndents', 'suppressOverlap', 'jc',
                 'textDirection', 'textAlignment', 'textboxTightWrap', 'outlineLvl', 'divId', 'cnfStyle',
                 'rPr', 'sectPr', 'pPrChange')]
        nxt = next((c for c in ppr if c.tag in after), None)
        if nxt is not None: nxt.addprevious(sp)
        else: ppr.append(sp)
    in_tc = any(a.tag == qn('w:tc') for a in p.iterancestors())
    sp.set(qn('w:line'), '240' if in_tc else '360'); sp.set(qn('w:lineRule'), 'auto')
# trang bia: giu cach dong don nhu mau de bia van vua 1 trang
for p in d.paragraphs:
    if p.style.name == 'Heading 1' or p.style.name.lower().startswith('toc'): break
    p.paragraph_format.line_spacing = 1.0

c.save(out)
print('saved', out, '| chu thich hinh:', n_fig, '| chu thich bang:', n_tab)
