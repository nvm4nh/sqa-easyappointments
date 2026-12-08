import sys, copy, docx
from docxcompose.composer import Composer
from docx.oxml.ns import qn
tpl, body_path, out = sys.argv[1:4]
d = docx.Document(tpl)
b = d.element.body
children = list(b.iterchildren())
# keep cover + TOC (elements 0..37), drop the rest except final sectPr
for el in children[38:]:
    if el.tag != qn('w:sectPr'):
        b.remove(el)
def set_text(p, text):
    runs = p.runs
    runs[0].text = text
    for r in runs[1:]: r.text = ''
paras = d.paragraphs
for p in paras:
    t = p.text
    if t.startswith('Đề tài:'):
        set_text(p, 'Đề tài: Kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh trực tuyến')
    elif 'Nguyễn Văn A (Trưởng nhóm)' in t:
        set_text(p, t.replace('Nguyễn Văn A (Trưởng nhóm)', 'Khiếu Hoàng Nam Anh (Trưởng nhóm)'))
    elif t.strip() == 'Nguyễn Thị B':
        set_text(p, t.replace('Nguyễn Thị B', 'Phan Tấn Nhật Hoàn'))
    elif t.strip() == 'Nguyễn Thị D':
        set_text(p, t.replace('Nguyễn Thị D', 'Trần Yến Phượng'))
    elif t.strip() == 'Nguyễn Văn E':
        p._element.getparent().remove(p._element)
# page break before body
from docx.enum.text import WD_BREAK
bd = docx.Document(body_path)
from docx.oxml import OxmlElement
for t in bd.tables:
    tp=t._tbl.tblPr
    for el in tp.findall(qn('w:tblStyle')): tp.remove(el)
    borders=OxmlElement('w:tblBorders')
    for side in ('top','left','bottom','right','insideH','insideV'):
        e=OxmlElement('w:'+side); e.set(qn('w:val'),'single'); e.set(qn('w:sz'),'4'); e.set(qn('w:space'),'0'); e.set(qn('w:color'),'auto'); borders.append(e)
    tp.append(borders)
    for el in tp.findall(qn('w:tblW')): tp.remove(el)
    w=OxmlElement('w:tblW'); w.set(qn('w:type'),'pct'); w.set(qn('w:w'),'5000'); tp.append(w)
    lay=OxmlElement('w:tblLayout'); lay.set(qn('w:type'),'autofit'); tp.append(lay)
    for tc in t._tbl.iter(qn('w:tcW')): tc.getparent().remove(tc)
    grid=t._tbl.find(qn('w:tblGrid'))
    if grid is not None:
        for g in grid: g.attrib.pop(qn('w:w'),None)
    # bold header row
    for c in t.rows[0].cells:
        for p in c.paragraphs:
            for r in p.runs: r.bold=True
# page break before each Heading 1
for p in bd.paragraphs:
    if p.style.name == 'Heading 1':
        p.paragraph_format.page_break_before = True
c = Composer(d)
c.append(bd)
for sec in d.sections:
    for part in (sec.footer, sec.first_page_footer, sec.even_page_footer, sec.header):
        for p in part.paragraphs:
            if 'Quản lý dự án' in p.text:
                set_text(p, p.text.replace('Quản lý dự án Thương mại điện tử (ECPM)','Đảm bảo và Kiểm soát Chất lượng Phần mềm'))
c.save(out)
print('saved', out)
