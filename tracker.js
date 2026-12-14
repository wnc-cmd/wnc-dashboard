/* =====================================================================
 *  tracker.js - ACTION TRACKER data (written by build_tracker.py from Action_Tracker.xlsx, sheet 1_Action_Tracker)
 *  items   : { "<Source>:<Ref>": { id, detected, src, ref, domain, title, desc, owner, status, eta, rev:[..], done, progress, lastUpd, firstResp, hours, abn, link } }
 *            key = Source + ":" + Mã gốc (e.g. "Redmine:#32709", "EDI:1813571", "Mail:2026-12-01 16:03", "ITCR:CR26060034")
 *            Fields override what the dashboard derives from Redmine / EDI / Mail / ITCR; keys that match nothing are shown as extra items (SMT, ATP, Lesson Learn ...).
 *  hoursLog: [ { date:"yyyy-mm-dd", pic:"Lee Li", domain:"SMT", hours:1.5, title:"..." } ]   extra handling hours not tied to one item
 *  Empty until the PICs start filling Action_Tracker.xlsx (see Dashboard_Update_Templates.xlsx).
 * ===================================================================== */
window.TRACKER={updated:"",items:{},hoursLog:[]};
