// Trang mẫu bảng điều khiển. Số liệu là dữ liệu mẫu để minh họa, không phải kết quả kiểm thử.
(function () {
  const $ = (id) => document.getElementById(id);
  const LABEL = { ok: 'Đã xác nhận', wait: 'Chờ xác nhận', done: 'Đã khám', cancel: 'Đã hủy' };
  const ICON = {
    home: 'M3 11l9-8 9 8M5 10v10h14V10', cal: 'M3 6h18v15H3zM3 10h18M8 3v4M16 3v4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    doc: 'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM6 21v-2a6 6 0 0 1 12 0v2M12 15v4M10 17h4', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1'
  };
  const MENU = [['Tổng quan', 'home'], ['Lịch hẹn', 'cal'], ['Bệnh nhân', 'user'], ['Dịch vụ khám', 'list'], ['Bác sĩ & giờ làm', 'doc'], ['Báo cáo', 'chart'], ['Cài đặt', 'gear']];
  const WEEK = [
    ['Thứ 2', '07/12', [['08:00', 'Bệnh nhân Một', 'Khám tổng quát', 'done'], ['09:30', 'Bệnh nhân Hai', 'Tái khám', 'ok'], ['10:30', 'Bệnh nhân Ba', 'Khám tổng quát', 'wait'], ['14:00', 'Bệnh nhân Hai', 'Khám tổng quát', 'cancel']]],
    ['Thứ 3', '08/12', [['08:30', 'Bệnh nhân Ba', 'Tái khám', 'ok'], ['13:30', 'Bệnh nhân Một', 'Khám tổng quát', 'wait']]],
    ['Thứ 4', '09/12', [['09:00', 'Bệnh nhân Hai', 'Khám tổng quát', 'ok'], ['10:00', 'Bệnh nhân Một', 'Tái khám', 'cancel'], ['15:00', 'Bệnh nhân Ba', 'Khám tổng quát', 'ok']]],
    ['Thứ 5', '10/12', [['08:00', 'Bệnh nhân Một', 'Tái khám', 'wait']]],
    ['Thứ 6', '11/12', [['09:30', 'Bệnh nhân Ba', 'Khám tổng quát', 'ok'], ['14:30', 'Bệnh nhân Hai', 'Tái khám', 'ok']]],
    ['Thứ 7', '12/12', []]
  ];
  const all = WEEK.flatMap((d) => d[2]);
  const count = (s) => all.filter((a) => a[3] === s).length;
  const today = WEEK[0][2];

  $('menu').innerHTML = MENU.map(([l, ic], i) => `<a href="#" class="${i === 0 ? 'on' : ''}" ${i === 0 ? 'aria-current="page"' : ''}>
    <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[ic]}"/></svg>${l}</a>`).join('');

  const stats = [
    ['Lịch hẹn hôm nay', today.length, `${today.filter((a) => a[3] === 'done').length} đã khám · ${today.filter((a) => a[3] === 'cancel').length} đã hủy`, 'ok'],
    ['Chờ xác nhận', count('wait'), 'Trong tuần này', 'wait'],
    ['Đã hủy', count('cancel'), 'Trong tuần này', 'cancel'],
    ['Bệnh nhân', 3, 'Tổng số hồ sơ', 'done']
  ];
  $('stats').innerHTML = stats.map(([l, v, s, k]) => `<div class="stat"><div class="t">${l}<span class="dot" style="background:var(--${k}-bar)"></span></div>
    <span class="v">${v}</span><small>${s}</small></div>`).join('');

  $('legend').innerHTML = Object.keys(LABEL).map((k) => `<span><i class="${k}"></i>${LABEL[k]}</span>`).join('');

  $('week').innerHTML = WEEK.map(([dow, date, items], i) => `<div class="day"><div class="day-h ${i === 0 ? 'today' : ''}"><span>${dow}</span><span>${date}</span></div>` +
    items.map(([t, who, svc, s]) => `<div class="ap ${s}" title="${LABEL[s]}"><b>${t}</b><span>${who}</span><small>${svc} · ${LABEL[s]}</small></div>`).join('') + '</div>').join('');

  $('upcoming').innerHTML = today.map(([t, who, svc, s]) => `<div class="up"><span class="tm">${t}</span><div><strong>${who}</strong><small>${svc}</small></div>
    <span class="pill ${s}">${LABEL[s]}</span></div>`).join('');

  const btn = $('mode');
  const setDark = (on) => {
    document.body.classList.toggle('dark', on);
    btn.textContent = on ? 'Chế độ sáng' : 'Chế độ tối';
    btn.setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('pk-dark', on ? '1' : '0'); } catch (e) { /* trình duyệt chặn lưu */ }
  };
  let saved = null;
  try { saved = localStorage.getItem('pk-dark'); } catch (e) { /* bỏ qua */ }
  setDark(saved === null ? window.matchMedia('(prefers-color-scheme: dark)').matches : saved === '1');
  btn.addEventListener('click', () => setDark(!document.body.classList.contains('dark')));
})();
