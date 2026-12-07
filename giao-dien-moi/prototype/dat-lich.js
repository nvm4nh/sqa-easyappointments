// Trang mẫu đặt lịch 4 bước. Dữ liệu lấy theo env/seed/seed-data.php, không gọi hệ thống thật.
(function () {
  const SERVICES = [
    { id: 'kt', name: 'Khám tổng quát', cat: 'Nội tổng quát', time: '30 phút', price: '200.000 đ', docs: ['an'] },
    { id: 'tk', name: 'Tái khám', cat: 'Nội tổng quát', time: '15 phút', price: '100.000 đ', docs: ['an'] },
    { id: 'kn', name: 'Khám nhi', cat: 'Nhi khoa', time: '20 phút', price: '150.000 đ', docs: ['binh'] },
    { id: 'dd', name: 'Tư vấn dinh dưỡng nhóm', cat: 'Nhi khoa', time: '60 phút, tối đa 5 người', price: '100.000 đ', docs: ['binh'] }
  ];
  const DOCTORS = {
    an: { name: 'BS. Nguyễn Văn An', ini: 'NA', spec: 'Nội tổng quát', hours: 'Thứ 2 – Thứ 6, 08:00 – 17:00', off: ['Thứ 7', 'CN'],
      slots: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'] },
    binh: { name: 'BS. Lê Thị Bình', ini: 'LB', spec: 'Nhi khoa', hours: 'Thứ 2 – Thứ 7, 07:30 – 12:00', off: ['CN'],
      slots: ['07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00'] }
  };
  const DAYS = [['Thứ 2', '07/12'], ['Thứ 3', '08/12'], ['Thứ 4', '09/12'], ['Thứ 5', '10/12'], ['Thứ 6', '11/12'], ['Thứ 7', '12/12'], ['CN', '13/12']];
  const BUSY = ['09:00', '10:30'];
  const STEP_NAMES = ['Dịch vụ', 'Bác sĩ', 'Ngày giờ', 'Xác nhận'];

  const st = { step: 1, svc: null, doc: null, day: null, time: null, done: false };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svc = () => SERVICES.find((s) => s.id === st.svc);
  const doc = () => (st.doc ? DOCTORS[st.doc] : null);
  const canNext = () => (st.step === 1 && st.svc) || (st.step === 2 && st.doc) || (st.step === 3 && st.time) || st.step === 4;

  function steps() {
    const cur = st.done ? 5 : st.step;
    $('steps').innerHTML = STEP_NAMES.map((n, i) => {
      const k = i + 1;
      const cls = k < cur ? 'done' : k === cur ? 'on' : '';
      return `<li class="${cls}" ${k === cur ? 'aria-current="step"' : ''}><div class="bar"></div>
        <div><span class="num">${k < cur ? '✓' : k}</span><span class="lbl">${n}</span></div></li>`;
    }).join('');
  }

  function body() {
    const b = $('body');
    if (st.done) {
      b.innerHTML = `<div class="ok"><div class="tick" aria-hidden="true">✓</div><h2 style="margin-top:12px">Đặt lịch thành công</h2>
        <p>${esc(svc().name)} với ${esc(doc().name)}, ${st.time} ngày ${st.day}/2026.<br>Email xác nhận đã được gửi. Bạn có thể đổi hoặc hủy lịch qua đường dẫn trong email.</p>
        <button class="btn" type="button" data-act="restart">Đặt lịch khác</button></div>`;
      return;
    }
    if (st.step === 1) {
      b.innerHTML = `<h2>Bạn muốn khám dịch vụ nào?</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">` +
        SERVICES.map((s) => `<button type="button" class="choice ${st.svc === s.id ? 'sel' : ''}" data-svc="${s.id}" aria-pressed="${st.svc === s.id}">
          <span class="cat">${s.cat}</span><span class="name">${s.name}</span><span class="meta">${s.time} · ${s.price}</span></button>`).join('') + '</div>';
    } else if (st.step === 2) {
      b.innerHTML = `<h2>Chọn bác sĩ cho “${esc(svc().name)}”</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">` +
        svc().docs.map((id) => { const d = DOCTORS[id]; return `<button type="button" class="choice doc ${st.doc === id ? 'sel' : ''}" data-doc="${id}" aria-pressed="${st.doc === id}">
          <span class="avatar" aria-hidden="true">${d.ini}</span><span><span class="name" style="display:block">${d.name}</span>
          <span class="cat" style="text-transform:none;letter-spacing:0;font-size:14px">${d.spec}</span><br><span class="meta">${d.hours}</span></span></button>`; }).join('') + '</div>';
    } else if (st.step === 3) {
      const d = doc();
      b.innerHTML = `<h2>Chọn ngày và giờ khám với ${esc(d.name)}</h2>
        <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px">` +
        DAYS.map(([dow, date], i) => { const off = d.off.includes(dow); return `<button type="button" class="slot ${st.day === date ? 'sel' : ''}" data-day="${date}" ${off ? 'disabled' : ''}>
          <span style="display:block;font-size:13px;font-weight:400">${dow}</span><span style="display:block;font-size:20px">${date}</span>
          <span style="display:block;font-size:12px;font-weight:400">${off ? 'Nghỉ' : i === 2 ? 'Còn ít' : 'Còn trống'}</span></button>`; }).join('') +
        `</div><p style="font-weight:600;color:#2F4A53;margin:20px 0 10px">Khung giờ còn trống</p>` +
        (st.day ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px">` +
          d.slots.map((t) => { const busy = BUSY.includes(t); return `<button type="button" class="slot ${busy ? 'busy' : ''} ${st.time === t ? 'sel' : ''}" data-time="${t}" ${busy ? 'disabled aria-label="' + t + ', đã kín"' : ''}>${t}</button>`; }).join('') + '</div>'
          : '<p style="color:var(--muted)">Chọn ngày trước để xem giờ trống.</p>');
    } else {
      const s = svc(), d = doc();
      b.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:24px">
        <form class="form" onsubmit="return false"><h2 class="full">Thông tin bệnh nhân</h2>
          <label>Họ<input value="Bệnh nhân" autocomplete="family-name"></label><label>Tên<input value="Một" autocomplete="given-name"></label>
          <label>Số điện thoại<input value="0900000001" inputmode="tel"></label><label>Email<input value="bn1@test.local" type="email"></label>
          <label class="full">Triệu chứng hoặc ghi chú (không bắt buộc)<textarea rows="3"></textarea></label></form>
        <aside class="summary"><h3 style="margin:0;font-size:17px">Tóm tắt lịch hẹn</h3>
          <div><span>Dịch vụ</span><strong>${s.name}</strong></div><div><span>Bác sĩ</span><strong>${d.name}</strong></div>
          <div><span>Thời gian</span><strong>${st.time}, ${st.day}/2026</strong></div>
          <div style="border-top:1px solid var(--line);padding-top:14px"><span>Chi phí dự kiến</span><strong style="color:var(--link)">${s.price}</strong></div></aside></div>`;
    }
  }

  function nav() {
    $('navrow').hidden = st.done;
    $('back').disabled = st.step === 1;
    $('next').disabled = !canNext();
    $('next').textContent = st.step === 4 ? 'Xác nhận đặt lịch' : 'Tiếp tục';
    $('hint').textContent = ['', 'Chọn một dịch vụ để tiếp tục', 'Chọn bác sĩ bạn muốn khám',
      st.day ? 'Chọn một khung giờ' : 'Chọn ngày khám trước', 'Kiểm tra lại thông tin trước khi xác nhận'][st.step];
  }

  function render() { steps(); body(); nav(); }

  $('body').addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;
    if (t.dataset.svc) { const s = SERVICES.find((x) => x.id === t.dataset.svc); Object.assign(st, { svc: s.id, doc: s.docs[0], day: null, time: null }); }
    if (t.dataset.doc) st.doc = t.dataset.doc;
    if (t.dataset.day) Object.assign(st, { day: t.dataset.day, time: null });
    if (t.dataset.time) st.time = t.dataset.time;
    if (t.dataset.act === 'restart') Object.assign(st, { step: 1, svc: null, doc: null, day: null, time: null, done: false });
    render();
  });
  $('back').addEventListener('click', () => { st.step = Math.max(1, st.step - 1); render(); });
  $('next').addEventListener('click', () => { if (!canNext()) return; if (st.step === 4) st.done = true; else st.step += 1; render(); });
  render();
})();
