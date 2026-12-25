/* =====================================================================
 *  actions.js - Morning meeting · Overdue tracking (Yellow/Red) · Handling hours · Drill-down · Sources & PIC
 *  Closing the action loop: Owner · Status · ETA / revised ETA · SLA 24h · escalation L1/L2/L3 · one-click actions
 *  Loaded after the main script. UI texts are English and translated with t() from i18n_actions.js (window.ACT_I18N).
 *  Shared data  : tracker.js (built from Action_Tracker.xlsx).  Personal edits: browser localStorage "dash-actions-v1" (export CSV -> Excel).
 * ===================================================================== */
(function(){
"use strict";
const EDI=window.EDI_DATA||{fails:[],customers:[],meta:{}}, RO=window.ROLLOUT||{items:[],fetched:""}, TR=window.TRACKER||{items:{},hoursLog:[]};
const lang=()=>window.getLang?window.getLang():"vi";
const TT=window.ACT_I18N||{};
const t=s=>{const l=lang(); if(l==="en") return s; const r=TT[s]; if(!r) return s; return r[l==="vi"?0:l==="zh"?1:2]||s;};
const x=s=>esc(t(s));
const LOCAL_KEY="dash-actions-v1";
let LOCAL={}; try{ LOCAL=JSON.parse(localStorage.getItem(LOCAL_KEY)||"{}"); }catch(e){ LOCAL={}; }
const saveLocal=()=>{ try{ localStorage.setItem(LOCAL_KEY,JSON.stringify(LOCAL)); }catch(e){} };
const NOW=()=>{ const d=new Date(); return `${ymd(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const NEWTABS=["morning","tracking","hours","drill","sources"];
const TABLBL={morning:"☀️ Morning meeting",tracking:"⚠ Overdue tracking",hours:"⏱ Handling hours",drill:"🔎 Drill-down",sources:"🗂 Sources & PIC"};
const LEAD={EDI:"thunder",SMT:"lee",ATP:"wallace",Mail:"angel","Roll-out":"lee","Lesson Learn":"lee",Training:"mark",ITCR:"mark","Pilot Run":"lee",General:"mark"};
const DOMS=["EDI","SMT","ATP","Mail","Roll-out","Lesson Learn","Training","ITCR","Pilot Run","General"];
const SRCS=["Redmine","EDI","Mail","ITCR","Roll-out","Other"];
const STATUSES=["Unprocessed","In progress","Ordering","Resolved"];
const DOMCOL={EDI:"#0775CF",SMT:"#019C7C",ATP:"#9A84D8",Mail:"#007F9F","Roll-out":"#DFA90D","Lesson Learn":"#E58A3C",Training:"#5EC7E8",ITCR:"#B565A7","Pilot Run":"#BFD05F",General:"#7A8B99"};
const AS={mtDay:addDays(todayStr,-1), mtAll:false, mtRmDay:false, mtLimit:12, mtRmLimit:15, tk:{src:"all",dom:"all",own:"all",color:"all",lvl:"all",q:"",limit:20,sort:"level"}, hrs:{view:"month",year:todayStr.slice(0,4),ym:todayStr.slice(0,7),dom:"all",pic:"all"},
  dd:{metric:"redmine",lvl:"year",y:todayStr.slice(0,4),ym:"",w:"",d:"",limit:20}};
const localDate=ts=>{ if(!ts) return ""; const d=new Date(ts.replace(" ","T").slice(0,16)+":00Z"); return new Date(d.getTime()+7*3600e3).toISOString().slice(0,10); };
const sunWeek=ds=>{ const d=new Date(ds+"T00:00:00"); d.setDate(d.getDate()-d.getDay()); return ymd(d); };
const authorId=a=>{ const k=String(a||"").toLowerCase().replace(/[^a-z]/g,""); const m=D.members.find(m=>{ const p=m.name.toLowerCase().split(/\s+/); return p.join("")===k||p.slice().reverse().join("")===k; }); return m?m.id:""; };
const idOfName=n=>{ const k=String(n||"").toLowerCase().trim(); const m=D.members.find(m=>m.name.toLowerCase()===k||m.id===k); return m?m.id:""; };
const nm=id=>id?(D.members.find(m=>m.id===id)?nameOf(id):id):"—";
const domainOf=s=>{ const u=String(s).toUpperCase(); if(/\bATP\b/.test(u)) return "ATP"; if(/EDI\.LOADER|\bEDI\b/.test(u)) return "EDI"; if(/SMT|AOI|SPI|REFLOW|FEEDER|P6|\bDIP\b|PANACIM|X-?RAY|STENCIL/.test(u)) return "SMT"; return "General"; };
const mono=s=>esc(String(s||""));
const trunc=(s,n)=>{ s=String(s||""); return s.length>n?s.slice(0,n-1)+"…":s; };

/* ------------------------------------------------------------ items */
function mkRm(r){
  const closed=isClosed(r);
  return {src:"Redmine",ref:"#"+r.issue,title:r.title,ctx:r.category||"",domain:domainOf(r.title+" "+(r.category||"")),owners:[r.member],detected:r.date,status:closed?"Resolved":"In progress",eta:closed?"":(r.due||""),url:REDMINE_URL+r.issue,abn:true,_closed:r.closed,_upd:r.updated||""};
}
function baseItems(){
  const out=[]; const roIds=new Set(RO.items.map(i=>i.id));
  D.redmine.forEach(r=>{ if(isClosed(r)||roIds.has(r.issue)) return; out.push(mkRm(r)); });
  RO.items.forEach(i=>{ if(i.status==="Closed"||i.status==="Resolved") return;
    out.push({src:"Roll-out",ref:"#"+i.id,title:i.subject,ctx:"Redmine · Roll-out",domain:"Roll-out",owners:[authorId(i.author)||"lee"],detected:i.start,status:"In progress",eta:i.due||"",url:REDMINE_URL+i.id,abn:false}); });
  EDI.fails.forEach(f=>{ if(f.st!=="pending") return;
    out.push({src:"EDI",ref:f.id,title:`${f.c} · ${f.k} ${f.id}`,ctx:f.cat||"",domain:"EDI",owners:["thunder"],detected:localDate(f.first),status:"Unprocessed",eta:"",url:"",abn:true,_edi:f}); });
  (D.unreplied||[]).forEach(u=>{ if(u.v!=="OPEN"&&u.v!=="UNCLEAR") return;
    out.push({src:"Mail",ref:u.t,title:u.subj,ctx:"From: "+u.from,domain:"Mail",owners:(u.as&&u.as.length?u.as:["angel"]),detected:u.t.slice(0,10),status:"Unprocessed",eta:"",url:"",abn:false,_mail:u}); });
  D.itcr.forEach(r=>{ if(r.status==="Done"||r.status==="Waiting") return; const own=r.member||"";
    out.push({src:"ITCR",ref:r.id,title:r.title,ctx:`${r.stage} · ${r.priority||""} · ${r.requester||""}`,domain:"ITCR",owners:[own||("~"+(r.developer||r.pending||r.responsible||""))],detected:r.created,status:r.status==="In Progress"?"In progress":"Unprocessed",eta:r.due||"",url:"",abn:true}); });
  return out;
}
function enrich(it){
  it.key=it.src+":"+it.ref;
  const ov=Object.assign({},(TR.items||{})[it.key],LOCAL[it.key]);
  if(ov.owner){ const ow=String(ov.owner).split(/\s*\+\s*/).map(n=>idOfName(n)||n).filter(Boolean); if(ow.length) it.owners=ow; }
  if(ov.status) it.status=ov.status;
  if(ov.eta) it.eta=ov.eta;
  it.rev=(ov.rev||[]).filter(Boolean); it.progress=ov.progress||""; it.lastUpd=ov.lastUpd||""; it.firstResp=ov.firstResp||""; it.hours=+ov.hours||0;
  if(ov.abn!==undefined&&ov.abn!=="") it.abn=!(ov.abn===false||ov.abn==="N"||ov.abn==="n");
  if(ov.domain&&DOMS.includes(ov.domain)) it.domain=ov.domain;
  it.hasOv=!!(ov&&Object.keys(ov).length);
  const res=it.status==="Resolved";
  it.resolvedAt=res?(ov.done||it._closed||ov.lastUpd||todayStr).slice(0,10):"";
  it.etas=[it.eta,...it.rev].filter(Boolean); it.cur=it.etas[it.etas.length-1]||"";
  it.overdueN=it.etas.filter(e=>e<(res?it.resolvedAt:todayStr)).length;
  it.color=res?"done":!it.cur?"noeta":(it.cur>=todayStr?(it.rev.length?"yellow":"ok"):(it.rev.length?"red":"red0"));
  it.daysLate=(!res&&it.cur&&it.cur<todayStr)?daysBetween(it.cur,todayStr):0;
  it.age=Math.max(0,daysBetween((it.detected||todayStr).slice(0,10),todayStr));
  it.sla=!res&&it.status==="Unprocessed"&&!it.firstResp&&!it.cur&&it.age>=1;
  const late=Math.max(it.daysLate,it.sla?it.age:0);
  it.late=late; it.level=res?0:(late>=7?3:late>=3?2:late>=1?1:0);
  it.owner=it.owners[0]||""; it.lead=LEAD[it.domain]||"mark";
  it.who=it.level>=3?"mark":it.level===2?it.lead:it.owner;
  it.hoursDate=(ov.done||ov.lastUpd||it.detected||todayStr).slice(0,10);
  return it;
}
let ITEMS=[], EXTRA=[];
function buildItems(){
  ITEMS=baseItems().map(enrich);
  const keys=new Set(ITEMS.map(i=>i.key)); EXTRA=[];
  Object.entries(TR.items||{}).forEach(([k,o])=>{ if(keys.has(k)) return; const [src,...rest]=k.split(":"); const it={src:src||"Other",ref:rest.join(":"),title:o.title||k,ctx:o.desc||"",domain:DOMS.includes(o.domain)?o.domain:domainOf(o.title||""),owners:[idOfName(o.owner)||o.owner||""],detected:(o.detected||todayStr).slice(0,10),status:o.status||"Unprocessed",eta:o.eta||"",url:o.link||"",abn:true};
    EXTRA.push(enrich(it)); });
  Object.keys(LOCAL).forEach(k=>{ if(keys.has(k)||EXTRA.some(e=>e.key===k)) return; const o=LOCAL[k]; if(!o.title) return; const [src,...rest]=k.split(":");
    EXTRA.push(enrich({src:src||"Other",ref:rest.join(":"),title:o.title,ctx:o.desc||"",domain:o.domain||"General",owners:[idOfName(o.owner)||o.owner||""],detected:(o.detected||todayStr).slice(0,10),status:o.status||"Unprocessed",eta:o.eta||"",url:"",abn:true})); });
  ITEMS=ITEMS.concat(EXTRA);
}
const isOpen=i=>i.status!=="Resolved";
const byUrgency=(a,b)=>b.level-a.level||b.late-a.late||b.age-a.age||a.ref.localeCompare(b.ref);

/* ------------------------------------------------------------ small renderers */
const COLTAG={done:["Resolved","ac-g"],ok:["On track","ac-b"],yellow:["Yellow","ac-y"],red:["Red","ac-r"],red0:["Red · no update","ac-r"],noeta:["No ETA","ac-n"]};
const colorTag=it=>{ const [l,c]=COLTAG[it.color]; return `<span class="tag ${c}">${x(l)}</span>`; };
const lvTag=it=>it.level?`<span class="tag lv${it.level}" title="${esc(t("Late / unanswered"))}: ${it.late} ${esc(t("days"))}">L${it.level} · ${it.late}${x("d")}</span>`:`<span class="tag ac-n">—</span>`;
const srcTag=s=>`<span class="tag src-${s.toLowerCase().replace(/[^a-z]/g,"")}">${x(s)}</span>`;
const ownerCell=it=>it.owners.filter(Boolean).map(o=>o.startsWith("~")?`<span class="ownx">${esc(o.slice(1)||"—")}</span>`:`<span class="own">${avatar(o,nm(o),20)}${esc(nm(o))}</span>`).join(" ")||"—";
const etaCell=it=>{ if(!it.etas.length) return `<span class="muted">—</span>`; return it.etas.map((e,i)=>`<span class="${i<it.etas.length-1?"strike":(it.cur<todayStr&&!it.resolvedAt?"late":"")}">${esc(e.slice(5))}</span>`).join(" → "); };
const statusSel=it=>`<select class="search st st-${it.status.replace(/\s/g,"")}" data-a="st" data-k="${esc(it.key)}">${STATUSES.map(s=>`<option value="${s}"${s===it.status?" selected":""}>${x(s)}</option>`).join("")}</select>`;
function newIssueUrl(it){
  const base=REDMINE_URL.replace(/issues\/?$/,"")+"projects/v2-sfcs-duty/issues/new";
  const subj=`[${it.domain==="General"?"Support":it.domain}] ${it.title}`.slice(0,200);
  const desc=`Source: ${it.src} ${it.ref}\n${it.ctx||""}\nDetected: ${it.detected}\nPIC: ${nm(it.owner)}`;
  return base+"?issue%5Bsubject%5D="+encodeURIComponent(subj)+"&issue%5Bdescription%5D="+encodeURIComponent(desc);
}
function actionsCell(it){
  let b=`<button class="btn sm" data-a="upd" data-k="${esc(it.key)}">${x(it.color==="red"||it.color==="red0"||it.color==="yellow"?"Log delay":"Update")}</button>`;
  if(it.url) b+=` <a class="btn sm" href="${esc(it.url)}" target="_blank" rel="noopener">${x("Open")}</a>`;
  else if(it.src==="EDI"||it.src==="Mail") b+=` <a class="btn sm" href="${esc(newIssueUrl(it))}" target="_blank" rel="noopener">${x("Create issue")}</a>`;
  return b;
}
function itemRow(it,o={}){
  const cls=`ar ar-${it.color}`;
  return `<tr class="${cls}"><td class="wrapc"><a href="#" class="itl" data-a="det" data-k="${esc(it.key)}">${srcTag(it.src)} <b>${mono(it.ref.length>16?it.ref.slice(0,16):it.ref)}</b></a><div class="ttl">${it._tag?`<span class="tag ${it._tag==="New"?"ac-b":"ac-g"}">${x(it._tag)}</span> `:""}${esc(trunc(it.title,120))}</div>${it.ctx?`<div class="ctxl">${esc(trunc(it.ctx,90))}</div>`:""}</td>
    <td>${ownerCell(it)}</td><td>${statusSel(it)}</td><td>${etaCell(it)}</td><td>${colorTag(it)}</td>
    <td class="num">${it.overdueN?`<b class="late">×${it.overdueN}</b>`:"0"}</td><td>${lvTag(it)}${it.sla?` <span class="tag lv1" title="${esc(t("No response within 24 h"))}">SLA</span>`:""}</td><td class="act">${actionsCell(it)}</td></tr>`;
}
const HEAD=()=>`<thead><tr><th class="ns">${x("Item")}</th><th class="ns">${x("PIC")}</th><th class="ns">${x("Status")}</th><th class="ns">${x("ETA → revised")}</th><th class="ns">${x("Colour")}</th><th class="ns num">${x("Overdue ×")}</th><th class="ns">${x("Escalation")}</th><th class="ns">${x("Actions")}</th></tr></thead>`;
const itemTable=(list,empty)=>`<div class="tbl-scroll" style="max-height:none"><table class="ac-tbl">${HEAD()}<tbody>${list.map(i=>itemRow(i)).join("")||`<tr><td colspan="8"><div class="empty"><span class="big">📭</span>${x(empty||"No items")}</div></td></tr>`}</tbody></table></div>`;
const legend=()=>`<div class="aclegend"><span class="tag ac-y">${x("Yellow")}</span> ${x("PIC gave progress + a revised date")} &nbsp; <span class="tag ac-r">${x("Red")}</span> ${x("still open after the revised date (or overdue with no update)")} &nbsp; <span class="tag ac-n">${x("No ETA")}</span> ${x("PIC must set an ETA")} &nbsp; <span class="tag lv1">L1</span> <span class="tag lv2">L2</span> <span class="tag lv3">L3</span> ${x("escalation: 1–2 d → PIC · 3–6 d → section lead · ≥ 7 d → manager")}</div>`;
const sect=(ico,title,hint,body,extra)=>`<div class="card" style="margin-bottom:16px"><div class="toolbar"><div><h2><span class="ico">${ico}</span>${x(title)}</h2><div class="hint">${hint}</div></div>${extra||""}</div>${body}</div>`;
const kc=(label,value,color,icon,foot)=>kpiCard({label:x(label),value,color,icon,foot:foot||""});

/* ------------------------------------------------------------ source & PIC line shown on each tab */
const FRQ={rt:["Real time · dashboard refreshed daily 07:30","Thời gian thực · dashboard làm mới hằng ngày 07:30","即時 · 儀表板每日 07:30 更新","Tiempo real · el panel se actualiza a diario 07:30"],
 d:["Daily before 07:45","Hằng ngày trước 07:45","每日 07:45 前","Diario antes de las 07:45"],w:["Weekly (Monday 08:30)","Hằng tuần (thứ Hai 08:30)","每週（週一 08:30）","Semanal (lunes 08:30)"],
 m:["Monthly (day 1–3) + after each session","Hằng tháng (ngày 1–3) + sau mỗi buổi","每月（1–3 日）+ 每場結束後","Mensual (días 1–3) + tras cada sesión"],ev:["Per event (within 3 working days)","Theo sự kiện (trong 3 ngày làm việc)","事件發生後 3 個工作日內","Por evento (en 3 días hábiles)"],
 dw:["Daily; Friday audit","Hằng ngày; thứ Sáu kiểm toán","每日；週五稽核","Diario; auditoría los viernes"],ch:["When the roster changes","Khi đổi lịch trực","排班異動時","Cuando cambia el rol"]};
const frq=k=>FRQ[k][{en:0,vi:1,zh:2,es:3}[lang()]===undefined?0:{en:0,vi:1,zh:2,es:3}[lang()]];
const SRC=[
 {k:"redmine",tab:"Redmine",src:"Redmine v2-sfcs-duty (tracker Support)",own:"Issue author",bak:["ben"],f:"rt",last:()=>D.meta.redmineTo,fr:2,
  b:["Each Support issue counts for its author; Closed/Resolved = done. The Redmine Due date is used as the first ETA. Subject must follow “[Tag] description”.","Mỗi issue Support tính cho tác giả; Closed/Resolved = xong. Due date trên Redmine được dùng làm ETA đầu tiên. Tiêu đề theo mẫu “[Tag] mô tả”.","每張 Support 議題計入建立者；Closed/Resolved = 完成。Redmine 的 Due date 作為第一個 ETA。標題須為「[Tag] 描述」。","Cada incidencia Support cuenta para su autor; Closed/Resolved = hecha. El Due date de Redmine se usa como primera ETA. El asunto sigue “[Tag] descripción”."]},
 {k:"mail",tab:"Mail",src:"Outlook (ben.du + angel.ruan mailboxes)",own:["angel"],bak:["ben"],f:"d",last:()=>D.meta.mailTo,fr:2,
  b:["Replies = subject starts with RE/TL/回覆; forwards and new mails counted apart; automail threads flagged.","Reply = tiêu đề bắt đầu bằng RE/TL/回覆; forward và mail mới tính riêng; luồng automail được đánh dấu.","回覆 = 主旨以 RE/TL/回覆 開頭；轉寄與新信分開計；automail 串另標記。","Respuesta = asunto que empieza con RE/TL/回覆; reenvíos y correos nuevos aparte; hilos automail marcados."]},
 {k:"unrep",tab:"Mail",src:"Report “[WNC] Daily Target Email Status” + To/Cc in Outlook",own:"The recipient (personal mail) · on-duty person (duty mailbox)",bak:["angel"],f:"dw",last:()=>(D.unrepliedMeta||{}).to,fr:2,
  b:["Directly addressed mail → the named person owns it, unless the last mail is a thank-you or it was forwarded to someone else. Only OPEN/UNCLEAR verdicts count.","Mail gửi trực tiếp → người được gọi chịu trách nhiệm, trừ khi mail cuối là cảm ơn hoặc đã chuyển tiếp cho người khác. Chỉ tính OPEN/UNCLEAR.","直接寄給個人 → 該人負責，除非最後一封為感謝信或已轉寄他人。只計 OPEN/UNCLEAR。","Correo dirigido → responde la persona nombrada, salvo que el último sea un agradecimiento o se haya reenviado. Solo OPEN/UNCLEAR."]},
 {k:"roster",tab:"Mail",src:"DUTYMEMBER(2025_2026).xlsx",own:["mark"],bak:["angel"],f:"ch",last:()=>"2026-11-11",fr:35,prop:true,
  b:["52 weeks, Sunday → Saturday: day shift 08:00–17:30, OT 17:30–20:00, night 20:00–08:00.","52 tuần, Chủ nhật → Thứ Bảy: ca ngày 08:00–17:30, OT 17:30–20:00, ca đêm 20:00–08:00.","52 週，週日至週六：日班 08:00–17:30、OT 17:30–20:00、夜班 20:00–08:00。","52 semanas, domingo → sábado: turno día 08:00–17:30, OT 17:30–20:00, noche 20:00–08:00."]},
 {k:"itcr",tab:"ITCR",src:"ITCRForm申請.xlsx (\\\\v2file\\NVNM\\SFCS, updated daily by Ben) + Dashboard_Daily_Update.xlsx › 3_ITCR (ETA, progress)",own:["mark"],bak:["ben"],f:"d",last:()=>D.meta.itcrFileAt||D.meta.itcrTo,fr:2,prop:true,
  b:["Overdue = open request past its expected date at steps SA/SD, RA, PG, SIT. Start/Approval = waiting for requester; UAT = done. PIC = developer → current holder → responsible.","Quá hạn = phiếu đang mở quá ngày dự kiến ở bước SA/SD, RA, PG, SIT. Start/Approval = chờ người yêu cầu; UAT = xong. PIC = developer → người đang giữ → responsible.","逾期 = SA/SD、RA、PG、SIT 階段超過期望完成日。Start/Approval = 等待申請人；UAT = 完成。負責人 = 開發人員 → 目前處理者 → 負責人。","Vencido = solicitud abierta pasada su fecha en SA/SD, RA, PG, SIT. Start/Approval = espera al solicitante; UAT = hecho. Responsable = desarrollador → quien la tiene → responsable."]},
 {k:"pilot",tab:"Pilot Run",src:"FSPILOT_RUN_Report.xlsx (\\\\v2file\\NVNM\\SFCS, exported 07:00 daily)",own:["lee"],bak:["ben"],f:"d",last:()=>D.meta.pilotTo||"2026-11-11",fr:2,prop:true,
  b:["One row per workstation; builds grouped by app + pilot app; running = started and not ended.","Mỗi dòng = một máy trạm; gom bản theo app + pilot app; đang chạy = đã bắt đầu và chưa kết thúc.","每列一個工作站；依 app + pilot app 分組；執行中 = 已開始且未結束。","Una fila por estación; versiones agrupadas por app + pilot app; en curso = iniciado y no terminado."]},
 {k:"rollout",tab:"Roll-out",src:"Redmine v2-sfcs-duty — issues whose subject contains “roll”",own:["lee"],bak:["ben"],f:"w",last:()=>RO.fetched,fr:8,
  b:["BASIS: every issue with “roll” in the subject ([Rollout]…). Completed = status Closed; PIC = issue author; start = Start date. Proposed: a dedicated Redmine category “Roll-out”, and Closed only after go-live is verified.","CƠ SỞ: mọi issue có chữ “roll” trong tiêu đề ([Rollout]…). Hoàn thành = trạng thái Closed; PIC = tác giả issue; bắt đầu = Start date. Đề xuất: tạo category “Roll-out” trên Redmine và chỉ Closed khi đã xác nhận go-live.","依據：主旨含 “roll” 的所有議題（[Rollout]…）。完成 = 狀態 Closed；PIC = 建立者；開始 = Start date。建議：在 Redmine 建立「Roll-out」分類，go-live 確認後才 Closed。","BASE: toda incidencia con “roll” en el asunto ([Rollout]…). Completado = estado Closed; PIC = autor; inicio = Start date. Propuesta: categoría “Roll-out” en Redmine y cerrar solo tras verificar el go-live."]},
 {k:"edi",tab:"EDI",src:"SFCS log 20261201.xlsx (success) · automail mails in Outlook (failures)",own:["thunder"],bak:["ben"],f:"d",last:()=>(EDI.meta||{}).updated,fr:2,
  b:["Counts unique DN / MO (many SN lines of one DN = 1). Pending = automail reported FAIL and no later successful send. Customers missing from the log are inferred from OK rows in mails.","Đếm DN / MO duy nhất (nhiều dòng SN của một DN = 1). Pending = automail báo FAIL và chưa có lần gửi thành công sau đó. Khách hàng thiếu trong log được suy ra từ dòng OK trong mail.","以不重複 DN / MO 計（同一 DN 多筆 SN 算 1）。Pending = automail 回報 FAIL 且之後無成功傳送。Log 缺少的客戶由郵件 OK 列推斷。","Cuenta DN / MO únicos (muchas líneas SN de un DN = 1). Pendiente = automail reportó FAIL y no hubo envío exitoso posterior. Clientes ausentes del log se deducen de filas OK en correos."]},
 {k:"training",tab:"Training",src:"Dashboard_Daily_Update.xlsx › 5_Training (+ Training_Statistics_2026.xlsx)",own:["mark"],bak:["ben"],f:"m",last:()=>"2026-12-02",fr:35,
  b:["Sessions hosted by Mark Ruan = internal VN; all others = S1 (TW) training VN staff.","Buổi do Mark Ruan chủ trì = nội bộ VN; các buổi còn lại = S1 (TW) đào tạo nhân sự VN.","Mark Ruan 主持 = 越南內部；其餘 = S1（台灣）培訓越南人員。","Sesiones de Mark Ruan = interna VN; las demás = S1 (TW) capacita al personal VN."]},
 {k:"lesson",tab:"Lesson Learn",src:"Dashboard_Daily_Update.xlsx › 4_Lesson Learn (+ earlier PPT files)",own:["lee"],bak:["ben"],f:"ev",last:()=>(window.XLS&&window.XLS.updated)||"2026-12-04",fr:35,
  b:["One incident = one entry; total downtime sums only entries that record a duration.","Một sự việc = một mục; tổng thời gian dừng chỉ cộng mục có ghi thời lượng.","一個事件一筆；總停線時間只加總有記錄時間者。","Un incidente = una entrada; el tiempo total solo suma entradas con duración."]},
 {k:"tracker",tab:"Tracking",src:"Dashboard_Daily_Update.xlsx › 1_Hằng ngày → tracker.js (+ edits in this browser)",own:"Every PIC (section lead reviews)",bak:["ben"],f:"d",last:()=>TR.updated,fr:2,
  b:["Status, Owner, ETA / revised ETA, progress, hours, first response. Yellow/Red, overdue count, SLA and escalation are computed from these fields.","Status, Owner, ETA / revised ETA, tiến độ, giờ, phản hồi đầu tiên. Vàng/Đỏ, số lần quá hạn, SLA và leo thang được tính từ các trường này.","Status、Owner、ETA / 修正 ETA、進度、工時、首次回應。黃/紅、逾期次數、SLA 與升級由這些欄位計算。","Status, Owner, ETA / ETA revisada, avance, horas, primera respuesta. Amarillo/Rojo, vencimientos, SLA y escalamiento se calculan de estos campos."]},
 {k:"hours",tab:"Handling hours",src:"Dashboard_Daily_Update.xlsx › 2_Giờ xử lý",own:"Every PIC (section lead checks month-end)",bak:["ben"],f:"d",last:()=>TR.updated,fr:2,
  b:["Total hours spent handling abnormal items (Redmine Support, EDI failures, flagged items). Hours are entered by the PIC when working / closing an item.","Tổng giờ xử lý các việc bất thường (Redmine Support, EDI lỗi, việc được đánh dấu). PIC nhập giờ khi xử lý / đóng việc.","處理異常事項（Redmine Support、EDI 失敗、標記項目）的總工時，由 PIC 於處理/結案時填寫。","Total de horas dedicadas a casos anormales (Redmine Support, fallas EDI, ítems marcados). El PIC registra las horas al trabajar / cerrar."]},
 {k:"dash",tab:"Sources & PIC",src:"This dashboard (data.js, edi_data.js, rollout.js, tracker.js)",own:["ben"],bak:["angel"],f:"d",last:()=>(D.meta.updated||"").slice(0,10),fr:2,prop:true,
  b:["Rebuilt every morning (07:30) before the 08:00 meeting; every file is additive — old rows are never deleted.","Được làm mới mỗi sáng (07:30) trước họp 08:00; mọi file chỉ thêm — không xóa dòng cũ.","每日 07:30 重建，供 08:00 晨會使用；所有檔案只增不刪。","Se reconstruye cada mañana (07:30) antes de la reunión de las 08:00; todo es aditivo: no se borran filas."]}
];
const LANGI={en:0,vi:1,zh:2,es:3};
const ownTxt=(o)=>Array.isArray(o)?o.map(nm).join(", "):t(o);
const freshOf=s=>{ const last=s.last(); if(!last) return {c:"ac-n",l:"No data"}; const age=daysBetween(String(last).slice(0,10),todayStr); const lim=s.fr||2; return age<=lim?{c:"ac-g",l:"Fresh"}:{c:"ac-r",l:"Stale"}; };
function srcLineHtml(keys){
  return keys.map(k=>{ const s=SRC.find(z=>z.k===k); if(!s) return ""; const f=freshOf(s);
    return `<span class="sl"><b>${x(s.tab)}</b>: ${esc(s.src)} · ${x("PIC")}: <b>${esc(ownTxt(s.own))}${s.prop?" ("+t("proposed")+")":""}</b> · ${esc(frq(s.f))} · ${x("Updated")}: <b>${esc(s.last()||"—")}</b> <span class="tag ${f.c}">${x(f.l)}</span></span>`; }).join("");
}
const PANESRC={overview:["redmine","mail","itcr","pilot"],members:["redmine","mail","itcr"],redmine:["redmine"],itcr:["itcr"],mail:["mail","unrep","roster"],pilot:["pilot"],rollout:["rollout"],edi:["edi"],training:["training"],lesson:["lesson"]};
function injectSrcLines(){
  Object.entries(PANESRC).forEach(([p,keys])=>{ const pane=document.getElementById("pane-"+p); if(!pane) return; let el=pane.querySelector(":scope>.srcline");
    if(!el){ el=document.createElement("div"); el.className="srcline"; el.setAttribute("data-noi18n",""); pane.insertBefore(el,pane.firstChild); }
    el.innerHTML=`<span class="sli">🗂</span><div>${srcLineHtml(keys)}</div><a href="#" data-a="goto" data-t="sources" class="sld">${x("Details")} ›</a>`; });
}

/* ------------------------------------------------------------ Morning meeting */
function renderMorning(){
  const day=AS.mtDay, next=addDays(day,1);
  const open=ITEMS.filter(isOpen), pend=open.filter(i=>i.detected<=day).sort(byUrgency);
  const nNew=open.filter(i=>i.detected===day).length, red=pend.filter(i=>i.color==="red"||i.color==="red0").length, yel=pend.filter(i=>i.color==="yellow").length, esc23=pend.filter(i=>i.level>=2).length;
  const rmDay=D.redmine.filter(r=>r.date===day||(r.closed&&r.closed===day)||r.updated===day).map(r=>{ const it=enrich(mkRm(r)); it._tag=r.date===day?"New":(r.closed&&r.closed===day)?"Closed that day":"Updated"; return it; });
  const dayKeys=new Set(rmDay.map(i=>i.key));
  const rmOpen=ITEMS.filter(i=>(i.src==="Redmine"||(i.src==="Roll-out"))&&isOpen(i)&&i.detected<=day&&!dayKeys.has(i.key)).sort(byUrgency);
  const rmRows=AS.mtRmDay?rmDay.slice().sort(byUrgency):rmDay.slice().sort(byUrgency).concat(rmOpen);
  const ediAll=ITEMS.filter(i=>i.src==="EDI"&&isOpen(i));
  const ediDay=ediAll.filter(i=>localDate(i._edi.first)===day||localDate(i._edi.last)===day).sort(byUrgency);
  const ediList=AS.mtAll?ediAll.sort(byUrgency):ediDay;
  $("#pane-morning").innerHTML=
   `<div class="mt-head"><span class="section-note">☀️ ${x("Daily morning meeting 08:00 — review of")} <b>${esc(day)}</b> → ${x("meeting on")} <b>${esc(next)}</b></span>
     <span class="mt-ctl"><button class="btn sm" data-a="mtprev">◀</button><input type="date" id="mtDay" value="${esc(day)}" class="search" style="min-width:150px"><button class="btn sm" data-a="mtnext">▶</button><button class="btn sm" data-a="mttoday">${x("Previous day")}</button><button class="btn sm" data-a="print">🖨 ${x("Print")}</button></span></div>
    <div class="grid kpis">${kc("Pending items",pend.length,"var(--teal)","clock",`<span>${x("open since")} ≤ ${esc(day)} · <b>${nNew}</b> ${x("new that day")}</span>`)}${kc("Red",red,"var(--red)","itcr",`<span>${x("open after the (revised) date")}</span>`)}${kc("Yellow",yel,"var(--gold)","pilot",`<span>${x("PIC gave progress + new date")}</span>`)}${kc("Escalated (L2 / L3)",esc23,"var(--purple)","users",`<span>${x("needs section lead / manager")}</span>`)}</div>
    ${legend()}
    ${sect("🕗","1. Pending items from the previous day",`${x("Everything not Resolved that was detected on or before")} ${esc(day)}. ${x("Every item needs a PIC, a status and an expected completion date.")}`,itemTable(pend.slice(0,AS.mtLimit),"Nothing pending")+(pend.length>AS.mtLimit?`<div style="text-align:center;margin-top:10px"><button class="btn" data-a="mtmore">${x("Show more")} (${pend.length-AS.mtLimit})</button> <a href="#" class="btn" data-a="goto" data-t="tracking">${x("Open full tracking")}</a></div>`:""))}
    ${sect("🛠","2. Redmine issues reported or updated on the previous day",`${x("Reported on")} ${esc(day)} ${x("or closed on that day")}: <b>${rmDay.length}</b> · ${x("other issues still open (not closed)")}: <b>${rmOpen.length}</b>`,itemTable(rmRows.slice(0,AS.mtRmLimit),"No Redmine issue on this day")+(rmRows.length>AS.mtRmLimit?`<div style="text-align:center;margin-top:10px"><button class="btn" data-a="mtrmmore">${x("Show more")} (${rmRows.length-AS.mtRmLimit})</button></div>`:""),`<label class="chk"><input type="checkbox" id="mtRmDay" ${AS.mtRmDay?"checked":""}> ${x("Only issues reported or closed on this day")}</label>`)}
    ${sect("📤","3. EDI failures from the previous day that remain unresolved",`${AS.mtAll?x("All unresolved EDI failures"):x("Unresolved failures first seen or repeated on")+" "+esc(day)} · ${ediList.length} ${x("DN / MO")}`,itemTable(ediList,AS.mtAll?"No unresolved EDI failure":"No unresolved EDI failure on this day"),`<label class="chk"><input type="checkbox" id="mtAll" ${AS.mtAll?"checked":""}> ${x("Show all unresolved EDI failures")} (${ediAll.length})</label>`)}`;
}

/* ------------------------------------------------------------ Tracking */
function trackFiltered(){
  const f=AS.tk; const q=f.q.toLowerCase();
  return ITEMS.filter(i=>isOpen(i)&&(f.src==="all"||i.src===f.src)&&(f.dom==="all"||i.domain===f.dom)&&(f.own==="all"||i.owners.includes(f.own))&&
   (f.color==="all"||(f.color==="red"?(i.color==="red"||i.color==="red0"):i.color===f.color))&&(f.lvl==="all"||i.level>=+f.lvl)&&(!q||(i.title+" "+i.ref+" "+i.ctx).toLowerCase().includes(q))).sort(byUrgency);
}
function escalationData(){
  const groups={}; ITEMS.filter(i=>isOpen(i)&&i.level>=2).forEach(i=>{ const sup=i.level>=3?"mark":i.lead; (groups[sup]=groups[sup]||[]).push(i); });
  return groups;
}
function escalationText(sup,list){
  const l=list.slice().sort(byUrgency);
  return `[Escalation ${todayStr}] ${nm(sup)} — ${l.length} item(s) need attention\n`+l.map(i=>`- L${i.level} (${i.late}d) ${i.src} ${i.ref}: ${trunc(i.title,80)} | PIC ${i.owners.filter(Boolean).map(o=>nm(o.replace("~",""))).join(", ")} | ETA ${i.cur||"none"} | ${i.status}`).join("\n");
}
function renderTracking(){
  const open=ITEMS.filter(isOpen); const by=c=>open.filter(i=>i.color===c).length;
  const red=by("red")+by("red0"), yel=by("yellow"), noeta=by("noeta"), sla=open.filter(i=>i.sla).length, ov=open.reduce((a,i)=>a+i.overdueN,0);
  const lv=[0,0,0,0]; open.forEach(i=>lv[i.level]++);
  const own={}; open.forEach(i=>i.owners.filter(Boolean).forEach(o=>{ const k=o.replace("~",""); (own[k]=own[k]||{id:o.startsWith("~")?"":o,label:nm(k),value:0,red:0,yel:0,no:0,ok:0}); const r=own[k]; r.value++; if(i.color==="red"||i.color==="red0") r.red++; else if(i.color==="yellow") r.yel++; else if(i.color==="noeta") r.no++; else r.ok++; }));
  const bars=hbars(Object.values(own).sort((a,b)=>b.red-a.red||b.value-a.value).slice(0,14).map(r=>({id:r.id,label:r.label,value:r.value,segs:[{v:r.red,c:"#D9534F",t:t("Red")},{v:r.yel,c:"#DFA90D",t:t("Yellow")},{v:r.no,c:"#9fb3bd",t:t("No ETA")},{v:r.ok,c:"#019C7C",t:t("On track")}]})));
  const esc_=escalationData();
  const escRows=Object.entries(esc_).map(([sup,l])=>`<tr><td>${avatar(sup,nm(sup),22)} <b>${esc(nm(sup))}</b></td><td class="num">${l.filter(i=>i.level===2).length}</td><td class="num"><b class="late">${l.filter(i=>i.level>=3).length}</b></td><td><button class="btn sm" data-a="esccopy" data-k="${esc(sup)}">${x("Copy message")}</button> <a class="btn sm" href="mailto:${esc(((D.members.find(m=>m.id===sup)||{}).email)||"")}?subject=${encodeURIComponent("[Escalation] "+nm(sup)+" — "+l.length+" item(s) "+todayStr)}&body=${encodeURIComponent(escalationText(sup,l).slice(0,1700))}">${x("Email")}</a></td></tr>`).join("");
  const f=AS.tk, list=trackFiltered();
  const opts=(arr,cur,all)=>`<option value="all">${x(all)}</option>`+arr.map(a=>`<option value="${esc(a[0])}"${a[0]===cur?" selected":""}>${esc(a[1])}</option>`).join("");
  const filt=`<div class="filters"><select class="search" id="tkSrc">${opts(SRCS.map(s=>[s,t(s)]),f.src,"All sources")}</select><select class="search" id="tkDom">${opts(DOMS.map(s=>[s,t(s)]),f.dom,"All sections")}</select><select class="search" id="tkOwn">${opts(D.members.map(m=>[m.id,m.name]),f.own,"All PICs")}</select>
    <select class="search" id="tkColor">${opts([["red",t("Red")],["yellow",t("Yellow")],["noeta",t("No ETA")],["ok",t("On track")]],f.color,"All colours")}</select><select class="search" id="tkLvl">${opts([["1","L1+"],["2","L2+"],["3","L3"]],f.lvl,"All levels")}</select><input type="search" class="search" id="tkQ" value="${esc(f.q)}" placeholder="🔍 ${esc(t("Search"))}"></div>`;
  $("#pane-tracking").innerHTML=
   `<span class="section-note">⚠ ${x("Abnormal and overdue items — PIC updates progress + next expected date. Not affected by the period / member filters.")}</span>
    <div class="grid kpis">${kc("Open items",open.length,"var(--teal)","clock",`<span>${x("overdue occurrences")}: <b>${ov}</b></span>`)}${kc("Red",red,"var(--red)","itcr",`<span>${x("open after the (revised) date")}</span>`)}${kc("Yellow",yel,"var(--gold)","pilot",`<span>${x("progress + revised date given")}</span>`)}${kc("No ETA / SLA breach",noeta+" / "+sla,"var(--purple)","users",`<span>${x("PIC must set ETA · 24 h first response")}</span>`)}</div>
    ${legend()}
    <div class="grid g2"><div class="card"><h2><span class="ico">${I.users}</span>${x("Ownership — open items per PIC")}</h2><div class="hint">${x("Red / Yellow / No ETA / On track")}</div>${bars}</div>
     <div class="card"><h2><span class="ico">${I.clock}</span>${x("SLA escalation")}</h2><div class="hint">${x("Escalation by days late (or days unanswered when Unprocessed): L1 1–2 d · L2 3–6 d · L3 ≥ 7 d")} · L1: <b>${lv[1]}</b> · L2: <b>${lv[2]}</b> · L3: <b>${lv[3]}</b></div>
       <div class="tbl-scroll" style="max-height:none"><table><thead><tr><th class="ns">${x("Escalate to")}</th><th class="ns num">L2</th><th class="ns num">L3</th><th class="ns">${x("Send")}</th></tr></thead><tbody>${escRows||`<tr><td colspan="4"><div class="empty">${x("No item is escalated")}</div></td></tr>`}</tbody></table></div>
       <div class="hint" style="margin-top:10px">${x("The dashboard cannot send mail by itself: copy the message to Teams or open an Outlook draft.")}</div></div></div>
    <div class="card"><div class="toolbar"><div><h2><span class="ico">${I.table}</span>${x("Open items")} (${list.length})</h2><div class="hint">${x("Source: Redmine · EDI · Mail · ITCR · Roll-out · Action Tracker. Edits made here stay in this browser — export them to Excel.")}</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-a="newitem">＋ ${x("New item")}</button><button class="btn" data-a="expedit">⬇ ${x("Export my edits (CSV)")}</button><button class="btn" data-a="expall">⬇ ${x("Export all items (CSV)")}</button><button class="btn" data-a="clearloc">${x("Clear my edits")}</button></div></div>
      ${filt}${itemTable(list.slice(0,f.limit),"No items match")}${list.length>f.limit?`<div style="text-align:center;margin-top:10px"><button class="btn" data-a="tkmore">${x("Show more")} (${list.length-f.limit})</button></div>`:""}</div>`;
  const bind=(id,k)=>{ const e=document.getElementById(id); if(e) e[e.tagName==="INPUT"?"oninput":"onchange"]=()=>{ f[k]=e.value; f.limit=20; renderTracking(); if(k==="q"){ const n=document.getElementById("tkQ"); n.focus(); n.setSelectionRange(n.value.length,n.value.length);} }; };
  bind("tkSrc","src");bind("tkDom","dom");bind("tkOwn","own");bind("tkColor","color");bind("tkLvl","lvl");bind("tkQ","q");
}

/* ------------------------------------------------------------ Handling hours */
function hourEntries(){
  const out=[]; ITEMS.forEach(i=>{ if(i.abn&&i.hours>0) out.push({date:i.hoursDate,dom:i.domain,pic:i.owner,hours:i.hours,title:i.title,ref:i.ref,key:i.key}); });
  D.redmine.forEach(r=>{ if(r.hours>0){ const d=(r.closed||r.updated||r.date||"").slice(0,10); if(d) out.push({date:d,dom:domainOf(r.title+" "+(r.category||"")),pic:r.member,hours:r.hours,title:r.title,ref:"#"+r.issue,key:"Redmine:#"+r.issue}); } });
  (TR.hoursLog||[]).forEach(h=>{ out.push({date:String(h.date).slice(0,10),dom:DOMS.includes(h.domain)?h.domain:"General",pic:idOfName(h.pic)||h.pic||"",hours:+h.hours||0,title:h.title||"",ref:"log"}); });
  return out.filter(e=>e.date&&e.hours>0);
}
function renderHours(){
  const h=AS.hrs, all=hourEntries(); const f=all.filter(e=>(h.dom==="all"||e.dom===h.dom)&&(h.pic==="all"||e.pic===h.pic));
  const years=[...new Set(all.map(e=>e.date.slice(0,4)).concat([todayStr.slice(0,4)]))].sort();
  let keys=[],label=k=>k,sel;
  if(h.view==="year"){ keys=years; sel=e=>e.date.slice(0,4); }
  else if(h.view==="month"){ keys=Array.from({length:12},(_,i)=>`${h.year}-${pad(i+1)}`); label=k=>MONTHS[+k.slice(5)-1]; sel=e=>e.date.slice(0,7); }
  else { const n=new Date(+h.ym.slice(0,4),+h.ym.slice(5),0).getDate(); keys=Array.from({length:n},(_,i)=>`${h.ym}-${pad(i+1)}`); label=k=>k.slice(8); sel=e=>e.date.slice(0,10); }
  const data={}; keys.forEach(k=>data[k]={});
  f.forEach(e=>{ const k=sel(e); if(data[k]) data[k][e.dom]=(data[k][e.dom]||0)+e.hours; });
  const tot=k=>Object.values(data[k]).reduce((a,b)=>a+b,0); const max=Math.max(1,...keys.map(tot));
  const inRange=f.filter(e=>keys.includes(sel(e))); const total=inRange.reduce((a,e)=>a+e.hours,0);
  const doms=[...new Set(inRange.map(e=>e.dom))]; const topDom=doms.map(d=>[d,inRange.filter(e=>e.dom===d).reduce((a,e)=>a+e.hours,0)]).sort((a,b)=>b[1]-a[1])[0];
  const bars=keys.map(k=>{ const T=tot(k); const segs=Object.entries(data[k]).map(([d,v])=>`<div class="hseg" style="height:${v/max*100}%;background:${DOMCOL[d]||"#7a8b99"}" data-tip="${esc(t(d))}: ${v.toFixed(2)} h"></div>`).join("");
    return `<div class="hcol ${h.view!=="day"?"clk":""}" ${h.view==="year"?`data-a="hyear" data-v="${k}"`:h.view==="month"?`data-a="hmonth" data-v="${k}"`:""}><div class="hv">${T?T.toFixed(1):""}</div><div class="hbar" data-tip="${esc(label(k))}: ${T.toFixed(2)} h">${segs}</div><div class="hl">${esc(label(k))}</div></div>`; }).join("");
  const legendH=Object.keys(DOMCOL).filter(d=>doms.includes(d)).map(d=>`<span class="lg"><i style="background:${DOMCOL[d]}"></i>${x(d)}</span>`).join(" ");
  const sel2=(id,arr,cur,all)=>`<select class="search" id="${id}"><option value="all">${x(all)}</option>${arr.map(a=>`<option value="${esc(a[0])}"${a[0]===cur?" selected":""}>${esc(a[1])}</option>`).join("")}</select>`;
  $("#pane-hours").innerHTML=
   `<span class="section-note">⏱ ${x("Total hours spent handling abnormal issues — yearly and monthly trend. Not affected by the period / member filters.")}</span>
    <div class="grid kpis">${kc("Total hours",total.toFixed(1)+" h","var(--teal)","clock",`<span>${h.view==="year"?x("all years"):h.view==="month"?esc(h.year):esc(h.ym)}</span>`)}${kc("Items with hours",inRange.length,"var(--blue)","table",`<span>${x("logged entries")}</span>`)}${kc("Average per entry",(inRange.length?total/inRange.length:0).toFixed(1)+" h","var(--gold)","pilot",`<span>${x("hours per handled item")}</span>`)}${kc("Top section",topDom?x(topDom[0])+"":"—","var(--purple)","users",`<span>${topDom?topDom[1].toFixed(1)+" h":x("no data yet")}</span>`)}</div>
    <div class="card"><div class="toolbar"><div><h2><span class="ico">${I.trend}</span>${x("Handling hours")} — ${x(h.view==="year"?"Yearly":h.view==="month"?"Monthly":"Daily")}</h2><div class="hint">${x("Click a bar to drill down: year → month → day. Hours come from Redmine “Spent time” and the Action Tracker “Hours” column.")}</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn sm ${h.view==="year"?"on":""}" data-a="hview" data-v="year">${x("Yearly")}</button><button class="btn sm ${h.view!=="year"?"on":""}" data-a="hview" data-v="month">${x("Monthly")}</button>
       ${h.view!=="year"?`<select class="search" id="hYear" style="min-width:90px">${years.map(y=>`<option${y===h.year?" selected":""}>${y}</option>`).join("")}</select>`:""}
       ${sel2("hDom",DOMS.map(d=>[d,t(d)]),h.dom,"All sections")}${sel2("hPic",D.members.map(m=>[m.id,m.name]),h.pic,"All PICs")}</div></div>
      ${h.view==="day"?`<div style="margin-bottom:8px"><a href="#" data-a="hview" data-v="month">‹ ${x("Back to monthly")}</a></div>`:""}
      ${total?`<div class="hchart">${bars}</div><div class="hlegend">${legendH}</div>`:`<div class="empty"><span class="big">⏱</span>${x("No handling hours recorded yet.")}<div class="hint" style="margin-top:8px">${x("PICs enter “Hours” per item in Action_Tracker.xlsx (or with the Update button here, then export). The chart fills in as hours are logged — there is no historical effort data.")}</div></div>`}</div>`;
  const b=(id,k)=>{ const e=document.getElementById(id); if(e) e.onchange=()=>{ h[k]=e.value; renderHours(); }; };
  b("hDom","dom"); b("hPic","pic"); b("hYear","year");
}

/* ------------------------------------------------------------ Drill-down */
const DDM={mail:{l:"Mail replied",rows:()=>D.mail.filter(r=>(r.type||"reply")==="reply").map(r=>({date:r.date,member:r.member,title:r.subject,ref:r.time,status:"",url:""}))},
 redmine:{l:"Redmine issues",rows:()=>D.redmine.map(r=>({date:r.date,member:r.member,title:r.title,ref:"#"+r.issue,status:r.status,url:REDMINE_URL+r.issue,closed:r.closed}))},
 itcr:{l:"ITCR requests",rows:()=>D.itcr.filter(r=>r.member).map(r=>({date:(r.created||"").slice(0,10),member:r.member,title:r.title,ref:r.id,status:r.status,url:""}))},
 edi:{l:"EDI failures",rows:()=>EDI.fails.map(f=>({date:localDate(f.first),member:"thunder",title:`${f.c} · ${f.k} ${f.id} · ${f.cat||""}`,ref:f.id,status:f.st,url:""}))},
 items:{l:"Tracked items",rows:()=>ITEMS.map(i=>({date:i.detected,member:i.owner,title:i.title,ref:i.ref,status:i.status,url:i.url,key:i.key}))}};
function ddRange(){
  const d=AS.dd;
  if(d.lvl==="year") return ["0000-01-01","9999-12-31"];
  if(d.lvl==="month") return [d.y+"-01-01",d.y+"-12-31"];
  if(d.lvl==="week") return [d.ym+"-01",d.ym+"-31"];
  if(d.lvl==="day") return [d.w,addDays(d.w,6)];
  return [d.d,d.d];
}
function lineMonths(rows){
  if(!rows.length) return `<div class="hint" style="padding:30px;text-align:center">${x("Nothing matches the filters")}</div>`;
  const cnt={}; rows.forEach(r=>{ const k=r.date.slice(0,7); cnt[k]=(cnt[k]||0)+1; });
  let [y,m]=Object.keys(cnt).sort()[0].split("-").map(Number); const [ey,em]=todayStr.slice(0,7).split("-").map(Number); const keys=[];
  while(y<ey||(y===ey&&m<=em)){ keys.push(y+"-"+pad(m)); if(++m>12){m=1;y++;} }
  const vals=keys.map(k=>cnt[k]||0), mx=Math.max(1,...vals), W=1000,H=270,L=40,R=16,T=26,B=40, pw=W-L-R, ph=H-T-B;
  const px=i=>L+(keys.length>1?i/(keys.length-1)*pw:pw/2), py=v=>T+ph-(v/mx)*ph;
  const pts=vals.map((v,i)=>px(i).toFixed(1)+","+py(v).toFixed(1));
  const grid=[0,.25,.5,.75,1].map(f=>{ const v=Math.round(mx*f), yy=py(mx*f).toFixed(1); return `<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${(+yy+4)}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`; }).join("");
  const xl=keys.map((k,i)=>`<text x="${px(i).toFixed(1)}" y="${H-14}" text-anchor="middle" font-size="11" fill="var(--muted)">${MONTHS[+k.slice(5)-1]}${k.slice(5)==="01"||i===0?" "+k.slice(2,4):""}</text>`).join("");
  const dots=vals.map((v,i)=>`<g class="ddpt" data-a="ddmonth" data-v="${keys[i]}" style="cursor:pointer"><circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="14" fill="transparent" data-tip="${esc(keys[i])}: ${v}"/><circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4.5" fill="var(--teal)" stroke="var(--panel)" stroke-width="2" pointer-events="none"/><text x="${px(i).toFixed(1)}" y="${(py(v)-10).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)" pointer-events="none">${v||""}</text></g>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img">${grid}<polygon points="${px(0).toFixed(1)},${py(0)} ${pts.join(" ")} ${px(keys.length-1).toFixed(1)},${py(0)}" fill="var(--teal)" opacity=".14"/><polyline points="${pts.join(" ")}" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linejoin="round"/>${xl}${dots}</svg>`;
}
function renderDrill(){
  const d=AS.dd, M=DDM[d.metric]; const mem=state.member;
  const rows0=M.rows().filter(r=>r.date&&(mem==="all"||r.member===mem));
  const stList=[...new Set(rows0.map(r=>r.status).filter(Boolean))].sort(); if(d.st&&d.st!=="all"&&!stList.includes(d.st)) d.st="all";
  let rows=rows0.filter(r=>!d.st||d.st==="all"||r.status===d.st);
  let buckets=[],keyOf,label,deeper;
  const all=rows;
  if(d.lvl==="year"){ const ys=[...new Set(rows.map(r=>r.date.slice(0,4)))].sort(); buckets=ys; keyOf=r=>r.date.slice(0,4); label=k=>k; deeper=k=>{ d.lvl="month"; d.y=k; }; }
  else if(d.lvl==="month"){ buckets=Array.from({length:12},(_,i)=>`${d.y}-${pad(i+1)}`); rows=rows.filter(r=>r.date.slice(0,4)===d.y); keyOf=r=>r.date.slice(0,7); label=k=>MONTHS[+k.slice(5)-1]; deeper=k=>{ d.lvl="week"; d.ym=k; }; }
  else if(d.lvl==="week"){ rows=rows.filter(r=>r.date.slice(0,7)===d.ym); const ws=new Set(); const last=new Date(+d.ym.slice(0,4),+d.ym.slice(5),0).getDate(); for(let i=1;i<=last;i++) ws.add(sunWeek(`${d.ym}-${pad(i)}`)); buckets=[...ws].sort(); keyOf=r=>sunWeek(r.date); label=k=>k.slice(5)+" → "+addDays(k,6).slice(5); deeper=k=>{ d.lvl="day"; d.w=k; }; }
  else if(d.lvl==="day"){ rows=rows.filter(r=>r.date>=d.w&&r.date<=addDays(d.w,6)); buckets=Array.from({length:7},(_,i)=>addDays(d.w,i)); keyOf=r=>r.date; label=k=>k.slice(5); deeper=k=>{ d.lvl="items"; d.d=k; }; }
  else { rows=rows.filter(r=>r.date===d.d); }
  const cnt={}; rows.forEach(r=>{ if(keyOf){ const k=keyOf(r); cnt[k]=(cnt[k]||0)+1; } });
  const max=Math.max(1,...buckets.map(k=>cnt[k]||0)); const total=rows.length;
  const crumbs=[`<a href="#" data-a="ddgo" data-l="year">${x("All years")}</a>`];
  if(["month","week","day","items"].includes(d.lvl)) crumbs.push(`<a href="#" data-a="ddgo" data-l="month">${esc(d.y)}</a>`);
  if(["week","day","items"].includes(d.lvl)) crumbs.push(`<a href="#" data-a="ddgo" data-l="week">${esc(MONTHS[+d.ym.slice(5)-1])} ${esc(d.ym.slice(0,4))}</a>`);
  if(["day","items"].includes(d.lvl)) crumbs.push(`<a href="#" data-a="ddgo" data-l="day">${x("Week")} ${esc(d.w.slice(5))} → ${esc(addDays(d.w,6).slice(5))}</a>`);
  if(d.lvl==="items") crumbs.push(`<b>${esc(d.d)}</b>`);
  const chart=d.lvl==="items"?"":d.lvl==="year"?lineMonths(rows):`<div class="hchart ddchart">${buckets.map(k=>{ const v=cnt[k]||0; return `<div class="hcol clk" data-a="dddeep" data-v="${esc(k)}"><div class="hv">${v||""}</div><div class="hbar" data-tip="${esc(label(k))}: ${v}"><div class="hseg" style="height:${v/max*100}%;background:var(--teal)"></div></div><div class="hl">${esc(label(k))}</div></div>`; }).join("")}</div>`;
  const list=rows.slice().sort((a,b)=>b.date.localeCompare(a.date)||String(b.ref).localeCompare(String(a.ref)));
  const tbl=`<div class="tbl-scroll" style="max-height:none"><table><thead><tr><th class="ns">${x("Date")}</th><th class="ns">${x("Ref")}</th><th class="ns">${x("Title")}</th><th class="ns">${x("PIC")}</th><th class="ns">${x("Status")}</th><th class="ns"></th></tr></thead><tbody>`+
   (list.slice(0,d.limit).map(r=>`<tr><td style="white-space:nowrap">${esc(r.date)}</td><td><b>${mono(r.ref)}</b></td><td class="wrapc">${esc(trunc(r.title,140))}</td><td>${r.member?`<span class="own">${avatar(r.member,nm(r.member),20)}${esc(nm(r.member))}</span>`:"—"}</td><td>${r.status?`<span class="tag ${tagCls(r.status)}">${esc(t(r.status))}</span>`:""}</td><td>${r.url?`<a class="btn sm" href="${esc(r.url)}" target="_blank" rel="noopener">${x("Open")}</a>`:""}</td></tr>`).join("")||`<tr><td colspan="6"><div class="empty">${x("No data")}</div></td></tr>`)+`</tbody></table></div>`;
  $("#pane-drill").innerHTML=
   `<span class="section-note">🔎 ${x("Drill-down: Year → Month → Week → Day → item. The member filter above applies.")}</span>
    <div class="card"><div class="toolbar"><div><h2><span class="ico">${I.trend}</span>${x(M.l)}</h2><div class="hint ddcrumb">${crumbs.join(" › ")}</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><select class="search" id="ddMetric" style="min-width:200px">${Object.entries(DDM).map(([k,v])=>`<option value="${k}"${k===d.metric?" selected":""}>${x(v.l)}</option>`).join("")}</select><select class="search" id="ddStatus" title="${x("Status")}" style="min-width:170px"><option value="all">${x("All statuses")}</option>${stList.map(s=>`<option value="${esc(s)}"${s===d.st?" selected":""}>${esc(t(s))}</option>`).join("")}</select></div></div>
      <div class="hint" style="margin-bottom:8px">${x("Total in view")}: <b>${total.toLocaleString()}</b>${d.lvl!=="items"?` · ${x("click a point or bar to go deeper")}`:""} · ${x("Week = Sunday → Saturday")}</div>
      ${chart}</div>
    <div class="card" style="margin-top:16px"><h2><span class="ico">${I.table}</span>${x("Details")} (${total.toLocaleString()})</h2><div class="hint">${x("Every row can be opened: Redmine issues link to Redmine; click a row title in the tracker for full details.")}</div>${tbl}${list.length>d.limit?`<div style="text-align:center;margin-top:10px"><button class="btn" data-a="ddmore">${x("Show more")} (${list.length-d.limit})</button></div>`:""}</div>`;
  const m=document.getElementById("ddMetric"); if(m) m.onchange=()=>{ d.metric=m.value; d.st="all"; renderDrill(); };
  const ds=document.getElementById("ddStatus"); if(ds) ds.onchange=()=>{ d.st=ds.value; d.limit=20; renderDrill(); };
  window.__dd=deeper;
}

/* ------------------------------------------------------------ Sources & PIC */
function renderSources(){
  const L=LANGI[lang()];
  const rows=SRC.map(s=>{ const f=freshOf(s); return `<tr><td><b>${x(s.tab)}</b></td><td class="wrapc">${esc(s.src)}</td><td class="wrapc">${esc(s.b[L])}</td><td class="wrapc"><b>${esc(ownTxt(s.own))}</b>${s.prop?` <span class="tag ac-n">${x("proposed")}</span>`:""}</td><td>${esc((s.bak||[]).map(nm).join(", "))}</td><td class="wrapc">${esc(frq(s.f))}</td><td style="white-space:nowrap">${esc(s.last()||"—")} <span class="tag ${f.c}">${x(f.l)}</span></td></tr>`; }).join("");
  $("#pane-sources").innerHTML=
   `<span class="section-note">🗂 ${x("Data source, basis and PIC of every dashboard metric — who maintains it and how often")}</span>
    <div class="card"><div class="toolbar"><div><h2><span class="ico">${I.table}</span>${x("Sources & PIC")}</h2><div class="hint">${x("PIC = person who keeps the data correct and up to date. “Proposed” = to be confirmed by the manager. Fresh / Stale compares the last update with the expected frequency.")}</div></div></div>
    <div class="tbl-scroll" style="max-height:none"><table><thead><tr><th class="ns">${x("Metric / tab")}</th><th class="ns">${x("Data source")}</th><th class="ns">${x("Basis of the figures")}</th><th class="ns">${x("PIC (data owner)")}</th><th class="ns">${x("Backup")}</th><th class="ns">${x("Update frequency")}</th><th class="ns">${x("Last update")}</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    <div class="card" style="margin-top:16px"><h2><span class="ico">${I.users}</span>${x("Ownership rules")}</h2>
     <div class="rules">${["EDI → Thunder Gao (team lead)","SMT, Lesson Learn, Roll-out → Lee Li","ATP → Wallace Ruan","Mail → Angel Ruan","Redmine → issue author","Training → Mark Ruan","Mail sent directly to a person → that person, unless the last mail is a thank-you or it was forwarded to someone else"].map(r=>`<div class="rule">✔ ${x(r)}</div>`).join("")}</div></div>`;
}

/* ------------------------------------------------------------ modal (update / details) */
function openModal(html){ closeModal(); const m=document.createElement("div"); m.id="acModal"; m.className="acm"; m.setAttribute("data-noi18n",""); m.innerHTML=`<div class="acm-box">${html}</div>`; document.body.appendChild(m); m.addEventListener("click",e=>{ if(e.target===m) closeModal(); }); }
function closeModal(){ const m=document.getElementById("acModal"); if(m) m.remove(); }
const find=k=>ITEMS.find(i=>i.key===k);
function updateModal(k,isNew){
  const it=isNew?{key:"",src:"Other",ref:"",title:"",domain:"General",owners:[""],status:"Unprocessed",eta:"",rev:[],progress:"",hours:0,abn:true,color:"noeta",cur:"",detected:todayStr,ctx:""}:find(k); if(!it) return;
  const must=it.color==="red"||it.color==="red0"||it.color==="yellow";
  openModal(`<h3>${x(isNew?"New abnormal item":"Update item")} ${isNew?"":`<span class="muted">${mono(it.src)} ${mono(it.ref)}</span>`}</h3>
   ${isNew?`<label>${x("Title")}<input id="mTitle" class="search" style="width:100%"></label><div class="mrow"><label>${x("Source")}<select id="mSrc" class="search">${SRCS.map(s=>`<option>${s}</option>`).join("")}</select></label><label>${x("Section")}<select id="mDom" class="search">${DOMS.map(s=>`<option value="${s}">${x(s)}</option>`).join("")}</select></label><label>${x("Reference")}<input id="mRef" class="search" placeholder="#12345"></label></div>`:`<div class="ttl" style="margin-bottom:8px">${esc(it.title)}</div>`}
   ${must?`<div class="warnb">${x("This item is past its date: give a progress update and a revised completion date.")}</div>`:""}
   <div class="mrow"><label>${x("PIC (owner)")}<select id="mOwn" class="search">${D.members.map(m=>`<option value="${m.id}"${m.id===it.owner?" selected":""}>${esc(m.name)}</option>`).join("")}</select></label>
    <label>${x("Status")}<select id="mSt" class="search">${STATUSES.map(s=>`<option value="${s}"${s===it.status?" selected":""}>${x(s)}</option>`).join("")}</select></label></div>
   <div class="mrow"><label>${x("ETA (first commitment)")}<input type="date" id="mEta" class="search" value="${esc(it.eta||"")}"></label><label>${x("Revised ETA")}<input type="date" id="mRev" class="search" value="${esc((it.rev||[]).slice(-1)[0]||"")}"></label><label>${x("Hours spent (total)")}<input type="number" step="0.25" min="0" id="mHrs" class="search" value="${it.hours||""}"></label></div>
   <label>${x("Progress / next step")}<textarea id="mProg" class="search" style="width:100%;height:70px;padding:8px">${esc(it.progress||"")}</textarea></label>
   <label class="chk"><input type="checkbox" id="mAbn" ${it.abn?"checked":""}> ${x("Count as abnormal item (handling hours)")}</label>
   <div class="mfoot"><button class="btn" data-a="mclose">${x("Cancel")}</button><button class="btn pri" data-a="msave" data-k="${esc(it.key)}" data-new="${isNew?1:0}">${x("Save")}</button></div>
   <div class="hint" style="margin-top:8px">${x("Saved in this browser only. Use “Export my edits (CSV)” and paste into Action_Tracker.xlsx so the whole team sees it.")}</div>`);
}
function saveModal(k,isNew){
  const g=id=>document.getElementById(id); const own=g("mOwn").value, st=g("mSt").value, eta=g("mEta").value, rev=g("mRev").value, prog=g("mProg").value.trim(), hrs=+g("mHrs").value||0;
  let key=k, extra={};
  if(isNew){ const title=g("mTitle").value.trim(); if(!title){ alert(t("Title is required")); return; } key=g("mSrc").value+":"+(g("mRef").value.trim()||("NEW-"+Date.now().toString(36))); extra={title,domain:g("mDom").value,detected:todayStr}; }
  const it=isNew?null:find(k);
  if(it&&(it.color==="red"||it.color==="red0"||it.color==="yellow")&&st!=="Resolved"&&(!prog||!rev)){ alert(t("Overdue item: progress and a revised completion date are required.")); return; }
  const prev=LOCAL[key]||{}; const o=Object.assign({},prev,extra,{owner:nm(own),status:st,progress:prog,hours:hrs,abn:g("mAbn").checked,lastUpd:todayStr});
  if(eta) o.eta=eta; else if(isNew) o.eta="";
  const oldRev=(it&&it.rev)||[]; if(rev){ const base=oldRev.slice(); if(base[base.length-1]!==rev) base.push(rev); o.rev=base; }
  if(!o.firstResp) o.firstResp=NOW();
  if(st==="Resolved") o.done=todayStr;
  LOCAL[key]=o; saveLocal(); closeModal(); refresh();
}
function detailModal(k){
  const it=find(k); if(!it) return;
  const row=(a,b)=>`<tr><th class="ns" style="width:170px">${x(a)}</th><td class="wrapc" style="white-space:normal">${b}</td></tr>`;
  openModal(`<h3>${srcTag(it.src)} ${mono(it.ref)}</h3><div class="ttl" style="margin-bottom:10px">${esc(it.title)}</div><table>${row("Context",esc(it.ctx||"—"))}${row("Section",x(it.domain)+` · ${x("section lead")}: ${esc(nm(it.lead))}`)}${row("PIC",ownerCell(it))}${row("Status",x(it.status))}${row("Detected",esc(it.detected)+` · ${it.age} ${x("days ago")}`)}${row("ETA → revised",etaCell(it))}${row("Colour",colorTag(it)+` ${x("Overdue ×")} ${it.overdueN}`)}${row("Escalation",lvTag(it)+(it.sla?` · ${x("No response within 24 h")}`:"")+` → ${esc(nm(it.who))}`)}${row("Progress",esc(it.progress||"—"))}${row("Hours spent",it.hours?it.hours+" h":"—")}${it._edi?row("EDI messages",it._edi.msgs.map(m=>esc(trunc(m[0],160))+` <span class="muted">×${m[1]}</span>`).join("<br>")+`<br>${x("First seen")}: ${esc(it._edi.first)} UTC · ${x("last seen")}: ${esc(it._edi.last)} UTC`):""}${it._mail?row("Mail",esc(it._mail.pre||"")+`<br><span class="muted">${esc(it._mail.vw||"")}</span>`):""}</table>
   <div class="mfoot">${it.url?`<a class="btn" href="${esc(it.url)}" target="_blank" rel="noopener">${x("Open")}</a>`:""}<button class="btn" data-a="mclose">${x("Close")}</button><button class="btn pri" data-a="upd" data-k="${esc(it.key)}">${x("Update")}</button></div>`);
}

/* ------------------------------------------------------------ export */
const CSVH=["Item ID","Detected","Source","Ref","Section","Title","Description","Owner","Lead","Status","ETA","Revised ETA 1","Revised ETA 2","Done","Progress","Last update","First response","Hours","Abnormal","Link"];
function csv(list){
  const q=v=>`"${String(v??"").replace(/"/g,'""')}"`;
  const rows=list.map((i,n)=>[`AT-${todayStr.replace(/-/g,"")}-${String(n+1).padStart(3,"0")}`,i.detected,i.src,i.ref,i.domain,i.title,i.ctx,nm((i.owners[0]||"").replace("~","")),nm(i.lead),i.status,i.eta,i.rev[0]||"",i.rev[1]||"",i.resolvedAt,i.progress,i.lastUpd,i.firstResp,i.hours||"",i.abn?"Y":"N",i.url]);
  return "\ufeff"+[CSVH,...rows].map(r=>r.map(q).join(",")).join("\r\n");
}
function download(name,text){ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"})); a.download=name; a.click(); }

/* ------------------------------------------------------------ events */
function refresh(){ buildItems(); renderAll(true); }
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-a]"); if(!a) return; const act=a.dataset.a, k=a.dataset.k;
  if(["det","goto","ddgo","dddeep","hview","hyear","hmonth"].includes(act)) e.preventDefault();
  switch(act){
   case"upd": updateModal(k,false); break; case"det": detailModal(k); break; case"mclose": closeModal(); break; case"msave": saveModal(k,a.dataset.new==="1"); break;
   case"newitem": updateModal("",true); break;
   case"goto": window.setTab(a.dataset.t); break;
   case"mtprev": AS.mtDay=addDays(AS.mtDay,-1); renderMorning(); break; case"mtnext": AS.mtDay=addDays(AS.mtDay,1); renderMorning(); break;
   case"mttoday": AS.mtDay=addDays(todayStr,-1); renderMorning(); break; case"mtmore": AS.mtLimit+=15; renderMorning(); break; case"mtrmmore": AS.mtRmLimit+=20; renderMorning(); break; case"print": window.print(); break;
   case"tkmore": AS.tk.limit+=20; renderTracking(); break;
   case"expedit": download(`action-tracker-my-edits-${todayStr}.csv`,csv(ITEMS.filter(i=>i.hasOv&&LOCAL[i.key]))); break;
   case"expall": download(`action-tracker-all-open-${todayStr}.csv`,csv(ITEMS.filter(isOpen).sort(byUrgency))); break;
   case"clearloc": if(confirm(t("Remove all edits saved in this browser?"))){ LOCAL={}; saveLocal(); refresh(); } break;
   case"esccopy": { const l=ITEMS.filter(i=>isOpen(i)&&i.level>=2&&((i.level>=3?"mark":i.lead)===k)); const txt=escalationText(k,l); (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{ a.textContent="✓"; setTimeout(()=>renderTracking(),900); }).catch(()=>prompt("Copy:",txt)); break; }
   case"hview": AS.hrs.view=a.dataset.v; renderHours(); break; case"hyear": AS.hrs.year=a.dataset.v; AS.hrs.view="month"; renderHours(); break; case"hmonth": AS.hrs.ym=a.dataset.v; AS.hrs.view="day"; renderHours(); break;
   case"ddgo": { const l=a.dataset.l; AS.dd.lvl=l; AS.dd.limit=20; renderDrill(); break; }
   case"dddeep": { AS.dd.limit=20; window.__dd(a.dataset.v); renderDrill(); break; }
   case"ddmore": AS.dd.limit+=30; renderDrill(); break;
   case"ddmonth": { AS.dd.limit=20; AS.dd.y=a.dataset.v.slice(0,4); AS.dd.ym=a.dataset.v; AS.dd.lvl="week"; renderDrill(); break; }
  }
});
document.addEventListener("change",e=>{
  const s=e.target.closest('select[data-a="st"]'); if(s){ const k=s.dataset.k, it=find(k); const o=Object.assign({},LOCAL[k]||{},{status:s.value,lastUpd:todayStr}); if(!o.firstResp) o.firstResp=NOW(); if(s.value==="Resolved") o.done=todayStr; if(it){ o.owner=o.owner||nm(it.owner); } LOCAL[k]=o; saveLocal(); refresh(); return; }
  if(e.target.id==="mtDay"&&e.target.value){ AS.mtDay=e.target.value; renderMorning(); }
  if(e.target.id==="mtRmDay"){ AS.mtRmDay=e.target.checked; AS.mtRmLimit=15; renderMorning(); }
  if(e.target.id==="mtAll"){ AS.mtAll=e.target.checked; renderMorning(); }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });

/* ------------------------------------------------------------ wiring */
function setLabels(){
  const tabs=document.getElementById("tabs"); if(!tabs) return;
  NEWTABS.forEach(n=>{ const b=tabs.querySelector(`[data-tab="${n}"]`); if(b) b.textContent=t(TABLBL[n]); });
}
function renderAll(light){
  setLabels(); injectSrcLines();
  renderMorning(); renderTracking(); renderHours(); renderDrill(); renderSources();
  hookKpis();
}
function hookKpis(){
  const map=[["mail"],["redmine"],["itcr"]];
  document.querySelectorAll("#kpis .kpi").forEach((c,i)=>{ if(!map[i]||c.__dd) return; c.__dd=1; c.style.cursor="pointer"; c.title=t("Drill down"); c.addEventListener("click",()=>{ AS.dd.metric=map[i][0]; AS.dd.lvl="year"; const p=state.period; if(/^\d{4}-\d\d$/.test(p)){ AS.dd.y=p.slice(0,4); } window.setTab("drill"); renderDrill(); }); });
}
const _render=window.render, _setTab=window.setTab;
window.render=function(){ _render(); buildItems(); renderAll(); };
window.setTab=function(tab){
  _setTab(tab);
  if(NEWTABS.includes(tab)){
    document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
    $("#chips").style.display=tab==="drill"?"flex":"none"; document.querySelector(".period").style.display="none";
  }
  if(tab==="drill") renderDrill();
};
buildItems(); renderAll();
const h=window.__initHash||""; if(NEWTABS.includes(h)) window.setTab(h);
window.__ACT={items:()=>ITEMS,AS,t};
})();
