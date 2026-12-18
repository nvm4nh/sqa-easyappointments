# Ghép bản nháp Markdown thành file Word báo cáo chính thức theo mẫu UEH (phiên bản 2.0)
# Sử dụng:
#   python3 ghep-docx-ban-nop.py <file_mau.docx> <file_dau_ra.docx>
import sys, re, io, os, tempfile
import docx, pypandoc
from docxcompose.composer import Composer
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor

tpl, out = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__))
FILES = [
    '00-mo-dau.md', '01-chuong-1.md', '02-chuong-2.md', '03-chuong-3.md',
    '04-chuong-4.md', '05-chuong-5.md', '06-ket-luan.md',
    '07-tai-lieu-tham-khao.md', '08-phu-luc.md'
]

# 1. Ghép toàn bộ Markdown và chuyển sang body.docx bằng Pandoc
parts = []
for f in FILES:
    s = io.open(os.path.join(here, f), encoding='utf-8').read().replace('\r\n', '\n')
    if f.startswith('07'):
        s = re.sub(r'\\([#*\[\]&_])', r'\1', s)
    parts.append(s.strip() + '\n')
md = '\n\n'.join(parts)
body_path = os.path.join(tempfile.mkdtemp(), 'body.docx')
pypandoc.convert_text(
    md, 'docx', format='markdown+pipe_tables+tex_math_dollars',
    outputfile=body_path, extra_args=['--resource-path=' + here]
)

# 2. Mở file mẫu UEH: giữ nguyên trang bìa, cấu trúc mục lục, danh mục, từ viết tắt và Lời cảm ơn
d = docx.Document(tpl)
b = d.element.body
children = list(b.iterchildren())
keep_until = None
for i, el in enumerate(children):
    txt = ''.join(t.text or '' for t in el.iter(qn('w:t')))
    if el.tag == qn('w:p') and txt.strip() == 'Lời mở đầu':
        keep_until = i
        break
assert keep_until, 'Không tìm thấy mục "Lời mở đầu" trong file mẫu'
for el in children[keep_until:]:
    if el.tag != qn('w:sectPr'):
        b.remove(el)

def make_toc_field_p(instr, placeholder):
    p = OxmlElement('w:p')
    def add_run(child):
        r = OxmlElement('w:r')
        r.append(child)
        p.append(r)
    fc1 = OxmlElement('w:fldChar')
    fc1.set(qn('w:fldCharType'), 'begin')
    fc1.set(qn('w:dirty'), 'true')
    add_run(fc1)
    it = OxmlElement('w:instrText')
    it.set(qn('xml:space'), 'preserve')
    it.text = instr
    add_run(it)
    fc2 = OxmlElement('w:fldChar')
    fc2.set(qn('w:fldCharType'), 'separate')
    add_run(fc2)
    t = OxmlElement('w:t')
    t.text = placeholder
    add_run(t)
    fc3 = OxmlElement('w:fldChar')
    fc3.set(qn('w:fldCharType'), 'end')
    add_run(fc3)
    return p

STYLE_FIG, STYLE_TAB = 'Chú thích hình', 'Chú thích bảng'

# Làm sạch mục lục cũ bên trong SDT (tránh giữ số trang cũ của bản v1.0) và thay bằng trường TOC tự động cập nhật
children = list(b.iterchildren())
for el in list(children):
    if el.tag == qn('w:sdt'):
        sdt_content = el.find(qn('w:sdtContent'))
        if sdt_content is not None:
            sdt_ps = list(sdt_content.iterchildren())
            # Giữ dòng tiêu đề "MỤC LỤC" đầu tiên, xóa toàn bộ dòng mục lục cũ và thay bằng trường TOC sạch
            if sdt_ps:
                for old_p in sdt_ps[1:]:
                    sdt_content.remove(old_p)
                sdt_content.append(make_toc_field_p(
                    ' TOC \\o "1-3" \\h \\z \\u ',
                    'Nhấn chuột phải -> Update Field (hoặc chọn Ctrl+A rồi nhấn F9) trong Word để cập nhật Mục lục tự động.'
                ))

# Thay thế các dòng toc cũ dưới DANH MỤC HÌNH ẢNH và DANH MỤC BẢNG BIỂU bằng 1 trường TOC sạch (dirty=true)
def reset_list_section(heading_text, instr, placeholder):
    kids = list(b.iterchildren())
    start_idx = None
    end_idx = None
    for idx, el in enumerate(kids):
        if el.tag == qn('w:p'):
            txt = ''.join(t.text or '' for t in el.iter(qn('w:t'))).strip()
            pStyle = el.find('./' + qn('w:pPr') + '/' + qn('w:pStyle'))
            sname = pStyle.get(qn('w:val')) if pStyle is not None else ''
            if start_idx is None and txt == heading_text:
                start_idx = idx
            elif start_idx is not None and sname in ('Heading1', 'Heading 1', '1'):
                end_idx = idx
                break
    if start_idx is not None and end_idx is not None:
        for el in kids[start_idx + 1:end_idx]:
            b.remove(el)
        kids[start_idx].addnext(make_toc_field_p(instr, placeholder))

reset_list_section(
    'DANH MỤC HÌNH ẢNH',
    f' TOC \\h \\z \\t "{STYLE_FIG},1" ',
    'Nhấn chuột phải -> Update Field (hoặc F9) trong Word để cập nhật Danh mục hình ảnh.'
)
reset_list_section(
    'DANH MỤC BẢNG BIỂU',
    f' TOC \\h \\z \\t "{STYLE_TAB},1" ',
    'Nhấn chuột phải -> Update Field (hoặc F9) trong Word để cập nhật Danh mục bảng biểu.'
)

# Cập nhật bảng DANH MỤC TỪ VIẾT TẮT (table đầu tiên trong file mẫu)
ABBREVS = [
    ('API', 'Application Programming Interface – Giao diện lập trình ứng dụng'),
    ('BVA', 'Boundary Value Analysis – Phân tích giá trị biên'),
    ('CAPA', 'Corrective and Preventive Action – Hành động khắc phục và phòng ngừa'),
    ('CMMI', 'Capability Maturity Model Integration – Mô hình tích hợp năng lực trưởng thành'),
    ('CoQ', 'Cost of Quality – Chi phí chất lượng phần mềm'),
    ('CR', 'Change Request – Yêu cầu kiểm soát thay đổi cấu hình'),
    ('CSDL', 'Cơ sở dữ liệu'),
    ('CSRF', 'Cross-Site Request Forgery – Giả mạo yêu cầu liên trang'),
    ('DT', 'Decision Table – Bảng quyết định'),
    ('EG', 'Error Guessing – Đoán lỗi'),
    ('EP', 'Equivalence Partitioning – Phân vùng tương đương'),
    ('HTTP', 'Hypertext Transfer Protocol – Giao thức truyền tải siêu văn bản'),
    ('ISO', 'International Organization for Standardization – Tổ chức Tiêu chuẩn hóa Quốc tế'),
    ('PPQA', 'Process and Product Quality Assurance – Kiểm toán đảm bảo chất lượng quy trình và sản phẩm'),
    ('QA / SQA', 'Software Quality Assurance – Đảm bảo chất lượng phần mềm'),
    ('QC / SQC', 'Software Quality Control – Kiểm soát chất lượng phần mềm'),
    ('RACI', 'Responsible, Accountable, Consulted, Informed – Ma trận phân định vai trò và trách nhiệm'),
    ('RCA', 'Root Cause Analysis – Phân tích nguyên nhân gốc'),
    ('SCI', 'Software Configuration Item – Hạng mục cấu hình phần mềm'),
    ('SCM', 'Software Configuration Management – Quản lý cấu hình phần mềm'),
    ('SĐT', 'Số điện thoại'),
    ('ST', 'State Transition – Chuyển trạng thái'),
    ('SUS', 'System Usability Scale – Thang đo khả dụng hệ thống'),
    ('TC', 'Test case – Ca kiểm thử'),
    ('UC', 'Use Case – Ca sử dụng'),
    ('XSS', 'Cross-Site Scripting – Chèn mã kịch bản liên trang'),
]
if d.tables:
    t0 = d.tables[0]
    if len(t0.columns) == 2 and 'viết tắt' in t0.rows[0].cells[0].text.lower():
        while len(t0.rows) > 1:
            t0._tbl.remove(t0.rows[-1]._tr)
        for abbr, meaning in ABBREVS:
            row = t0.add_row()
            row.cells[0].text = abbr
            row.cells[1].text = meaning
            for cell in row.cells:
                for p in cell.paragraphs:
                    p.paragraph_format.space_before = Pt(1)
                    p.paragraph_format.space_after = Pt(1)
                    for run in p.runs:
                        run.font.size = Pt(11.5)

# Bật cờ tự động cập nhật trường (updateFields) khi mở bằng Microsoft Word
settings_el = d.settings.element
if settings_el.find(qn('w:updateFields')) is None:
    uf = OxmlElement('w:updateFields')
    uf.set(qn('w:val'), 'true')
    settings_el.append(uf)

# 3. Định dạng bảng và tiêu đề phần nội dung mới
bd = docx.Document(body_path)
TEXT_W = 9070  # 16 cm (A4, lề trái 3 cm, lề phải 2 cm)
for t in bd.tables:
    tp = t._tbl.tblPr
    for el in tp.findall(qn('w:tblStyle')):
        tp.remove(el)
    borders = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        e = OxmlElement('w:' + side)
        e.set(qn('w:val'), 'single')
        e.set(qn('w:sz'), '4')
        e.set(qn('w:space'), '0')
        e.set(qn('w:color'), 'auto')
        borders.append(e)
    tp.append(borders)
    cell_mar = OxmlElement('w:tblCellMar')
    for side, val in (('top', '30'), ('bottom', '30'), ('left', '70'), ('right', '70')):
        m = OxmlElement('w:' + side)
        m.set(qn('w:w'), val)
        m.set(qn('w:type'), 'dxa')
        cell_mar.append(m)
    tp.append(cell_mar)
    for el in tp.findall(qn('w:tblW')):
        tp.remove(el)
    w = OxmlElement('w:tblW')
    w.set(qn('w:type'), 'dxa')
    w.set(qn('w:w'), str(TEXT_W))
    tp.append(w)
    lay = OxmlElement('w:tblLayout')
    lay.set(qn('w:type'), 'fixed')
    tp.append(lay)
    for tc in list(t._tbl.iter(qn('w:tcW'))):
        tc.getparent().remove(tc)
    ncol = len(t.columns)
    base, avg = [], []
    for j in range(ncol):
        texts = [r.cells[j].text for r in t.rows if j < len(r.cells)]
        longest = max([len(wd) for x in texts for wd in x.split()] or [3])
        base.append(max(min(longest * 110 + 200, 2200), 580))
        avg.append(sum(len(x) for x in texts) / max(len(texts), 1))
    if sum(base) >= TEXT_W:
        widths = [int(bv * TEXT_W / sum(base)) for bv in base]
    else:
        extra = TEXT_W - sum(base)
        widths = [int(bv + extra * av / (sum(avg) or 1)) for bv, av in zip(base, avg)]
    grid = t._tbl.find(qn('w:tblGrid'))
    if grid is not None:
        for g, wv in zip(grid, widths):
            g.set(qn('w:w'), str(wv))
    nrows = len(t.rows)
    total_chars = sum(len(c.text) for r in t.rows for c in r.cells)
    for r_idx, r in enumerate(t.rows):
        if r_idx == 0:
            trPr = r._tr.get_or_add_trPr()
            if trPr.find(qn('w:tblHeader')) is None:
                trPr.append(OxmlElement('w:tblHeader'))
        trPr = r._tr.get_or_add_trPr()
        if trPr.find(qn('w:cantSplit')) is None:
            trPr.append(OxmlElement('w:cantSplit'))
        # Bảng nhỏ gọn (<= 8 dòng và < 1600 ký tự): giữ trọn bảng trên 1 trang; bảng dài/cao: giữ tiêu đề + dòng 1 đi liền nhau
        keep_row = (r_idx < nrows - 1) if (nrows <= 8 and total_chars < 1600) else (r_idx == 0 and nrows > 1)
        for j, c in enumerate(r.cells[:ncol]):
            tcPr = c._tc.get_or_add_tcPr()
            e = OxmlElement('w:tcW')
            e.set(qn('w:w'), str(widths[j]))
            e.set(qn('w:type'), 'dxa')
            tcPr.insert(0, e)
            if r_idx == 0:
                shd = OxmlElement('w:shd')
                shd.set(qn('w:val'), 'clear')
                shd.set(qn('w:color'), 'auto')
                shd.set(qn('w:fill'), 'E8EEF5')
                tcPr.append(shd)
            for p in c.paragraphs:
                p.paragraph_format.space_before = Pt(0.5)
                p.paragraph_format.space_after = Pt(0.5)
                if keep_row:
                    p.paragraph_format.keep_with_next = True
                for run in p.runs:
                    if r_idx == 0:
                        run.bold = True
                    run.font.size = Pt(10.5) if ncol >= 6 else Pt(11)

for p in bd.paragraphs:
    if p.style.name == 'Heading 1':
        p.paragraph_format.page_break_before = True
        p.paragraph_format.keep_with_next = True
    elif p.style.name.startswith('Heading'):
        p.paragraph_format.keep_with_next = True
    p.paragraph_format.widow_control = True

c = Composer(d)
c.append(bd)

# 4. Gán style chú thích hình / bảng chuẩn để tạo danh mục tự động
for name in (STYLE_FIG, STYLE_TAB):
    if name not in [s.name for s in d.styles]:
        st = d.styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
        st.base_style = d.styles['Normal']
        st.font.italic = True
        st.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        st.paragraph_format.space_before = Pt(2)
        st.paragraph_format.space_after = Pt(3)

n_fig = n_tab = 0
for p in d.paragraphs:
    if re.match(r'^Hình (?:\d+|[A-H])\.\d+\. ', p.text):
        p.style = d.styles[STYLE_FIG]
        p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
        n_fig += 1
    elif re.match(r'^Bảng (?:\d+|[A-H])\.\d+\. ', p.text):
        p.style = d.styles[STYLE_TAB]
        p.paragraph_format.keep_with_next = True
        n_tab += 1

for p in d.paragraphs:
    if p._p.find('.//' + qn('w:drawing')) is not None:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.keep_with_next = True

# 5. Chuẩn hóa font Times New Roman, cỡ chữ 13pt, giãn dòng gọn chuẩn học thuật (<100 trang)
FONT = 'Times New Roman'
def set_font(el_rpr):
    rf = el_rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts')
        el_rpr.insert(0, rf)
    for a in list(rf.attrib):
        if a.endswith('Theme'):
            del rf.attrib[a]
    for a in ('ascii', 'hAnsi', 'eastAsia', 'cs'):
        rf.set(qn('w:' + a), FONT)

dd = d.styles.element.find(qn('w:docDefaults'))
if dd is not None:
    rpr = dd.find('.//' + qn('w:rPr'))
    if rpr is not None:
        set_font(rpr)

for st in d.styles:
    if st.type in (WD_STYLE_TYPE.PARAGRAPH, WD_STYLE_TYPE.CHARACTER, WD_STYLE_TYPE.TABLE):
        set_font(st.element.get_or_add_rPr())

for st in d.styles:
    if st.type != WD_STYLE_TYPE.PARAGRAPH:
        continue
    n = st.name
    if n.startswith('Heading'):
        lvl = int(n.split()[-1]) if n.split()[-1].isdigit() else 3
        st.font.size = Pt({1: 15, 2: 13.5}.get(lvl, 13))
        st.font.bold = True
        st.font.color.rgb = RGBColor(0, 0, 0)
        st.paragraph_format.line_spacing = 1.3
        st.paragraph_format.space_before = Pt(6 if lvl > 1 else 0)
        st.paragraph_format.space_after = Pt(3)
    elif n == 'Compact':
        st.font.size = Pt(13)
        st.paragraph_format.line_spacing = 1.15
        st.paragraph_format.space_before = Pt(0)
        st.paragraph_format.space_after = Pt(2)
    else:
        st.font.size = Pt(13)
        st.paragraph_format.line_spacing = 1.3
        st.paragraph_format.space_before = Pt(0)
        st.paragraph_format.space_after = Pt(3)

if 'Verbatim Char' in [x.name for x in d.styles]:
    d.styles['Verbatim Char'].font.size = None

body_el = d.element.body
for r in body_el.iter(qn('w:rPr')):
    if r.find(qn('w:rFonts')) is not None:
        set_font(r)

# Giữ trang bìa giãn dòng đơn và space_after = 0 để toàn bộ khung bìa xanh UEH vừa khít 1 trang
cover_ps = set()
for el in body_el.iterchildren():
    if el.tag == qn('w:sdt'):
        break
    if el.tag == qn('w:p'):
        cover_ps.add(el)

for p in body_el.iter(qn('w:p')):
    if p in cover_ps:
        ppr = p.find(qn('w:pPr'))
        if ppr is None:
            ppr = OxmlElement('w:pPr')
            p.insert(0, ppr)
        sp = ppr.find(qn('w:spacing'))
        if sp is None:
            sp = OxmlElement('w:spacing')
            ppr.append(sp)
        sp.set(qn('w:line'), '240')
        sp.set(qn('w:lineRule'), 'auto')
        sp.set(qn('w:after'), '0')
        continue
    ppr = p.find(qn('w:pPr'))
    if ppr is None:
        ppr = OxmlElement('w:pPr')
        p.insert(0, ppr)
    sp = ppr.find(qn('w:spacing'))
    if sp is None:
        sp = OxmlElement('w:spacing')
        after = [qn('w:' + t) for t in (
            'ind', 'contextualSpacing', 'mirrorIndents', 'suppressOverlap', 'jc',
            'textDirection', 'textAlignment', 'textboxTightWrap', 'outlineLvl', 'divId',
            'cnfStyle', 'rPr', 'sectPr', 'pPrChange'
        )]
        nxt = next((ch for ch in ppr if ch.tag in after), None)
        if nxt is not None:
            nxt.addprevious(sp)
        else:
            ppr.append(sp)
    in_tc = any(a.tag == qn('w:tc') for a in p.iterancestors())
    sp.set(qn('w:line'), '240' if in_tc else '312')  # 1.0 trong bảng, 1.3 trong văn bản
    sp.set(qn('w:lineRule'), 'auto')
    if not in_tc:
        sp.set(qn('w:after'), '60')

# Tinh chỉnh riêng Kết luận (gọn trong 2 trang) và Tài liệu tham khảo (gọn trong 1 trang, treo lề APA)
cur_h1 = ''
for p in d.paragraphs:
    txt = p.text.strip()
    if p.style.name == 'Heading 1':
        cur_h1 = txt
        continue
    if cur_h1 == 'TÀI LIỆU THAM KHẢO' and txt:
        p.paragraph_format.line_spacing = 1.12
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.left_indent = docx.shared.Cm(0.75)
        p.paragraph_format.first_line_indent = docx.shared.Cm(-0.75)
    elif cur_h1 == 'KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN' and txt and not p.style.name.startswith('Heading'):
        p.paragraph_format.line_spacing = 1.10
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(1.5)

c.save(out)
print(f'SAVED: {out} | Chu thich hinh: {n_fig} | Chu thich bang: {n_tab}')
