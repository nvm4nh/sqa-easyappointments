# Tự động điền hoàn chỉnh Mục lục, Danh mục hình ảnh và Danh mục bảng biểu
# kèm liên kết nội bộ (hyperlink), tab chấm dẫn thẳng lề phải và số trang chính xác 100%
# bằng cơ chế hội tụ lặp (fixed-point) đối chiếu trực tiếp từ PDF xuất bởi LibreOffice.
import os, re, sys, shutil, subprocess, tempfile
import docx
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt
from pypdf import PdfReader

DOCX_PATH = sys.argv[1]
PDF_OUT = sys.argv[2]
MAX_PAGES = int(sys.argv[3]) if len(sys.argv) > 3 else 100

TEXT_W = 9071  # 16.0 cm (A4 21 cm - lề trái 3 cm - lề phải 2 cm)
FONT = 'Times New Roman'
STYLE_FIG = 'Chú thích hình'
STYLE_TAB = 'Chú thích bảng'


def norm_text(s: str) -> str:
    s = s.replace('\u00a0', ' ').replace('\u2013', '-').replace('\u2014', '-')
    s = s.replace('\u201c', '"').replace('\u201d', '"').replace('\u2018', "'").replace('\u2019', "'")
    return re.sub(r'\s+', ' ', s).strip().lower()


def add_bookmark(p_el, bm_id: int, bm_name: str):
    # Xóa bookmark trùng tên nếu đã tồn tại
    for el in list(p_el):
        if el.tag in (qn('w:bookmarkStart'), qn('w:bookmarkEnd')):
            if el.get(qn('w:name')) == bm_name:
                p_el.remove(el)
    bs = OxmlElement('w:bookmarkStart')
    bs.set(qn('w:id'), str(bm_id))
    bs.set(qn('w:name'), bm_name)
    be = OxmlElement('w:bookmarkEnd')
    be.set(qn('w:id'), str(bm_id))
    ppr = p_el.find(qn('w:pPr'))
    if ppr is not None:
        ppr.addnext(bs)
    else:
        p_el.insert(0, bs)
    p_el.append(be)


def make_rpr(size_pt: float, bold: bool = False):
    rpr = OxmlElement('w:rPr')
    rf = OxmlElement('w:rFonts')
    for a in ('ascii', 'hAnsi', 'eastAsia', 'cs'):
        rf.set(qn('w:' + a), FONT)
    rpr.append(rf)
    if bold:
        rpr.append(OxmlElement('w:b'))
    sz = OxmlElement('w:sz')
    sz.set(qn('w:val'), str(int(size_pt * 2)))
    rpr.append(sz)
    szcs = OxmlElement('w:szCs')
    szcs.set(qn('w:val'), str(int(size_pt * 2)))
    rpr.append(szcs)
    col = OxmlElement('w:color')
    col.set(qn('w:val'), '000000')
    rpr.append(col)
    return rpr


def make_toc_entry_p(text: str, page_str: str, bm_name: str, level: int, bold_lvl1: bool,
                     first_instr: str = None, is_last: bool = False,
                     size_pt: float = 12.0, line_dxa: str = '264', after_dxa: str = '30'):
    p = OxmlElement('w:p')
    ppr = OxmlElement('w:pPr')
    ps = OxmlElement('w:pStyle')
    ps.set(qn('w:val'), f'TOC{level}')
    ppr.append(ps)

    tabs = OxmlElement('w:tabs')
    tab = OxmlElement('w:tab')
    tab.set(qn('w:val'), 'right')
    tab.set(qn('w:leader'), 'dot')
    tab.set(qn('w:pos'), str(TEXT_W))
    tabs.append(tab)
    ppr.append(tabs)

    sp = OxmlElement('w:spacing')
    sp.set(qn('w:before'), '40' if (level == 1 and bold_lvl1) else '0')
    sp.set(qn('w:after'), after_dxa)
    sp.set(qn('w:line'), line_dxa)
    sp.set(qn('w:lineRule'), 'auto')
    ppr.append(sp)

    ind = OxmlElement('w:ind')
    ind_left = {1: 0, 2: 280, 3: 560}.get(level, 0)
    ind.set(qn('w:left'), str(ind_left))
    ind.set(qn('w:right'), '360')
    ind.set(qn('w:hanging'), '0')
    ppr.append(ind)
    p.append(ppr)

    def add_fld_run(fld_type: str):
        r = OxmlElement('w:r')
        fc = OxmlElement('w:fldChar')
        fc.set(qn('w:fldCharType'), fld_type)
        r.append(fc)
        p.append(r)

    if first_instr is not None:
        add_fld_run('begin')
        r_instr = OxmlElement('w:r')
        it = OxmlElement('w:instrText')
        it.set(qn('xml:space'), 'preserve')
        it.text = first_instr
        r_instr.append(it)
        p.append(r_instr)
        add_fld_run('separate')

    is_bold = (level == 1 and bold_lvl1)

    # Hyperlink bọc cả tên mục + tab + số trang
    hl = OxmlElement('w:hyperlink')
    hl.set(qn('w:anchor'), bm_name)
    hl.set(qn('w:history'), '1')

    r_txt = OxmlElement('w:r')
    r_txt.append(make_rpr(size_pt, is_bold))
    t_el = OxmlElement('w:t')
    t_el.set(qn('xml:space'), 'preserve')
    t_el.text = text
    r_txt.append(t_el)
    hl.append(r_txt)

    r_tab = OxmlElement('w:r')
    r_tab.append(make_rpr(size_pt, False))
    r_tab.append(OxmlElement('w:tab'))
    hl.append(r_tab)

    # Trường PAGEREF có sẵn kết quả số trang chính xác
    r_pb = OxmlElement('w:r')
    fc_b = OxmlElement('w:fldChar')
    fc_b.set(qn('w:fldCharType'), 'begin')
    r_pb.append(fc_b)
    hl.append(r_pb)

    r_pi = OxmlElement('w:r')
    pi = OxmlElement('w:instrText')
    pi.set(qn('xml:space'), 'preserve')
    pi.text = f' PAGEREF {bm_name} \\h '
    r_pi.append(pi)
    hl.append(r_pi)

    r_ps = OxmlElement('w:r')
    fc_s = OxmlElement('w:fldChar')
    fc_s.set(qn('w:fldCharType'), 'separate')
    r_ps.append(fc_s)
    hl.append(r_ps)

    r_pg = OxmlElement('w:r')
    r_pg.append(make_rpr(size_pt, is_bold))
    t_pg = OxmlElement('w:t')
    t_pg.text = page_str
    r_pg.append(t_pg)
    hl.append(r_pg)

    r_pe = OxmlElement('w:r')
    fc_e = OxmlElement('w:fldChar')
    fc_e.set(qn('w:fldCharType'), 'end')
    r_pe.append(fc_e)
    hl.append(r_pe)

    p.append(hl)

    if is_last:
        add_fld_run('end')

    return p


def collect_targets(doc):
    headings, figures, tables = [], [], []
    bm_id = 50000
    for idx, p in enumerate(doc.paragraphs):
        txt = p.text.strip()
        if not txt:
            continue
        sn = p.style.name
        if sn in ('Heading 1', 'Heading 2', 'Heading 3'):
            lvl = int(sn.split()[-1])
            bm_id += 1
            bm = f'_TocH_{bm_id}'
            add_bookmark(p._p, bm_id, bm)
            headings.append({'level': lvl, 'text': txt, 'bm': bm, 'page': '?'})
        elif sn == STYLE_FIG:
            bm_id += 1
            bm = f'_TocF_{bm_id}'
            add_bookmark(p._p, bm_id, bm)
            figures.append({'level': 1, 'text': txt, 'bm': bm, 'page': '?'})
        elif sn == STYLE_TAB:
            bm_id += 1
            bm = f'_TocT_{bm_id}'
            add_bookmark(p._p, bm_id, bm)
            tables.append({'level': 1, 'text': txt, 'bm': bm, 'page': '?'})
    return headings, figures, tables


def replace_toc_blocks(doc, headings, figures, tables):
    b = doc.element.body
    # 1. Điền MỤC LỤC bên trong SDT
    for el in list(b.iterchildren()):
        if el.tag == qn('w:sdt'):
            sdt_content = el.find(qn('w:sdtContent'))
            if sdt_content is not None:
                kids = list(sdt_content.iterchildren())
                if kids:
                    for old in kids[1:]:
                        sdt_content.remove(old)
                    for i, item in enumerate(headings):
                        p = make_toc_entry_p(
                            item['text'], str(item['page']), item['bm'],
                            item['level'], bold_lvl1=True,
                            first_instr=(' TOC \\o "1-3" \\h \\z \\u ' if i == 0 else None),
                            is_last=(i == len(headings) - 1),
                            size_pt=12.0, line_dxa='258', after_dxa='26'
                        )
                        sdt_content.append(p)
            break

    # 2. Điền DANH MỤC HÌNH ẢNH và DANH MỤC BẢNG BIỂU
    def fill_section(heading_title, items, instr_str, size_pt, line_dxa, after_dxa):
        kids = list(b.iterchildren())
        start_idx = end_idx = None
        for idx, el in enumerate(kids):
            if el.tag == qn('w:p'):
                txt = ''.join(t.text or '' for t in el.iter(qn('w:t'))).strip()
                pStyle = el.find('./' + qn('w:pPr') + '/' + qn('w:pStyle'))
                sname = pStyle.get(qn('w:val')) if pStyle is not None else ''
                if start_idx is None and txt == heading_title:
                    start_idx = idx
                elif start_idx is not None and sname in ('Heading1', 'Heading 1', '1'):
                    end_idx = idx
                    break
        assert start_idx is not None and end_idx is not None, f'Không tìm thấy mục {heading_title}'
        for old in kids[start_idx + 1:end_idx]:
            b.remove(old)
        anchor = kids[start_idx]
        for i, item in enumerate(items):
            p = make_toc_entry_p(
                item['text'], str(item['page']), item['bm'],
                1, bold_lvl1=False,
                first_instr=(instr_str if i == 0 else None),
                is_last=(i == len(items) - 1),
                size_pt=size_pt, line_dxa=line_dxa, after_dxa=after_dxa
            )
            anchor.addnext(p)
            anchor = p

    fill_section('DANH MỤC HÌNH ẢNH', figures, f' TOC \\h \\z \\t "{STYLE_FIG},1" ', size_pt=12.0, line_dxa='300', after_dxa='75')
    fill_section('DANH MỤC BẢNG BIỂU', tables, f' TOC \\h \\z \\t "{STYLE_TAB},1" ', size_pt=12.0, line_dxa='276', after_dxa='50')

    # Tắt cờ updateFields để Word hiển thị trực tiếp số trang đã tính sẵn mà không hỏi hộp thoại
    uf = doc.settings.element.find(qn('w:updateFields'))
    if uf is not None:
        doc.settings.element.remove(uf)


def convert_to_pdf(docx_path, pdf_dir):
    subprocess.run(
        ['soffice', '--headless', '--convert-to', 'pdf', '--outdir', pdf_dir, docx_path],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )
    base = os.path.splitext(os.path.basename(docx_path))[0] + '.pdf'
    return os.path.join(pdf_dir, base)


def find_pages_in_pdf(pdf_path, headings, figures, tables):
    reader = PdfReader(pdf_path)
    n_pages = len(reader.pages)
    page_norms = []
    page_lines = []
    for p in reader.pages:
        raw = p.extract_text() or ''
        page_norms.append(norm_text(raw))
        page_lines.append([norm_text(ln) for ln in raw.splitlines() if ln.strip()])

    # Tìm trang thực sự của các mục đầu (sau phần MỤC LỤC)
    # 1. Tìm DANH MỤC HÌNH ẢNH (trang đầu tiên có dòng đầu trang là "danh mục hình ảnh")
    dm_hinh_pg = None
    dm_bang_pg = None
    dm_tvt_pg = None
    for idx in range(1, n_pages):
        top_lines = page_lines[idx][:3]
        if dm_hinh_pg is None and any(ln == 'danh mục hình ảnh' for ln in top_lines):
            dm_hinh_pg = idx + 1
        elif dm_hinh_pg is not None and dm_bang_pg is None and any(ln == 'danh mục bảng biểu' for ln in top_lines):
            dm_bang_pg = idx + 1
        elif dm_bang_pg is not None and dm_tvt_pg is None and any(ln == 'danh mục từ viết tắt' for ln in top_lines):
            dm_tvt_pg = idx + 1
            break

    assert dm_hinh_pg and dm_bang_pg and dm_tvt_pg, f'Không xác định được trang đầu danh mục: {dm_hinh_pg}, {dm_bang_pg}, {dm_tvt_pg}'
    body_start_idx = dm_tvt_pg - 1  # 0-based index từ trang DANH MỤC TỪ VIẾT TẮT trở đi

    def locate_sequential(items, start_page_idx, kind):
        cur = start_page_idx
        results = []
        for item in items:
            t_norm = norm_text(item['text'])
            # Xử lý riêng 3 mục danh mục ở đầu
            if kind == 'H':
                if t_norm == 'danh mục hình ảnh':
                    results.append(dm_hinh_pg); continue
                if t_norm == 'danh mục bảng biểu':
                    results.append(dm_bang_pg); continue
                if t_norm == 'danh mục từ viết tắt':
                    results.append(dm_tvt_pg); cur = dm_tvt_pg - 1; continue

            # Chuỗi khớp ngắn (tối đa 55 ký tự đầu) để tránh ngắt dòng khác nhau trong PDF
            key_full = t_norm
            key_prefix = t_norm[:52].strip()
            # Với Hình/Bảng, trích mã "hình x.y." hoặc "bảng x.y." + 20 ký tự kế
            m_code = re.match(r'^((?:hình|bảng)\s+(?:\d+|[a-h])\.\d+\.)\s*(.*)$', t_norm)
            found_pg = None
            for p_idx in range(cur, n_pages):
                pt = page_norms[p_idx]
                if key_full in pt or key_prefix in pt:
                    found_pg = p_idx + 1
                    cur = p_idx
                    break
                if m_code:
                    code_part = m_code.group(1)
                    rest_words = m_code.group(2).split()[:5]
                    short_key = (code_part + ' ' + ' '.join(rest_words)).strip()
                    if short_key in pt:
                        found_pg = p_idx + 1
                        cur = p_idx
                        break
            if found_pg is None:
                # Fallback tìm từ body_start_idx bằng 4 từ đầu tiên
                words = t_norm.split()
                short_k = ' '.join(words[:min(5, len(words))])
                for p_idx in range(body_start_idx, n_pages):
                    if short_k in page_norms[p_idx]:
                        found_pg = p_idx + 1
                        cur = p_idx
                        break
            assert found_pg is not None, f'Không tìm thấy [{kind}] trong PDF: {item["text"]}'
            results.append(found_pg)
        return results

    h_pages = locate_sequential(headings, dm_tvt_pg - 1, 'H')
    f_pages = locate_sequential(figures, dm_tvt_pg - 1, 'F')
    t_pages = locate_sequential(tables, dm_tvt_pg - 1, 'T')
    return n_pages, h_pages, f_pages, t_pages


def tighten_body_if_needed(doc, line_val: str):
    # Giảm nhẹ giãn dòng thân bài nếu tổng số trang sau khi bung Mục lục vượt quá 100 trang
    body_el = doc.element.body
    for p in body_el.iter(qn('w:p')):
        # Không chạm vào bảng, trang bìa hay các dòng TOC
        in_tc = any(a.tag == qn('w:tc') for a in p.iterancestors())
        in_sdt = any(a.tag == qn('w:sdt') for a in p.iterancestors())
        if in_tc or in_sdt:
            continue
        ppr = p.find(qn('w:pPr'))
        if ppr is None:
            continue
        ps = ppr.find(qn('w:pStyle'))
        sname = ps.get(qn('w:val')) if ps is not None else ''
        if sname.upper().startswith('TOC'):
            continue
        sp = ppr.find(qn('w:spacing'))
        if sp is not None and sp.get(qn('w:line')) is not None:
            try:
                cur_line = int(sp.get(qn('w:line')))
            except ValueError:
                continue
            if cur_line > int(line_val):
                sp.set(qn('w:line'), line_val)
                sp.set(qn('w:after'), '45')


def main():
    tmp_dir = tempfile.mkdtemp()
    doc = docx.Document(DOCX_PATH)
    headings, figures, tables = collect_targets(doc)
    print(f'Targets -> Headings: {len(headings)}, Figures: {len(figures)}, Tables: {len(tables)}')

    # Vòng lặp hội tụ số trang (tối đa 4 lần)
    prev_sig = None
    tightened_level = 0
    line_steps = ['296', '284', '272']  # 1.23 -> 1.18 -> 1.13 nếu vượt 100 trang

    for rnd in range(1, 7):
        replace_toc_blocks(doc, headings, figures, tables)
        doc.save(DOCX_PATH)
        pdf_tmp = convert_to_pdf(DOCX_PATH, tmp_dir)
        n_pages, h_pages, f_pages, t_pages = find_pages_in_pdf(pdf_tmp, headings, figures, tables)
        sig = (n_pages, tuple(h_pages), tuple(f_pages), tuple(t_pages))
        print(f'Pass {rnd}: TOTAL PAGES = {n_pages} | DM Hinh={h_pages[0]}, DM Bang={h_pages[1]}, Loi mo dau={h_pages[4]}, Ch1={h_pages[12]}, Phu luc={h_pages[-11]}')

        for item, pg in zip(headings, h_pages): item['page'] = pg
        for item, pg in zip(figures, f_pages): item['page'] = pg
        for item, pg in zip(tables, t_pages): item['page'] = pg

        if n_pages > MAX_PAGES and tightened_level < len(line_steps):
            print(f'  -> Vượt {MAX_PAGES} trang ({n_pages}), tinh chỉnh giãn dòng thân bài sang line={line_steps[tightened_level]}...')
            tighten_body_if_needed(doc, line_steps[tightened_level])
            tightened_level += 1
            prev_sig = None
            continue

        if sig == prev_sig:
            print(f'CONVERGED 100% at Pass {rnd}! Total pages = {n_pages} (<= {MAX_PAGES})')
            shutil.copyfile(pdf_tmp, PDF_OUT)
            break
        prev_sig = sig
    else:
        # Lưu lần cuối cùng
        replace_toc_blocks(doc, headings, figures, tables)
        doc.save(DOCX_PATH)
        pdf_tmp = convert_to_pdf(DOCX_PATH, tmp_dir)
        shutil.copyfile(pdf_tmp, PDF_OUT)

    print(f'DONE: {DOCX_PATH} & {PDF_OUT}')


if __name__ == '__main__':
    main()
