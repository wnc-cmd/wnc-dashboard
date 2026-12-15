/* excel_data.js - rows typed by the section leads in Dashboard_Daily_Update.xlsx (sheets 3/4/5), built 2026-12-15 by build_from_excel.py.
 * They are APPENDED to LESSONS / TRAINING / DASHBOARD_DATA.pilotrun when the page loads; old data is never touched. */
window.XLS={"updated":"2026-12-15","lessons":[],"training":[],"pilot":[],"itcr":[{"id":"CR626101068","title":"LS04B 有4pcs 需要更新15 line DATA\nSN              LS04_DECT_RXTUN LS04_ZWAVE_CTUNE \n2609H52031344    8D 69\n2609H52031387    91 69\n2609H52031909    89 6a\n2610H52001792   89 6d","requester":"TỐNGVĂN CỪ(Davis Song)","stage":"PG","status":"In Progress","pic":"Ben Du","due":"2026-10-22","done":"2026-10-22","created":"2026-10-22"},{"id":"CR626111309","title":"1. SFCS report can check MO based on DN\n2. Has a dashboard to see the quantity corresponding the each DN - MO,","requester":"NGUYỄNTHẢO NGỌC(Lemon Ruan)","stage":"PG","status":"In Progress","pic":"Ben Du","due":"2026-11-24","done":"2026-11-24","created":"2026-11-24"}]};
(function(){ const X=window.XLS;
 if(window.LESSONS){ const h=new Set(window.LESSONS.map(l=>l.id)); X.lessons.forEach(l=>{ if(!h.has(l.id)) window.LESSONS.push(l); }); }
 if(window.TRAINING){ const h=new Set(window.TRAINING.items.map(t=>t.id)); X.training.forEach(t=>{ if(!h.has(t.id)) window.TRAINING.items.push(t); }); }
  if(window.DASHBOARD_DATA&&window.DASHBOARD_DATA.itcr&&X.itcr){ const D0=window.DASHBOARD_DATA, mem=n=>{ const m=D0.members.find(m=>m.name.toLowerCase()===String(n||"").toLowerCase()); return m?m.id:""; };
   X.itcr.forEach(u=>{ let r=D0.itcr.find(x=>x.id===u.id);
     if(!r){ r={id:u.id,member:mem(u.pic),title:u.title,requester:u.requester,dept:"",type:"Other",priority:"Medium",stage:u.stage,status:u.status,created:u.created,due:u.due,done:"",responsible:"",developer:u.pic,pending:"",gate:""}; D0.itcr.push(r); }
     if(u.stage){ r.stage=u.stage; r.status=u.status; } if(u.due){ if(!r.due0) r.due0=r.due; r.due=u.due; } if(u.pic){ r.developer=u.pic; r.member=mem(u.pic)||r.member; } if(u.status==="Done") r.done=u.done||r.done; }); }
 if(window.DASHBOARD_DATA&&window.DASHBOARD_DATA.pilotrun){ const k=r=>[r.app,r.pilotApp,r.start,r.desc].join("|"); const h=new Set(window.DASHBOARD_DATA.pilotrun.map(k)); X.pilot.forEach(r=>{ if(!h.has(k(r))) window.DASHBOARD_DATA.pilotrun.push(r); }); }
})();
