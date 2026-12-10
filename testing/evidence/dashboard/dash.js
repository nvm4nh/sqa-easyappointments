const {chromium}=require('playwright');
const mods=[['M1 Đặt lịch online',5,2],['M2 Đổi/hủy lịch',2,2],['M3 Quản lý lịch hẹn',5,0],['M4 Loại khám',5,0],['M5 Bác sĩ, giờ làm',5,0],['M6 Bệnh nhân',2,2],['M7 Tài khoản, phân quyền',13,7],['M8 REST API',3,2],['M9 Cài đặt đặt lịch',4,0]];
const sev=[['Critical',1,'#dc3c3d','#fff'],['Major',9,'#f18a59','#fff'],['Minor',6,'#fbb315','#0b0b0b'],['Trivial',0,'#ccc','#000']];
const G='#0aac23',R='#dc3c3d',T='#191919',T2='#666';
let s='';const W=1100,H=600;
s+=`<text x="20" y="30" font-size="20" font-weight="700" fill="${T}">Dashboard kết quả kiểm thử – Easy!Appointments 1.6.1 (chạy 04–05/12/2026)</text>`;
// KPIs
const k=[['59','test case đã chạy'],['44','đạt'],['15','không đạt'],['74,6%','tỉ lệ đạt'],['16','lỗi (BUG-01..16)']];
k.forEach((v,i)=>{const x=20+i*212;s+=`<rect x="${x}" y="48" width="200" height="70" rx="6" fill="#f4f4f4"/><text x="${x+14}" y="88" font-size="28" font-weight="700" fill="${T}">${v[0]}</text><text x="${x+14}" y="108" font-size="13" fill="${T2}">${v[1]}</text>`;});
// left panel
s+=`<text x="20" y="152" font-size="15" font-weight="700" fill="${T}">Số test case đạt / không đạt theo module</text>`;
s+=`<rect x="20" y="162" width="12" height="12" rx="2" fill="${G}"/><text x="38" y="173" font-size="13" fill="${T}">Đạt</text><rect x="80" y="162" width="12" height="12" rx="2" fill="${R}"/><text x="98" y="173" font-size="13" fill="${T}">Không đạt</text>`;
const x0=200,sc=17,bh=26,y0=188;
for(let g=0;g<=20;g+=5){const x=x0+g*sc;s+=`<line x1="${x}" y1="${y0-4}" x2="${x}" y2="${y0+mods.length*40}" stroke="#e6e6e6"/><text x="${x}" y="${y0+mods.length*40+16}" font-size="11" fill="${T2}" text-anchor="middle">${g}</text>`;}
mods.forEach((m,i)=>{const y=y0+i*40;s+=`<text x="${x0-8}" y="${y+18}" font-size="13" fill="${T}" text-anchor="end">${m[0]}</text>`;
 const wp=m[1]*sc,wf=m[2]*sc;s+=`<rect x="${x0}" y="${y}" width="${wp}" height="${bh}" rx="3" fill="${G}"/>`;
 if(wf)s+=`<rect x="${x0+wp+2}" y="${y}" width="${wf-2}" height="${bh}" rx="3" fill="${R}"/>`;
 s+=`<text x="${x0+wp+wf+8}" y="${y+18}" font-size="13" fill="${T}">${m[1]}/${m[1]+m[2]}${m[2]?'  ('+m[2]+' không đạt)':''}</text>`;});
// right panel
const rx=680;s+=`<text x="${rx}" y="152" font-size="15" font-weight="700" fill="${T}">Số lỗi theo mức độ (16 lỗi)</text>`;
const bx=rx+80,bs=34;
sev.forEach((v,i)=>{const y=188+i*50;s+=`<text x="${bx-8}" y="${y+22}" font-size="14" fill="${T}" text-anchor="end">${v[0]}</text>`;
 if(v[1])s+=`<rect x="${bx}" y="${y}" width="${v[1]*bs}" height="32" rx="3" fill="${v[2]}"/>`;
 s+=`<text x="${bx+v[1]*bs+8}" y="${y+22}" font-size="14" font-weight="700" fill="${T}">${v[1]}</text>`;});
s+=`<text x="${rx}" y="410" font-size="12" fill="${T2}">Critical: BUG-11. Major: BUG-03, 04, 06, 08, 09, 10, 13, 14, 15.</text>`;
s+=`<text x="${rx}" y="428" font-size="12" fill="${T2}">Minor: BUG-01, 02, 05, 07, 12, 16. BUG-15, 16 phát hiện khi đo tin cậy 09/12.</text>`;
s+=`<text x="${rx}" y="456" font-size="12" fill="${T2}">Lỗi theo module: M7: 6 · M1: 3 · M8: 3 · M2: 2 · M6: 2 · M3, M4, M5, M9: 0</text>`;
s+=`<text x="20" y="${H-14}" font-size="11" fill="${T2}">Nguồn: testing/evidence/ket-qua-chay-2026-12-04.md, ket-qua-chay-2026-12-05.md; GitHub Issues #28–#50 (nhãn bug). Số liệu thật, không ước lượng.</text>`;
const html=`<html><body style="margin:0;background:#fff;font-family:Arial,'DejaVu Sans',sans-serif"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${s}</svg></body></html>`;
require('fs').writeFileSync('dash.html',html);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:2});await p.setContent(html);await p.screenshot({path:'dashboard-ket-qua.png'});await b.close();})();
