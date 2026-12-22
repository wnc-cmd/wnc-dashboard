/* =====================================================================
 *  manager.js - Manager view: every case (Redmine issue · tracked mail · ITCR request) with ONE owner who follows it until it is closed.
 *  Filters: time (day / month / year / custom range) · person · source · status.  Linked cases (same CR / #Redmine / MO / DN / mail subject) form one "problem".
 *  Built in the browser from window.DASHBOARD_DATA (redmine, unreplied, itcr) - no extra data file; refreshed by the daily update.
 * ===================================================================== */
(function(){
"use strict";
const TXT={
 "🧭 Manager view":["🧭 Manager view","🧭 Góc nhìn quản lý","🧭 管理者視角","🧭 Vista del gerente"],
 "Every case has one owner who follows it until it is closed. Opened date = date the case was created / received.":["Every case has one owner who follows it until it is closed. Opened date = date the case was created / received.","Mỗi vấn đề có một người chịu trách nhiệm theo dõi đến khi đóng. Ngày mở = ngày tạo / nhận.","每個案件有一位負責人追蹤到結案。開始日＝建立／收件日。","Cada caso tiene un responsable que lo sigue hasta cerrarlo. Fecha de apertura = fecha de creación / recepción."],
 "Time":["Time","Thời gian","時間","Tiempo"],"Day":["Day","Ngày","日","Día"],"Month":["Month","Tháng","月","Mes"],"Year":["Year","Năm","年","Año"],
 "Today":["Today","Hôm nay","今天","Hoy"],"Last 7 days":["Last 7 days","7 ngày qua","近 7 天","Últimos 7 días"],"Last 30 days":["Last 30 days","30 ngày qua","近 30 天","Últimos 30 días"],
 "This month":["This month","Tháng này","本月","Este mes"],"This year":["This year","Năm nay","今年","Este año"],"All time":["All time","Tất cả","全部","Todo"],
 "Person":["Person","Người","人員","Persona"],"Whole team":["Whole team","Cả nhóm","全組","Todo el equipo"],"Source":["Source","Nguồn","來源","Fuente"],"All sources":["All sources","Tất cả nguồn","全部來源","Todas las fuentes"],
 "Status":["Status","Trạng thái","狀態","Estado"],"All statuses":["All statuses","Mọi trạng thái","全部狀態","Todos"],"Open (not closed)":["Open (not closed)","Đang mở (chưa đóng)","未結案","Abiertos"],"Closed":["Closed","Đã đóng","已結案","Cerrados"],
 "Mail not replied":["Mail not replied","Mail chưa trả lời","郵件未回覆","Correo sin respuesta"],"Overdue / stale":["Overdue / stale","Quá hạn / tồn đọng","逾期／滯留","Vencidos / estancados"],
 "Cases":["Cases","Vấn đề","案件","Casos"],"Open":["Open","Đang mở","未結","Abiertos"],"Unreplied mails":["Unreplied mails","Mail chưa trả lời","未回覆郵件","Correos sin respuesta"],
 "Linked problems still open":["Linked problems still open","Vấn đề liên kết còn mở","仍未結的關聯問題","Problemas vinculados abiertos"],
 "in the selected period":["in the selected period","trong khoảng đã chọn","在所選期間","en el periodo"],
 "closed":["closed","đã đóng","已結案","cerrados"],"replied":["replied","đã trả lời","已回覆","respondidos"],"no reply needed":["no reply needed","không cần trả lời","無須回覆","sin respuesta requerida"],"handed off":["handed off","đã chuyển người khác","已轉交","derivados"],
 "Cases over time — click a bar to zoom in":["Cases over time — click a bar to zoom in","Số vấn đề theo thời gian — bấm cột để phóng to","案件趨勢 — 點選長條放大","Casos en el tiempo — clic en una barra"],
 "Closed ":["Closed ","Đã đóng ","已結案 ","Cerrados "],"Still open":["Still open","Còn mở","未結","Abiertos"],
 "By person and source (open / total) — click a row to filter":["By person and source (open / total) — click a row to filter","Theo người và nguồn (mở / tổng) — bấm dòng để lọc","依人員與來源（未結／總數）— 點選列篩選","Por persona y fuente (abiertos / total) — clic en fila"],
 "Total":["Total","Tổng","合計","Total"],"Closed rate":["Closed rate","Tỷ lệ đóng","結案率","% cerrado"],
 "Cases list (oldest open first)":["Cases list (oldest open first)","Danh sách vấn đề (mở lâu nhất trước)","案件清單（最久未結優先）","Lista de casos (más antiguos primero)"],
 "Linked problems (same CR / #Redmine / MO / DN / mail subject)":["Linked problems (same CR / #Redmine / MO / DN / mail subject)","Vấn đề liên kết (cùng CR / #Redmine / MO / DN / tiêu đề mail)","關聯問題（相同 CR／#Redmine／MO／DN／郵件主旨）","Problemas vinculados (mismo CR / #Redmine / MO / DN / asunto)"],
 "Cases view":["Cases view","Xem theo vấn đề","案件檢視","Vista de casos"],"Problems view":["Problems view","Xem theo chuỗi liên kết","問題檢視","Vista de problemas"],
 "Owner (follows to the end)":["Owner (follows to the end)","Người chịu trách nhiệm (theo dõi đến cùng)","負責人（追蹤到結案）","Responsable (hasta el cierre)"],
 "Opened":["Opened","Ngày mở","開始日","Apertura"],"Age (days)":["Age (days)","Tuổi (ngày)","天數","Edad (días)"],"State":["State","Tình trạng","狀態","Estado"],"Title":["Title","Tiêu đề","標題","Título"],
 "Linked":["Linked","Liên kết","關聯","Vinculados"],"Items":["Items","Số mục","項目數","Elementos"],"Sources":["Sources","Nguồn","來源","Fuentes"],"Show more":["Show more","Xem thêm","顯示更多","Ver más"],
 "Nothing matches the filters":["Nothing matches the filters","Không có dữ liệu khớp bộ lọc","沒有符合條件的資料","Nada coincide con los filtros"],
 "Export CSV":["Export CSV","Xuất CSV","匯出 CSV","Exportar CSV"],
 "Overdue / stale = ITCR past due date · Redmine open ≥ 7 days · mail unreplied ≥ 2 days. Mail = tracked duty-mailbox mails since 21/09/2026.":["Overdue / stale = ITCR past due date · Redmine open ≥ 7 days · mail unreplied ≥ 2 days. Mail = tracked duty-mailbox mails since 21/09/2026.","Quá hạn / tồn đọng = ITCR quá hạn · Redmine mở ≥ 7 ngày · mail chưa trả lời ≥ 2 ngày. Mail = mail hộp thư trực được theo dõi từ 21/09/2026.","逾期／滯留＝ITCR 超過期限・Redmine 未結 ≥ 7 天・郵件未回覆 ≥ 2 天。郵件＝自 2026/09/21 起追蹤的值班信箱郵件。","Vencido / estancado = ITCR fuera de plazo · Redmine abierto ≥ 7 días · correo sin respuesta ≥ 2 días. Correo = buzón de guardia desde 21/09/2026."],
 "unit":["unit","đơn vị","單位","unidad"],"From":["From","Từ","從","Desde"],"To":["To","Đến","到","Hasta"],"Reply status":["Reply status","Trả lời","回覆狀態","Respuesta"],
 "Not replied":["Not replied","Chưa trả lời","未回覆","Sin responder"],"Replied":["Replied","Đã trả lời","已回覆","Respondido"],"No reply needed":["No reply needed","Không cần trả lời","無須回覆","No requiere"],"Handed off":["Handed off","Đã chuyển","已轉交","Derivado"],
 "Redmine":["Redmine","Redmine","Redmine","Redmine"],"Mail":["Mail","Mail","郵件","Correo"],"ITCR":["ITCR","ITCR","ITCR","ITCR"]
};
const LI={en:0,vi:1,zh:2,es:3};
const lang=()=>window.getLang?window.getLang():"vi";
const t=s=>{ const r=TXT[s]; return r?(r[LI[lang()]||0]||s):s; };
const x=s=>esc(t(s));
const SRCS=["Redmine","Mail","ITCR"]; const SCOL={Redmine:"#7A5FD0",Mail:"#007F9F",ITCR:"#B565A7"};
const MS={unit:"month",from:"",to:"",preset:"year",person:"all",src:"all",st:"all",view:"cases",limit:25};
const dayN=(a,b)=>Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5);
const normSubj=s=>String(s||"").toLowerCase().replace(/^(\s*(re|fw|fwd|回覆|答复|trả lời|tr[aả] l[oờ]i)\s*:\s*)+/i,"").replace(/\s+/g," ").trim();
const KEYRE=[/CR\d{9}/gi,/#\d{5}/g,/NN1[A-Z0-9]{9}/gi,/\b1[789]\d{5}\b/g];
const CLOSEDV=new Set(["ANSWERED","FYI","CLOSURE","SUPERSEDED"]), UNREP=new Set(["OPEN","NEW","UNCLEAR"]);
let CASES=[], GROUPS=[];

function build(){
  const idOf=n=>{ const k=String(n||"").toLowerCase().trim(); const m=D.members.find(m=>m.name.toLowerCase()===k||m.id===k); return m?m.id:""; };
  const cs=[];
  (D.redmine||[]).forEach(r=>{ const closed=isClosed(r); cs.push({src:"Redmine",ref:"#"+r.issue,title:r.title,owner:r.member,opened:r.date,closed:closed,closeDate:r.closed||"",state:r.status+(r.category?" · "+r.category:""),
     stale:!closed&&dayN(r.date,todayStr)>=7,keys:["#"+r.issue]}); });
  (D.itcr||[]).forEach(r=>{ const closed=r.status==="Done"; const due=r.due||""; cs.push({src:"ITCR",ref:r.id,title:r.title,owner:r.member||idOf(r.developer)||idOf(r.responsible)||"mark",opened:r.created,closed:closed,closeDate:r.done||"",
     state:r.stage+(r.pending?" · → "+r.pending:"")+(due?" · due "+due.slice(5):""),stale:!closed&&!!due&&due<todayStr,keys:[r.id.toUpperCase()]}); });
  (D.unreplied||[]).forEach((m,i)=>{ const v=m.v||"NEW"; const closed=CLOSEDV.has(v); const cls=v==="ANSWERED"?"replied":v==="HANDOFF"?"handoff":UNREP.has(v)?"unreplied":"noreply";
     const own=(m.as&&m.as[0])||"angel"; cs.push({src:"Mail",ref:m.sd||"",title:m.subj,owner:own,opened:m.sd,closed:closed,closeDate:"",state:t(cls==="replied"?"Replied":cls==="handoff"?"Handed off":cls==="unreplied"?"Not replied":"No reply needed")+(m.hd&&m.hd.length?" · "+m.hd.map(nameOf).join(", "):""),
     mailCls:cls,stale:cls==="unreplied"&&dayN(m.sd,todayStr)>=2,keys:["S:"+normSubj(m.subj)].filter(k=>k.length>17&&!/edi\.loader|處理結果|處理有異常/.test(k))}); });
  cs.forEach((c,i)=>{ c.id=i; const txt=c.title||""; KEYRE.forEach(re=>{ (txt.match(re)||[]).forEach(k=>{ k=k.toUpperCase(); if(!c.keys.includes(k)) c.keys.push(k); }); }); });
  // union-find over shared keys
  const par=cs.map((_,i)=>i), find=i=>par[i]===i?i:(par[i]=find(par[i])), uni=(a,b)=>{ a=find(a); b=find(b); if(a!==b) par[b]=a; }; const seen={};
  cs.forEach(c=>c.keys.forEach(k=>{ if(k in seen) uni(seen[k],c.id); else seen[k]=c.id; }));
  const g={}; cs.forEach(c=>{ (g[find(c.id)]=g[find(c.id)]||[]).push(c); });
  GROUPS=Object.values(g).map((L,i)=>{ L.sort((a,b)=>(a.opened||"").localeCompare(b.opened||"")); const first=L[0];
    const o={id:i,items:L,owner:first.owner,opened:first.opened,closed:L.every(c=>c.closed),srcs:[...new Set(L.map(c=>c.src))],stale:L.some(c=>c.stale&&!c.closed)}; L.forEach(c=>{ c.grp=o; }); return o; });
  CASES=cs;
}
function presetRange(p){
  const y=todayStr.slice(0,4), m=todayStr.slice(0,7);
  return p==="today"?[todayStr,todayStr]:p==="7"?[addDays(todayStr,-6),todayStr]:p==="30"?[addDays(todayStr,-29),todayStr]:p==="month"?[m+"-01",todayStr]:p==="year"?[y+"-01-01",todayStr]:["2000-01-01",todayStr];
}
function rng(){ if(MS.preset==="custom"&&MS.from&&MS.to) return MS.from<=MS.to?[MS.from,MS.to]:[MS.to,MS.from]; return presetRange(MS.preset); }
const stOK=(c,closed,unrep,stale)=>MS.st==="all"||(MS.st==="open"&&!closed)||(MS.st==="closed"&&closed)||(MS.st==="unreplied"&&unrep)||(MS.st==="stale"&&stale);
function filtered(){
  const [a,b]=rng();
  return CASES.filter(c=>c.opened&&c.opened>=a&&c.opened<=b&&(MS.person==="all"||c.owner===MS.person)&&(MS.src==="all"||c.src===MS.src)&&stOK(c,c.closed,c.mailCls==="unreplied",c.stale));
}
const bucket=d=>MS.unit==="year"?d.slice(0,4):MS.unit==="month"?d.slice(0,7):d;
function keysBetween(a,b){
  const out=[]; if(MS.unit==="year"){ for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++) out.push(""+y); }
  else if(MS.unit==="month"){ let y=+a.slice(0,4), m=+a.slice(5,7); while(y<+b.slice(0,4)||(y===+b.slice(0,4)&&m<=+b.slice(5,7))){ out.push(y+"-"+pad(m)); if(++m>12){m=1;y++;} } }
  else { let d=a; while(d<=b&&out.length<400){ out.push(d); d=addDays(d,1); } }
  return out;
}
const kcard=(label,val,color,icon,foot)=>kpiCard({label:x(label),value:val,color,icon,foot:foot||""});
const tagOf=c=>`<span class="tag" style="background:${SCOL[c.src]}22;color:${SCOL[c.src]}">${x(c.src)}</span>`;
function stateTag(c){ const cls=c.closed?"ac-ok":c.stale?"ac-r":c.mailCls==="unreplied"?"ac-r":"ac-n"; return `<span class="tag ${cls}">${esc(c.state)}</span>`; }

function render(){
  const pane=document.getElementById("pane-manager"); if(!pane) return;
  const tb=document.querySelector('.tab[data-tab="manager"]'); if(tb) tb.textContent=t("🧭 Manager view");
  const [a,b]=rng(); const F=filtered(); const open=F.filter(c=>!c.closed), cl=F.length-open.length;
  const mails=F.filter(c=>c.src==="Mail"), unrep=mails.filter(c=>c.mailCls==="unreplied");
  const gOpen=new Set(F.filter(c=>c.grp.items.length>1&&!c.grp.closed).map(c=>c.grp.id)).size;
  const persons=D.members.map(m=>[m.id,m.name]);
  const sel=(id,opts,cur)=>`<select class="search" id="${id}">${opts.map(o=>`<option value="${esc(o[0])}"${o[0]===cur?" selected":""}>${esc(o[1])}</option>`).join("")}</select>`;
  const pb=(k,l)=>`<button class="btn sm ${MS.preset===k?"on":""}" data-mg="preset" data-v="${k}">${x(l)}</button>`;
  const ub=(k,l)=>`<button class="btn sm ${MS.unit===k?"on":""}" data-mg="unit" data-v="${k}">${x(l)}</button>`;
  // chart
  const keys=keysBetween(a<"2020-01-01"?(F.map(c=>c.opened).sort()[0]||todayStr):a,b).slice(-60); const cnt={}; keys.forEach(k=>cnt[k]={o:0,c:0});
  F.forEach(c=>{ const k=bucket(c.opened); if(cnt[k]) cnt[k][c.closed?"c":"o"]++; }); const mx=Math.max(1,...keys.map(k=>cnt[k].o+cnt[k].c));
  const bars=keys.map(k=>{ const v=cnt[k], T=v.o+v.c; const lab=MS.unit==="day"?k.slice(5):MS.unit==="month"?k.slice(2):k;
    return `<div class="hcol ${MS.unit!=="day"?"clk":""}" ${MS.unit!=="day"?`data-mg="zoom" data-v="${k}"`:""}><div class="hv">${T||""}</div><div class="hbar" data-tip="${esc(k)}: ${v.o} ${t("Still open")} · ${v.c} ${t("closed")}"><div class="hseg" style="height:${v.o/mx*100}%;background:#E0524F"></div><div class="hseg" style="height:${v.c/mx*100}%;background:#019C7C"></div></div><div class="hl">${esc(lab)}</div></div>`; }).join("");
  // per-source tiles
  const tile=s=>{ const L=F.filter(c=>c.src===s), o=L.filter(c=>!c.closed).length; let extra="";
    if(s==="Mail"){ const n=k=>L.filter(c=>c.mailCls===k).length; extra=`<div class="mgsub"><b style="color:var(--red)">${n("unreplied")}</b> ${x("Not replied")} · ${n("replied")} ${x("replied")} · ${n("noreply")} ${x("no reply needed")} · ${n("handoff")} ${x("handed off")}</div>`; }
    return `<div class="mgtile" style="border-top:4px solid ${SCOL[s]}"><div class="mgt">${x(s)}</div><div class="mgn">${L.length}</div><div class="mgsub"><b>${o}</b> ${x("Open")} · ${L.length-o} ${x("closed")}${L.length?` · ${Math.round((L.length-o)/L.length*100)}%`:""}</div>${extra}</div>`; };
  // matrix
  const mrows=D.members.map(m=>{ const row=SRCS.map(s=>{ const L=F.filter(c=>c.owner===m.id&&c.src===s); return [L.filter(c=>!c.closed).length,L.length]; }); const O=row.reduce((p,q)=>p+q[0],0), T=row.reduce((p,q)=>p+q[1],0);
    return {m,row,O,T}; }).filter(r=>r.T||MS.person===r.m.id).sort((p,q)=>q.O-p.O);
  const mmax=Math.max(1,...mrows.map(r=>r.T));
  const matrix=`<table><thead><tr><th class="ns">${x("Person")}</th>${SRCS.map(s=>`<th class="ns">${x(s)}</th>`).join("")}<th class="ns">${x("Total")}</th><th class="ns">${x("Closed rate")}</th></tr></thead><tbody>`+
    mrows.map(r=>`<tr class="clkrow" data-mg="person" data-v="${esc(r.m.id)}"><td><b>${esc(r.m.name)}</b></td>${r.row.map(q=>`<td>${q[0]?`<b style="color:var(--red)">${q[0]}</b>`:"0"} / ${q[1]}</td>`).join("")}<td><div style="display:flex;align-items:center;gap:8px"><b>${r.O}</b>/${r.T}<span class="mgbar"><i style="width:${r.T/mmax*100}%"><u style="width:${r.T?(r.T-r.O)/r.T*100:0}%"></u></i></span></div></td><td>${r.T?Math.round((r.T-r.O)/r.T*100)+"%":"—"}</td></tr>`).join("")+`</tbody></table>`;
  // list
  let listHtml;
  if(MS.view==="cases"){
    const L=F.slice().sort((p,q)=>(p.closed-q.closed)||(p.opened||"").localeCompare(q.opened||"")); const shown=L.slice(0,MS.limit);
    listHtml=`<table><thead><tr><th class="ns">${x("Source")}</th><th class="ns">Ref</th><th class="ns">${x("Title")}</th><th class="ns">${x("Owner (follows to the end)")}</th><th class="ns">${x("Opened")}</th><th class="ns">${x("Age (days)")}</th><th class="ns">${x("State")}</th><th class="ns">${x("Linked")}</th></tr></thead><tbody>`+
     (shown.map(c=>`<tr><td>${tagOf(c)}</td><td><b>${esc(c.src==="Mail"?"":c.ref)}</b></td><td class="wrapc">${esc((c.title||"").slice(0,120))}</td><td>${esc(nameOf(c.owner))}</td><td>${esc(c.opened||"")}</td><td>${c.closed?"—":dayN(c.opened,todayStr)}</td><td>${stateTag(c)}</td><td>${c.grp.items.length>1?`<span class="tag ac-n" title="${esc(c.grp.items.map(i=>i.src+" "+i.ref).join(" | "))}">🔗 ${c.grp.items.length}</span>`:""}</td></tr>`).join("")||`<tr><td colspan="8">${x("Nothing matches the filters")}</td></tr>`)+`</tbody></table>`+(L.length>shown.length?`<div style="text-align:center;margin-top:10px"><button class="btn" data-mg="more">${x("Show more")} (${L.length-shown.length})</button></div>`:"");
  } else {
    const [a2,b2]=[a,b]; const G=GROUPS.filter(g=>g.items.length>1&&g.opened>=a2&&g.opened<=b2&&(MS.person==="all"||g.owner===MS.person)&&(MS.src==="all"||g.srcs.includes(MS.src))&&
      (MS.st==="all"||(MS.st==="open"&&!g.closed)||(MS.st==="closed"&&g.closed)||(MS.st==="stale"&&g.stale)||(MS.st==="unreplied"&&g.items.some(c=>c.mailCls==="unreplied")))).sort((p,q)=>(p.closed-q.closed)||(p.opened||"").localeCompare(q.opened||""));
    const shown=G.slice(0,MS.limit);
    listHtml=`<table><thead><tr><th class="ns">${x("Owner (follows to the end)")}</th><th class="ns">${x("Opened")}</th><th class="ns">${x("Age (days)")}</th><th class="ns">${x("Status")}</th><th class="ns">${x("Items")}</th><th class="ns">${x("Linked")}</th></tr></thead><tbody>`+
     (shown.map(g=>`<tr><td><b>${esc(nameOf(g.owner))}</b></td><td>${esc(g.opened)}</td><td>${g.closed?"—":dayN(g.opened,todayStr)}</td><td><span class="tag ${g.closed?"ac-ok":g.stale?"ac-r":"ac-n"}">${x(g.closed?"Closed":"Open")}</span></td><td>${g.items.length}</td><td class="wrapc">${g.items.map(c=>`<div>${tagOf(c)} <b>${esc(c.src==="Mail"?c.opened:c.ref)}</b> ${esc((c.title||"").slice(0,70))} ${stateTag(c)}</div>`).join("")}</td></tr>`).join("")||`<tr><td colspan="6">${x("Nothing matches the filters")}</td></tr>`)+`</tbody></table>`+(G.length>shown.length?`<div style="text-align:center;margin-top:10px"><button class="btn" data-mg="more">${x("Show more")} (${G.length-shown.length})</button></div>`:"");
  }
  pane.innerHTML=
   `<span class="section-note">🧭 ${x("Every case has one owner who follows it until it is closed. Opened date = date the case was created / received.")}</span>
    <div class="card" style="margin-bottom:16px"><div class="mgbar2">
      <div><span class="lbl">${x("Time")}</span> ${pb("today","Today")}${pb("7","Last 7 days")}${pb("30","Last 30 days")}${pb("month","This month")}${pb("year","This year")}${pb("all","All time")}</div>
      <div><span class="lbl">${x("From")}</span> <input type="date" class="search" id="mgFrom" value="${esc(a<"2020"?"":a)}"> <span class="lbl">${x("To")}</span> <input type="date" class="search" id="mgTo" value="${esc(b)}"></div>
      <div><span class="lbl">${x("unit")}</span> ${ub("day","Day")}${ub("month","Month")}${ub("year","Year")}</div>
      <div><span class="lbl">${x("Person")}</span> ${sel("mgPerson",[["all",t("Whole team")],...persons],MS.person)}
        <span class="lbl">${x("Source")}</span> ${sel("mgSrc",[["all",t("All sources")],...SRCS.map(s=>[s,t(s)])],MS.src)}
        <span class="lbl">${x("Status")}</span> ${sel("mgSt",[["all",t("All statuses")],["open",t("Open (not closed)")],["closed",t("Closed")],["unreplied",t("Mail not replied")],["stale",t("Overdue / stale")]],MS.st)}</div>
    </div><div class="hint" style="margin-top:8px">${x("Overdue / stale = ITCR past due date · Redmine open ≥ 7 days · mail unreplied ≥ 2 days. Mail = tracked duty-mailbox mails since 21/09/2026.")}</div></div>
    <div class="grid kpis">${kcard("Cases",F.length.toLocaleString(),"var(--teal)","table",`<span>${esc(a<"2020"?"…":a)} → ${esc(b)}</span>`)}${kcard("Open",open.length.toLocaleString(),"var(--red)","clock",`<span>${cl} ${x("closed")}${F.length?` · ${Math.round(cl/F.length*100)}%`:""}</span>`)}${kcard("Unreplied mails",unrep.length.toLocaleString(),"var(--gold)","mail",`<span>${mails.length} ${x("Mail")}</span>`)}${kcard("Linked problems still open",gOpen.toLocaleString(),"var(--purple)","users",`<span>${x("in the selected period")}</span>`)}</div>
    <div class="mgtiles">${SRCS.map(tile).join("")}</div>
    <div class="grid" style="margin-top:16px;grid-template-columns:1fr"><div class="card"><div class="toolbar"><div><h2><span class="ico">${I.trend}</span>${x("Cases over time — click a bar to zoom in")}</h2><div class="hint"><span class="lg"><i style="background:#E0524F"></i>${x("Still open")}</span> <span class="lg"><i style="background:#019C7C"></i>${x("Closed ")}</span></div></div></div><div class="hchart">${bars}</div></div>
      <div class="card"><h2><span class="ico">${I.users}</span>${x("By person and source (open / total) — click a row to filter")}</h2><div class="tbl-scroll" style="max-height:380px">${matrix}</div></div></div>
    <div class="card" style="margin-top:16px"><div class="toolbar"><div><h2><span class="ico">${I.table}</span>${x(MS.view==="cases"?"Cases list (oldest open first)":"Linked problems (same CR / #Redmine / MO / DN / mail subject)")}</h2></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ${MS.view==="cases"?"on":""}" data-mg="view" data-v="cases">${x("Cases view")}</button><button class="btn sm ${MS.view==="problems"?"on":""}" data-mg="view" data-v="problems">${x("Problems view")}</button><button class="btn sm" data-mg="csv">⬇ ${x("Export CSV")}</button></div></div>
      <div class="tbl-scroll" style="max-height:none">${listHtml}</div></div>`;
}
function csv(){
  const L=filtered(); const H=["Source","Ref","Title","Owner","Opened","Closed","State","Linked items"];
  const rows=[H,...L.map(c=>[c.src,c.src==="Mail"?"":c.ref,c.title,nameOf(c.owner),c.opened,c.closed?"yes":"no",c.state,c.grp.items.length])];
  const s=rows.map(r=>r.map(v=>`"${String(v==null?"":v).replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob(["\ufeff"+s],{type:"text/csv;charset=utf-8"})); a.download=`manager-cases-${todayStr}.csv`; a.click();
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-mg]"); if(!a||!document.getElementById("pane-manager").contains(a)) return; const k=a.dataset.mg, v=a.dataset.v; MS.limit=k==="more"?MS.limit+25:25;
  if(k==="preset"){ MS.preset=v; MS.from=MS.to=""; MS.unit=v==="today"||v==="7"||v==="30"?"day":v==="all"?"year":v==="year"?"month":"day"; }
  else if(k==="unit") MS.unit=v;
  else if(k==="person") MS.person=MS.person===v?"all":v;
  else if(k==="view") MS.view=v;
  else if(k==="zoom"){ if(MS.unit==="year"){ MS.from=v+"-01-01"; MS.to=v+"-12-31"; MS.unit="month"; } else { MS.from=v+"-01"; const d=new Date(+v.slice(0,4),+v.slice(5,7),0).getDate(); MS.to=v+"-"+pad(d); MS.unit="day"; } MS.preset="custom"; }
  else if(k==="csv"){ csv(); return; }
  render();
});
document.addEventListener("change",e=>{
  const id=e.target.id; if(!/^mg(Person|Src|St|From|To)$/.test(id||"")) return; MS.limit=25;
  if(id==="mgPerson") MS.person=e.target.value; else if(id==="mgSrc") MS.src=e.target.value; else if(id==="mgSt") MS.st=e.target.value;
  else { const f=document.getElementById("mgFrom").value, to=document.getElementById("mgTo").value; if(f&&to){ MS.from=f; MS.to=to; MS.preset="custom"; MS.unit=dayN(f,to)>120?"month":"day"; } }
  render();
});
const css=document.createElement("style"); css.textContent=`
 .mgbar2{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center}.mgbar2 .lbl{font-size:11.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.3px;margin-right:4px}
 .mgtiles{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.mgtile{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 16px}
 .mgt{font-weight:800;font-size:13px}.mgn{font-size:30px;font-weight:800;line-height:1.1}.mgsub{font-size:12px;color:var(--muted);margin-top:2px}
 .mgbar{display:inline-block;width:70px;height:8px;border-radius:5px;background:var(--line);overflow:hidden}.mgbar i{display:block;height:100%;background:#E0524F}.mgbar u{display:block;height:100%;background:#019C7C;text-decoration:none}
 tr.clkrow{cursor:pointer}tr.clkrow:hover td{background:var(--accent-soft)}
 @media(max-width:900px){.mgtiles{grid-template-columns:1fr}.mgbar2>div{width:100%}}`; document.head.appendChild(css);
/* wiring */
const _render=window.render, _setTab=window.setTab;
window.render=function(){ _render(); build(); render(); };
window.setTab=function(tab){
  _setTab(tab);
  if(tab==="manager"){ document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab)); document.getElementById("chips").style.display="none"; document.querySelector(".period").style.display="none"; render(); }
};
build(); render();
if((window.__initHash||"")==="manager") window.setTab("manager");
})();
