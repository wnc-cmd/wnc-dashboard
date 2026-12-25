/* =====================================================================
 *  i18n.js - language layer of the dashboard (vi · en · zh-TW · es-MX)
 *  The page is written in English. Every text node / title / placeholder / tooltip
 *  is translated at run time from its ORIGINAL English text, so switching language
 *  is instant and lossless. To add or fix a translation edit the table E below:
 *      [ "English text", "Tiếng Việt", "繁體中文", "Español (México)" ]
 *  Dynamic sentences (with numbers / names) are handled by the PAT list.
 * ===================================================================== */
(function(){
"use strict";
const LANGS=[["vi","Tiếng Việt"],["en","English"],["zh","繁體中文"],["es","Español (México)"]];
const E=[
["Type","Loại","類型","Tipo"],["All types","Tất cả loại","全部類型","Todos los tipos"],

["🏭 Pilot builds — filter by period, person (who registered the build) and status","🏭 Các bản pilot — lọc theo kỳ, người (người đăng ký bản pilot) và trạng thái","🏭 Pilot 版本 — 可依期間、人員（登錄者）與狀態篩選","🏭 Versiones piloto — filtra por periodo, persona (quien registró) y estado"],
["🚢 Roll-out issues from Redmine — filter by start date (period), PIC (member) and status","🚢 Các issue Roll-out từ Redmine — lọc theo ngày bắt đầu (kỳ), PIC (thành viên) và trạng thái","🚢 來自 Redmine 的 Roll-out 議題 — 可依開始日（期間）、PIC（成員）與狀態篩選","🚢 Issues de Roll-out de Redmine — filtra por fecha de inicio (periodo), PIC (miembro) y estado"],
["📤 EDI sent to customers — period / person (owner) filters apply to failures (pending, causes, errors); sent-OK totals come from the log file","📤 EDI gửi cho khách hàng — bộ lọc kỳ / người (chủ sở hữu) áp dụng cho các lỗi (pending, nguyên nhân, danh sách lỗi); tổng gửi OK lấy từ file log","📤 傳送給客戶的 EDI — 期間／人員（負責人）篩選套用於失敗清單（待處理、原因、錯誤）；成功總數來自 log 檔","📤 EDI enviado a clientes — los filtros de periodo / persona (responsable) se aplican a los fallos (pendientes, causas, errores); los totales OK vienen del log"],
["🎓 Training sessions 2026 — internal VN (hosted by Mark) vs S1 / TW training VN staff · filter by date, participant / host and type","🎓 Các buổi training 2026 — nội bộ VN (Mark chủ trì) và S1 / TW đào tạo nhân sự VN · lọc theo ngày, người tham gia / chủ trì và loại","🎓 2026 年培訓場次 — 越南內部（Mark 主持）與 S1／台灣培訓越南人員 · 可依日期、參與者／主持人與類型篩選","🎓 Sesiones de formación 2026 — interna VN (Mark) vs S1 / TW · filtra por fecha, participante / anfitrión y tipo"],
["📚 Production-impact incidents from the lesson-learn files — filter by incident date, owner and impact type","📚 Các sự cố ảnh hưởng sản xuất từ file lesson learn — lọc theo ngày sự cố, người phụ trách và loại ảnh hưởng","📚 來自 Lesson Learn 檔案的生產影響事件 — 可依事件日期、負責人與影響類型篩選","📚 Incidentes con impacto en producción de los archivos lesson-learn — filtra por fecha, responsable y tipo de impacto"],

["Status","Trạng thái","狀態","Estado"],["All statuses","Mọi trạng thái","全部狀態","Todos los estados"],["In progress (open)","Đang xử lý (chưa đóng)","處理中（未結）","En curso (abierto)"],["Closed / Resolved","Đã đóng / Đã giải quyết","已結案／已解決","Cerrado / Resuelto"],
["Overdue","Quá hạn","逾期","Vencido"],["In Progress","Đang xử lý","處理中","En curso"],["Open","Chưa bắt đầu","待開始","Abierto"],["Waiting","Chờ người yêu cầu","等待申請人","En espera"],["Done","Hoàn thành","完成","Hecho"],
["Reply status","Trạng thái trả lời","回覆狀態","Estado de respuesta"],["Not replied (owed)","Chưa trả lời","未回覆","Sin responder"],["Replied","Đã trả lời","已回覆","Respondido"],["Handed off","Đã chuyển người khác","已轉交","Derivado"],["No reply needed","Không cần trả lời","無須回覆","No requiere respuesta"],["All reviewed mails","Tất cả mail đã rà soát","全部已檢視郵件","Todos los correos revisados"],
["Running","Đang chạy","執行中","En ejecución"],["Ending soon","Sắp hết hạn","即將到期","Por vencer"],["Scheduled","Đã lên lịch","已排程","Programado"],["Expired","Đã hết hạn","已到期","Vencido"],["No schedule","Chưa có lịch","無排程","Sin programar"],
["Time and person filters are in the bar above","Bộ lọc thời gian và người ở thanh phía trên","時間與人員篩選在上方列","Los filtros de tiempo y persona están en la barra superior"],

["Customer mail loops & key issues","Chuỗi mail lặp với khách hàng & vấn đề nổi bật","客戶往返郵件串與重點議題","Hilos de correo con clientes y asuntos clave"],
["Customer-related only","Chỉ liên quan khách hàng","僅客戶相關","Solo relacionados con clientes"],
["Customer","Khách hàng","客戶","Cliente"],["Thread","Chuỗi mail","郵件串","Hilo"],["Mails","Số mail","郵件數","Correos"],["First","Đầu tiên","首封","Primero"],["Last","Gần nhất","最近","Último"],["Senders","Người gửi","寄件者","Remitentes"],["Last status","Trạng thái cuối","最後狀態","Último estado"],

["Data update","Cập nhật dữ liệu","資料變更（更新資料）","Actualización de datos"],
["New development","Phát triển mới","新開發","Desarrollo nuevo"],
["All requests","Tất cả yêu cầu","全部申請","Todas las solicitudes"],
["Requests","Yêu cầu","申請","Solicitudes"],
["Data update + new development + other","Cập nhật dữ liệu + phát triển mới + khác","資料變更 + 新開發 + 其他","Actualización de datos + desarrollo nuevo + otros"],
["資料變更 · Data change / update","資料變更 · Cập nhật / sửa dữ liệu","資料變更 · 資料更新","資料變更 · Cambio / actualización de datos"],
["新請求 · 新需求 · 新平台 · 舊程式/報表調整","新請求 · 新需求 · 新平台 · 舊程式/報表調整 (tính năng mới / hotfix / điều chỉnh chương trình)","新請求 · 新需求 · 新平台 · 舊程式/報表調整","新請求 · 新需求 · 新平台 · 舊程式/報表調整 (nuevas funciones / ajustes)"],
["問題處理 · Project","問題處理 · Dự án","問題處理 · 專案","問題處理 · Proyecto"],
/* ---- banner / navigation ---- */
["Team Dashboard","Bảng điều khiển nhóm","團隊儀表板","Panel del equipo"],
["SFCS System Maintenance","Bảo trì hệ thống SFCS","SFCS系統維護課","Mantenimiento del sistema SFCS"],
["⚠ Sample data","⚠ Dữ liệu mẫu","⚠ 範例資料","⚠ Datos de ejemplo"],
["🌓 Theme","🌓 Giao diện","🌓 主題","🌓 Tema"],
["🖨 Print / PDF","🖨 In / PDF","🖨 列印 / PDF","🖨 Imprimir / PDF"],
["Switch light / dark theme","Chuyển giao diện sáng / tối","切換淺色 / 深色主題","Cambiar tema claro / oscuro"],
["Print or save as PDF","In hoặc lưu thành PDF","列印或另存為 PDF","Imprimir o guardar como PDF"],
["Language","Ngôn ngữ","語言","Idioma"],
["📊 Overview","📊 Tổng quan","📊 總覽","📊 Resumen"],
["👥 Members","👥 Thành viên","👥 成員","👥 Miembros"],
["✉️ Mail","✉️ Mail","✉️ 郵件","✉️ Correo"],
["Previous period","Kỳ trước","上一期間","Periodo anterior"],
["Next period","Kỳ sau","下一期間","Periodo siguiente"],
["Reporting period","Kỳ báo cáo","報表期間","Periodo del reporte"],
["From","Từ","從","Desde"],["To","Đến","至","Hasta"],
["All time","Toàn bộ thời gian","全部期間","Todo el tiempo"],
["Last 7 days","7 ngày qua","最近 7 天","Últimos 7 días"],
["Last 30 days","30 ngày qua","最近 30 天","Últimos 30 días"],
["Last 90 days","90 ngày qua","最近 90 天","Últimos 90 días"],
["Custom range…","Tùy chọn khoảng ngày…","自訂範圍…","Rango personalizado…"],
["Members","Thành viên","成員","Miembros"],
["Whole team","Cả nhóm","全組","Todo el equipo"],["whole team","cả nhóm","全組","todo el equipo"],
/* ---- generic ---- */
["No data","Không có dữ liệu","無資料","Sin datos"],
["No data for this period","Không có dữ liệu trong kỳ này","此期間無資料","Sin datos para este periodo"],
["Show more","Xem thêm","顯示更多","Ver más"],
["Total","Tổng","總計","Total"],
["Member","Thành viên","成員","Miembro"],
["Status","Trạng thái","狀態","Estado"],
["Done","Hoàn thành","完成","Hecho"],["Closed","Đã đóng","已關閉","Cerradas"],["Resolved","Đã giải quyết","已解決","Resuelta"],
["In Progress","Đang xử lý","處理中","En curso"],["Open","Đang mở","未結","Abierto"],["Overdue","Quá hạn","逾期","Vencidas"],["overdue","quá hạn","逾期","vencidas"],
["Close","Đóng","結案","Cierre"],
["completed","hoàn thành","完成","completado"],["closed","đã đóng","已關閉","cerrado"],["replied","đã trả lời","已回覆","respondido"],
["Critical","Nghiêm trọng","緊急","Crítica"],["High","Cao","高","Alta"],["Medium","Trung bình","中","Media"],["Low","Thấp","低","Baja"],
["Mon","T2","週一","Lun"],["Tue","T3","週二","Mar"],["Wed","T4","週三","Mié"],["Thu","T5","週四","Jue"],["Fri","T6","週五","Vie"],["Sat","T7","週六","Sáb"],
/* ---- overview ---- */
["Activity trend","Xu hướng hoạt động","活動趨勢","Tendencia de actividad"],
["ITCR status","Trạng thái ITCR","ITCR 狀態","Estado de ITCR"],
["Status breakdown of the requests shown","Phân bổ trạng thái của các yêu cầu đang hiển thị","所顯示需求的狀態分佈","Distribución por estado de las solicitudes mostradas"],
["Member summary","Tổng hợp theo thành viên","成員彙總","Resumen por miembro"],
["Click a column header to sort","Bấm vào tiêu đề cột để sắp xếp","點擊欄位標題以排序","Haga clic en el encabezado de una columna para ordenar"],
["⬇ Export CSV","⬇ Xuất CSV","⬇ 匯出 CSV","⬇ Exportar CSV"],
["Mail replied","Mail đã trả lời","已回覆郵件","Correos respondidos"],
["Redmine issues","Issue Redmine","Redmine 議題","Incidencias de Redmine"],
["ITCR to do","ITCR cần làm","ITCR 待辦","ITCR por hacer"],["ITCR done","ITCR đã xong","ITCR 已完成","ITCR completados"],
["Mail · Replied","Mail · Đã trả lời","郵件 · 已回覆","Correo · Respondidos"],
["Redmine · Issues","Redmine · Issue","Redmine · 議題","Redmine · Incidencias"],
["ITCR · To do","ITCR · Cần làm","ITCR · 待辦","ITCR · Por hacer"],
["Pilot Run · Released","Pilot Run · Đã phát hành","Pilot Run · 已發佈","Pilot Run · Liberados"],
["Closed:","Đã đóng:","已關閉：","Cerradas:"],["· In progress:","· Đang xử lý:","· 處理中：","· En curso:"],["· Open:","· Đang mở:","· 未結：","· Abiertas:"],
["Overdue:","Quá hạn:","逾期：","Vencidas:"],["· Done:","· Hoàn thành:","· 完成：","· Hechas:"],
["Running now:","Đang chạy:","目前執行：","En ejecución:"],
["= prev. period","= kỳ trước","= 前期","= periodo ant."],
["replied to the most mails:","đã trả lời nhiều mail nhất:","回覆最多郵件：","respondió más correos:"],
["ITCR request(s) are","yêu cầu ITCR đang","筆 ITCR 需求已","solicitud(es) de ITCR están"],
["and need attention.","và cần được xử lý.","，需要關注。","y requieren atención."],
["No overdue ITCR requests. Great job!","Không có yêu cầu ITCR nào quá hạn. Làm tốt lắm!","沒有逾期的 ITCR 需求，做得好！","No hay solicitudes de ITCR vencidas. ¡Buen trabajo!"],
["The department released","Bộ phận đã phát hành","部門已發佈","El departamento liberó"],
["pilot build(s);","bản pilot;","個 Pilot 版本；","versión(es) piloto;"],
["running now.","đang chạy.","目前執行中。","en ejecución."],
["SFCS Duty mailbox reply rate:","Tỷ lệ trả lời hộp thư trực SFCS:","SFCS 值班信箱回覆率：","Tasa de respuesta del buzón de guardia SFCS:"],
["mail(s) sent to SFCS Duty in the last 7 days still have no reply.","mail gửi đến hộp thư trực SFCS trong 7 ngày qua vẫn chưa có ai trả lời.","封寄到 SFCS 值班信箱的郵件（近 7 天）仍未回覆。","correo(s) enviados al buzón de guardia SFCS en los últimos 7 días siguen sin respuesta."],
["Mail replies","Mail đã trả lời","郵件回覆","Respuestas de correo"],
/* ---- members tab ---- */
["Redmine — Issues","Redmine — Issue","Redmine — 議題","Redmine — Incidencias"],
["Mail — Replied","Mail — Đã trả lời","郵件 — 已回覆","Correo — Respondidos"],
["Number of mails each member replied to in the period","Số mail mỗi thành viên đã trả lời trong kỳ","各成員於期間內回覆的郵件數","Número de correos que respondió cada miembro en el periodo"],
["Issues logged by each member (issue author) in the period — Closed vs In Progress","Số issue do từng thành viên (tác giả issue) tạo trong kỳ — Đã đóng so với Đang xử lý","各成員（議題作者）於期間內建立的議題 — 已關閉 vs 處理中","Incidencias registradas por cada miembro (autor) en el periodo — Cerradas vs En curso"],
["ITCR — Work requests by owner","ITCR — Đơn công việc theo người phụ trách","ITCR — 依負責人統計的工作需求","ITCR — Solicitudes de trabajo por responsable"],
["See the Redmine and ITCR tabs for the full detail of each source.","Xem tab Redmine và ITCR để biết chi tiết từng nguồn.","各來源的完整明細請見 Redmine 與 ITCR 分頁。","Consulte las pestañas Redmine e ITCR para ver el detalle completo de cada fuente."],
["Done (Close)","Hoàn thành (Close)","已完成（結案）","Hecho (Cierre)"],
["In Progress (PG / SIT / UAT)","Đang xử lý (PG / SIT / UAT)","處理中（PG / SIT / UAT）","En curso (PG / SIT / UAT)"],
["Open (SA/SD / RA)","Chưa xử lý (SA/SD / RA)","未開始（SA/SD / RA）","Abierto (SA/SD / RA)"],
/* ---- redmine tab ---- */
["Redmine issues over time","Số issue Redmine theo thời gian","Redmine 議題趨勢","Incidencias de Redmine en el tiempo"],
["Issue status","Trạng thái issue","議題狀態","Estado de incidencias"],
["Closed / Resolved vs still In Progress","Đã đóng / Đã giải quyết so với còn đang xử lý","已關閉 / 已解決 vs 仍在處理中","Cerradas / Resueltas vs aún en curso"],
["Redmine issues per member per month","Số issue Redmine theo thành viên và tháng","每位成員每月 Redmine 議題數","Incidencias de Redmine por miembro y mes"],
["All months since 2026-06-01 (member filter applies, period filter does not). Darker = more issues.","Tất cả các tháng từ 2026-06-01 (áp dụng bộ lọc thành viên, không áp dụng bộ lọc thời gian). Màu đậm hơn = nhiều issue hơn.","2026-06-01 起的所有月份（套用成員篩選，不受期間篩選影響）。顏色越深＝議題越多。","Todos los meses desde 2026-06-01 (aplica el filtro de miembro, no el de periodo). Más oscuro = más incidencias."],
["Redmine issues by category","Issue Redmine theo nhóm","Redmine 議題分類","Incidencias de Redmine por categoría"],
["Grouped by the [tag] in the subject — current period","Nhóm theo [tag] trong tiêu đề — kỳ đang chọn","依主旨中的 [標籤] 分組 — 目前期間","Agrupadas por la [etiqueta] del asunto — periodo actual"],
["Issue list","Danh sách issue","議題清單","Lista de incidencias"],
["Open only (In Progress)","Chỉ đang mở (Đang xử lý)","僅未結（處理中）","Solo abiertas (En curso)"],
["Closed only","Chỉ đã đóng","僅已關閉","Solo cerradas"],
["All issues","Tất cả issue","全部議題","Todas las incidencias"],
["🔍 Search #, subject, category...","🔍 Tìm #, tiêu đề, nhóm...","🔍 搜尋 #、主旨、分類…","🔍 Buscar #, asunto, categoría..."],
["Issues logged","Issue đã tạo","已建立議題","Incidencias registradas"],
["Closed / Resolved","Đã đóng / Đã giải quyết","已關閉 / 已解決","Cerradas / Resueltas"],
["Still in progress","Còn đang xử lý","仍在處理中","Aún en curso"],
["Top contributor","Người tạo nhiều nhất","貢獻最多者","Mayor contribuidor"],
["Avg","TB","平均","Prom."],
["of issues in the period","số issue trong kỳ","期間議題","de las incidencias del periodo"],
["Oldest open:","Cũ nhất đang mở:","最久未結：","Más antigua abierta:"],
["days","ngày","天","días"],
["Nothing open","Không có mục đang mở","沒有未結項目","Nada abierto"],
["Created","Ngày tạo","建立日期","Creado"],["Author","Tác giả","作者","Autor"],["Category","Nhóm","分類","Categoría"],
["Age (days)","Tuổi (ngày)","天數","Antigüedad (días)"],["Subject","Tiêu đề","主旨","Asunto"],
["Other","Khác","其他","Otros"],
/* ---- ITCR tab ---- */
["ITCR requests","Yêu cầu ITCR","ITCR 需求","Solicitudes ITCR"],
["To do","Cần làm","待辦","Por hacer"],
["Created in period + open backlog","Tạo trong kỳ + tồn đọng chưa đóng","期間內建立 + 未結積壓","Creadas en el periodo + pendientes abiertas"],
["Due within 14 days:","Đến hạn trong 14 ngày:","14 天內到期：","Vencen en 14 días:"],
["Not closed, past expected date","Chưa đóng, đã quá ngày dự kiến","未結案且已逾預期日","No cerradas y pasada la fecha esperada"],
["of requests shown","số yêu cầu đang hiển thị","佔所顯示需求","de las solicitudes mostradas"],
["Status breakdown of the requests shown (created in the period + open backlog)","Phân bổ trạng thái các yêu cầu đang hiển thị (tạo trong kỳ + tồn đọng chưa đóng)","所顯示需求的狀態分佈（期間內建立 + 未結積壓）","Distribución por estado de las solicitudes mostradas (creadas en el periodo + pendientes abiertas)"],
["By workflow stage","Theo giai đoạn xử lý","依流程階段","Por etapa del flujo"],
["Current stage of each request: SA/SD → RA → PG → SIT → UAT → Close","Giai đoạn hiện tại của mỗi yêu cầu: SA/SD → RA → PG → SIT → UAT → Close","各需求目前階段：SA/SD → RA → PG → SIT → UAT → Close","Etapa actual de cada solicitud: SA/SD → RA → PG → SIT → UAT → Close"],
["Owner = developer, else pending handler, else responsible person. “Overdue” = not closed and past the expected date.","Người phụ trách = lập trình viên; nếu không có thì là người xử lý đang chờ, rồi đến người chịu trách nhiệm. “Quá hạn” = chưa đóng và đã qua ngày dự kiến.","負責人＝開發人員，其次為待處理者，再其次為負責人。「逾期」＝未結案且已超過預期日。","Responsable = desarrollador; si no, el encargado pendiente; si no, la persona responsable. “Vencida” = no cerrada y pasada la fecha esperada."],
["By priority and type","Theo mức ưu tiên và loại","依優先級與類型","Por prioridad y tipo"],
["Priority (級別) and change type (異動類型)","Mức ưu tiên (級別) và loại thay đổi (異動類型)","優先級（級別）與異動類型","Prioridad (級別) y tipo de cambio (異動類型)"],
["ITCR request list","Danh sách đơn ITCR","ITCR 需求清單","Lista de solicitudes ITCR"],
["Include closed requests","Bao gồm đơn đã đóng","包含已結案需求","Incluir solicitudes cerradas"],
["Request","Đơn","需求單","Solicitud"],["Description","Mô tả","說明","Descripción"],["Requester","Người yêu cầu","申請人","Solicitante"],
["Owner","Người phụ trách","負責人","Responsable"],["Stage","Giai đoạn","階段","Etapa"],["Priority","Ưu tiên","優先級","Prioridad"],
["Pending","Đang chờ","待處理者","Pendiente"],["Expected","Dự kiến","預期日","Esperada"],
["Program / report adjustment","Điều chỉnh chương trình / báo cáo","程式 / 報表調整","Ajuste de programa / reporte"],
["New requirement","Yêu cầu mới","新需求","Requerimiento nuevo"],
["New requirement (new platform)","Yêu cầu mới (nền tảng mới)","新需求（新平台）","Requerimiento nuevo (plataforma nueva)"],
["Data change","Cập nhật dữ liệu","資料變更","Cambio de datos"],
["Problem handling","Giải quyết vấn đề","問題處理","Resolución de problemas"],
["Project","Dự án","專案","Proyecto"],
["Waiting for requester","Chờ người yêu cầu","等待申請人","En espera del solicitante"],
["Start","Bắt đầu (chờ người yêu cầu)","開始（待申請人）","Inicio (espera solicitante)"],
["Approval","Chờ chủ quản người yêu cầu duyệt","申請人主管簽核","Aprobación del jefe del solicitante"],
/* ---- mail tab ---- */
["Data coverage.","Phạm vi dữ liệu.","資料範圍。","Cobertura de datos."],
["All mails sent by the team members that are visible in the Outlook mailbox, from","Tất cả mail do các thành viên gửi mà hộp thư Outlook nhìn thấy, từ","Outlook 信箱中可見的團隊成員寄出之所有郵件，自","Todos los correos enviados por los miembros del equipo visibles en el buzón de Outlook, desde"],
["to today.","đến hôm nay.","至今日。","hasta hoy."],
["= subject starting with RE / Re / TL / Trả lời / 回覆 (this is the main “replied” figure); forwards, new mails and automail threads are counted separately. Daily automated reports sent by Ben’s scripts are excluded from the totals.","= tiêu đề bắt đầu bằng RE / Re / TL / Trả lời / 回覆 (đây là số liệu “đã trả lời” chính); mail chuyển tiếp, mail mới và luồng automail được đếm riêng. Các báo cáo tự động hằng ngày do script của Ben gửi không tính vào tổng.","＝主旨以 RE / Re / TL / Trả lời / 回覆 開頭（此為主要的「已回覆」指標）；轉寄、新郵件與 automail 串另行計算。Ben 的腳本每日寄出的自動報表不計入總數。","= asunto que empieza con RE / Re / TL / Trả lời / 回覆 (es la cifra principal de “respondidos”); los reenvíos, los correos nuevos y los hilos de automail se cuentan por separado. Los reportes automáticos diarios enviados por los scripts de Ben se excluyen de los totales."],
["The mailbox only holds full history from about","Hộp thư chỉ có đầy đủ lịch sử từ khoảng","信箱僅從約","El buzón solo conserva el historial completo desde aproximadamente"],
["; earlier months (Jun–Jul) are incomplete, so low numbers there reflect missing mail, not low activity.","; các tháng trước đó (T6–T7) chưa đầy đủ nên số thấp ở đó phản ánh việc thiếu mail, không phải hoạt động thấp.","起才完整；更早的月份（6–7 月）資料不完整，數字偏低反映的是缺少郵件，而非活動量低。","; los meses anteriores (jun–jul) están incompletos, por lo que las cifras bajas reflejan correos faltantes, no poca actividad."],
["Replies in period","Mail trả lời trong kỳ","期間回覆數","Respuestas en el periodo"],
["Total mails sent","Tổng mail đã gửi","已寄郵件總數","Total de correos enviados"],
["Automail threads","Luồng automail","Automail 串","Hilos de automail"],
["Duty mailbox reply rate","Tỷ lệ trả lời hộp thư trực","值班信箱回覆率","Tasa de respuesta del buzón de guardia"],
["Mail activity by member","Hoạt động mail theo thành viên","各成員郵件活動","Actividad de correo por miembro"],
["Every mail sent by the member in the selected period. “Automail threads” = replies / forwards about automail problems exchanged with other units (EDI.Loader results, VIVINT checks, …).","Mọi mail do thành viên gửi trong kỳ đã chọn. “Luồng automail” = mail trả lời / chuyển tiếp về sự cố automail trao đổi với đơn vị khác (kết quả EDI.Loader, kiểm tra VIVINT, …).","所選期間內成員寄出的每封郵件。「Automail 串」＝與其他單位往來、關於 automail 異常的回覆 / 轉寄（EDI.Loader 結果、VIVINT 檢查等）。","Cada correo enviado por el miembro en el periodo seleccionado. “Hilos de automail” = respuestas / reenvíos sobre problemas de automail con otras unidades (resultados de EDI.Loader, revisiones de VIVINT, …)."],
["Replies","Trả lời","回覆","Respuestas"],["· Forwards","· Chuyển tiếp","· 轉寄","· Reenvíos"],["· New","· Mới","· 新郵件","· Nuevos"],["Forwards","Chuyển tiếp","轉寄","Reenvíos"],["New","Mới","新郵件","Nuevos"],
["Total sent","Tổng đã gửi","寄出總數","Total enviados"],["Auto reports","Báo cáo tự động","自動報表","Reportes automáticos"],
["Automail problem threads by system","Luồng sự cố automail theo hệ thống","各系統 automail 異常串","Hilos de problemas de automail por sistema"],
["Mails about automail issues handled with other units — selected period","Mail về sự cố automail đã xử lý với đơn vị khác — kỳ đã chọn","與其他單位處理的 automail 異常郵件 — 所選期間","Correos sobre problemas de automail atendidos con otras unidades — periodo seleccionado"],
["Other automail","Automail khác","其他 automail","Otros automail"],
["Replies per member per month","Số mail trả lời theo thành viên và tháng","每位成員每月回覆數","Respuestas por miembro y mes"],
["All months since the start date (not affected by the period filter). Darker = more replies.","Tất cả các tháng từ ngày bắt đầu (không bị ảnh hưởng bởi bộ lọc thời gian). Màu đậm hơn = nhiều mail trả lời hơn.","自起始日以來的所有月份（不受期間篩選影響）。顏色越深＝回覆越多。","Todos los meses desde la fecha de inicio (no afecta el filtro de periodo). Más oscuro = más respuestas."],
["SFCS Duty mailbox — 24h reply tracking","Hộp thư trực SFCS — theo dõi trả lời 24h","SFCS 值班信箱 — 24 小時回覆追蹤","Buzón de guardia SFCS — seguimiento de respuestas 24 h"],
["Duty mailbox status","Trạng thái hộp thư trực","值班信箱狀態","Estado del buzón de guardia"],
["Snapshot from DailyReport.xlsx","Ảnh chụp từ DailyReport.xlsx","取自 DailyReport.xlsx 的快照","Instantánea de DailyReport.xlsx"],
["Received","Nhận lúc","收件時間","Recibido"],["Sender","Người gửi","寄件者","Remitente"],
["Replied","Đã trả lời","已回覆","Respondido"],
["Waiting Confirm","Chờ xác nhận","待確認","Esperando confirmación"],["Waiting confirm","Chờ xác nhận","待確認","Esperando confirmación"],
["No Reply","Chưa trả lời","未回覆","Sin respuesta"],["No reply","Chưa trả lời","未回覆","Sin respuesta"],
["No Need Reply","Không cần trả lời","無需回覆","No requiere respuesta"],["No need to reply","Không cần trả lời","無需回覆","No requiere respuesta"],
/* ---- unreplied (new) ---- */
["Mails waiting for a reply","Mail đang chờ trả lời","待回覆郵件","Correos pendientes de respuesta"],
["Mails nobody has replied to yet. Assignment order: ① mails addressed directly (To) to team members → those members; ② mails sent to the SFCS Duty mailbox (V2SFCS.MIS) without naming anyone, or to the whole team → the people on duty when the mail arrived (Day shift 08:00–17:30 · OT 17:30–20:00 Mon–Sat · Night shift 20:00–08:00; Sunday OT hours count as Night). Thank-you / acknowledgement mails are ignored.","Các mail chưa ai trả lời. Thứ tự gán: ① mail gửi trực tiếp (To) cho thành viên → gán cho chính các thành viên đó; ② mail gửi đến hộp thư trực SFCS (V2SFCS.MIS) mà không nêu tên ai, hoặc gửi cả team → gán cho những người trực lúc mail đến (ca ngày 08:00–17:30 · OT 17:30–20:00 T2–T7 · ca đêm 20:00–08:00; giờ OT Chủ nhật tính là ca đêm). Mail cảm ơn / xác nhận đã nhận bị bỏ qua.","尚無人回覆的郵件。指派順序：① 直接（收件者 To）寄給團隊成員的郵件 → 指派給該成員；② 寄到 SFCS 值班信箱（V2SFCS.MIS）但未指名任何人、或寄給全組的郵件 → 指派給郵件到達時的值班人員（日班 08:00–17:30 · OT 17:30–20:00 週一至週六 · 夜班 20:00–08:00；週日 OT 時段視為夜班）。感謝 / 確認收悉類郵件不計入。","Correos que nadie ha respondido. Orden de asignación: ① correos dirigidos directamente (Para) a miembros del equipo → esos miembros; ② correos enviados al buzón de guardia SFCS (V2SFCS.MIS) sin nombrar a nadie, o a todo el equipo → quienes estaban de guardia cuando llegó (turno de día 08:00–17:30 · OT 17:30–20:00 lun–sáb · turno de noche 20:00–08:00; las horas de OT del domingo cuentan como noche). Se ignoran los correos de agradecimiento / acuse de recibo."],
["Recipients (To / Cc) were read from the Outlook mailbox. Mails that exist only in the shared Duty mailbox and not in Ben’s mailbox have unknown recipients, so they are assigned to the people on duty (marked “recipients unknown”).","Người nhận (To / Cc) được đọc từ hộp thư Outlook. Mail chỉ tồn tại trong hộp thư trực dùng chung mà không có trong hộp thư của Ben thì không biết người nhận, nên được gán cho người trực (đánh dấu “chưa rõ người nhận”).","收件者（To / Cc）取自 Outlook 信箱。僅存在於共用值班信箱、而不在 Ben 信箱中的郵件無法得知收件者，因此指派給值班人員（標示「收件者不明」）。","Los destinatarios (Para / CC) se leyeron del buzón de Outlook. Los correos que solo existen en el buzón de guardia compartido y no en el de Ben tienen destinatarios desconocidos, por lo que se asignan a quienes estaban de guardia (marcados “destinatarios desconocidos”)."],
["Assigned to","Gán cho","指派給","Asignado a"],
["Basis","Căn cứ","指派依據","Criterio"],
["Direct (To)","Gửi trực tiếp (To)","直接收件 (To)","Directo (Para)"],
["Cc","Cc","副本 (Cc)","CC"],
["Duty mailbox","Hộp thư trực","值班信箱","Buzón de guardia"],
["Duty mailbox · recipients unknown","Hộp thư trực · chưa rõ người nhận","值班信箱 · 收件者不明","Buzón de guardia · destinatarios desconocidos"],
["Sent directly","Gửi trực tiếp","直接寄送","Enviados directo"],
["· Via duty mailbox","· Qua hộp thư trực","· 經值班信箱","· Vía buzón de guardia"],
["Each flagged mail was checked inside its whole mail loop (earlier and later messages, who replied, thanks, forwards, other recipients). Only mails where the team still owes an answer are counted; the others are kept for audit — tick the box to see them with the reason.","Mỗi mail bị đánh dấu đều được kiểm tra trong toàn bộ chuỗi mail của nó (mail trước và sau, ai đã trả lời, lời cảm ơn, chuyển tiếp, người nhận khác). Chỉ những mail mà team còn nợ câu trả lời mới được tính; các mail còn lại được giữ lại để đối chiếu — tick ô bên dưới để xem kèm lý do.","每封被標記的郵件都已放在完整郵件串中檢視（前後郵件、誰已回覆、感謝、轉寄、其他收件者）。只有團隊仍欠回覆的郵件才會計入；其餘保留供稽核 — 勾選下方選項即可連同原因一併查看。","Cada correo marcado se revisó dentro de todo su hilo (mensajes anteriores y posteriores, quién respondió, agradecimientos, reenvíos, otros destinatarios). Solo se cuentan los correos a los que el equipo aún debe respuesta; los demás se conservan para auditoría — marque la casilla para verlos con el motivo."],
["Show mails reviewed as not needing a reply","Hiện cả mail đã rà soát là không cần trả lời","顯示已審視為無需回覆的郵件","Mostrar correos revisados que no requieren respuesta"],
["Reviewed: no reply owed","Đã rà soát: không cần trả lời","已審視：無需回覆","Revisados: sin respuesta pendiente"],
["Review","Rà soát","審視結果","Revisión"],
["Named in mail","Được nêu tên trong mail","信中點名","Nombrado en el correo"],
["Needs reply","Cần trả lời","需回覆","Requiere respuesta"],
["Unclear","Chưa rõ","不明","Poco claro"],
["Not reviewed","Chưa rà soát","未審視","Sin revisar"],
["Already answered","Đã được trả lời","已回覆","Ya respondido"],
["Closed / thanks","Đã chốt / cảm ơn","已結案 / 感謝","Cerrado / gracias"],
["FYI · no reply needed","Chỉ để biết · không cần trả lời","僅供參考 · 無需回覆","Informativo · sin respuesta"],
["Handled by others","Người khác xử lý","由他人處理","Atendido por otros"],
["Superseded by later mail","Đã có mail sau thay thế","已被後續郵件取代","Sustituido por un correo posterior"],
["📚 Lesson Learn","📚 Bài học kinh nghiệm","📚 經驗教訓","📚 Lecciones aprendidas"],
["📚 Production-impact incidents from the lesson-learn files — not affected by the period / member filters","📚 Các sự cố ảnh hưởng sản xuất từ file lesson learn — không bị ảnh hưởng bởi bộ lọc kỳ / thành viên","📚 來自 Lesson Learn 檔案的生產影響事件 — 不受期間 / 成員篩選影響","📚 Incidentes con impacto en producción de los archivos de lecciones aprendidas — no les afectan los filtros de periodo / miembro"],
["Lesson learn list","Danh sách lesson learn","Lesson Learn 清單","Lista de lecciones aprendidas"],
["One row = one incident (newest first). Impact shows how long production / the system was stopped when the file states it.","Mỗi dòng = một sự việc (mới nhất trước). Impact cho biết thời gian dừng chuyền / hệ thống khi file có ghi.","一列 = 一起事件（最新在前）。Impact 顯示檔案中記載的停線 / 系統中斷時間。","Cada fila = un incidente (más reciente primero). Impacto muestra cuánto tiempo se detuvo la producción / el sistema cuando el archivo lo indica."],
["All impact types","Mọi loại ảnh hưởng","所有影響類型","Todos los tipos de impacto"],
["Production blocked","Sản xuất bị chặn / dừng","生產受阻 / 停線","Producción bloqueada"],
["System / monitoring down","Hệ thống / giám sát ngừng hoạt động","系統 / 監控中斷","Sistema / monitoreo caído"],
["Quality / customer data","Chất lượng / dữ liệu khách hàng","品質 / 客戶資料","Calidad / datos del cliente"],
["🔍 Search incident, system, owner...","🔍 Tìm sự việc, hệ thống, người viết...","🔍 搜尋事件、系統、撰寫人...","🔍 Buscar incidente, sistema, autor..."],
["Lessons recorded","Số lesson learn","已記錄事件數","Lecciones registradas"],
["Line / station / reel splice stopped or blocked","Chuyền / trạm / splice cuộn bị dừng hoặc chặn","產線 / 站別 / 換料接料停止或受阻","Línea / estación / empalme de rollo detenido o bloqueado"],
["Longest stated downtime","Thời gian dừng dài nhất được ghi","已記載最長中斷時間","Mayor tiempo de paro indicado"],
["Downtime not stated in file","Chưa ghi thời gian dừng trong file","檔案中未記載中斷時間","Paro no indicado en el archivo"],
["Please complete the duration in the lesson-learn file","Cần bổ sung thời lượng vào file lesson learn","請在 Lesson Learn 檔案補上時間長度","Complete la duración en el archivo de lecciones aprendidas"],
["Impact · line / system downtime","Impact · thời gian dừng chuyền / hệ thống","Impact · 停線 / 系統中斷時間","Impacto · tiempo de paro de línea / sistema"],
["Problem statement","Nội dung (Problem Statement)","問題描述 (Problem Statement)","Descripción del problema"],
["Impact","Impact (ảnh hưởng)","影響 (Impact)","Impacto"],
["Root cause & corrective action","Nguyên nhân gốc & hành động khắc phục","根本原因與矯正措施","Causa raíz y acción correctiva"],
["Root cause","Nguyên nhân gốc","根本原因","Causa raíz"],
["Corrective action","Hành động khắc phục","矯正措施","Acción correctiva"],
["Source file","File nguồn","來源檔案","Archivo fuente"],
["Written by","Người viết","撰寫人","Redactado por"],
["Reference","Tham chiếu","參考","Referencia"],
["report date","ngày báo cáo","報告日期","fecha del informe"],
["since","từ","自","desde"],
["Total downtime / production impact","Tổng thời gian dừng chuyền / ảnh hưởng sản xuất","停線 / 生產影響總時間","Tiempo total de paro / impacto en producción"],
["Date","Ngày xảy ra","發生日期","Fecha"],
["Lesson learn","Lesson learn","Lesson Learn","Lección aprendida"],
["Downtime / production impact","Thời gian dừng chuyền / ảnh hưởng sản xuất","停線 / 生產影響時間","Paro / impacto en producción"],
["Sum of stated durations","Tổng các thời lượng đã ghi","已記載時間加總","Suma de duraciones indicadas"],
["📤 EDI","📤 EDI","📤 EDI","📤 EDI"],
["📤 EDI sent to customers — department-wide, not affected by the period / member filters","📤 EDI gửi cho khách hàng — số liệu toàn bộ phận, không bị ảnh hưởng bởi bộ lọc kỳ / thành viên","📤 傳送給客戶的 EDI — 全課數據，不受期間 / 成員篩選影響","📤 EDI enviado a clientes — cifras de todo el departamento, sin afectar por los filtros de periodo / miembro"],
["EDI by customer","EDI theo khách hàng","各客戶 EDI","EDI por cliente"],
["Click a customer row to filter the lists below. Pending = DN / MO that failed in the automail and has no successful send in the log file.","Bấm vào một dòng khách hàng để lọc các danh sách bên dưới. Pending = DN / MO báo lỗi trong automail và chưa có lần gửi thành công trong file log.","點選客戶列可篩選下方清單。Pending = automail 回報失敗、且 log 檔中尚無成功傳送紀錄的 DN / MO。","Haga clic en un cliente para filtrar las listas de abajo. Pendiente = DN / MO que falló en el automail y no tiene un envío exitoso en el archivo de log."],
["Failure causes","Nguyên nhân lỗi","失敗原因","Causas de fallo"],
["Cause reported by the automail (unique DN / MO)","Nguyên nhân do automail báo (DN / MO duy nhất)","automail 回報的原因（不重複 DN / MO）","Causa informada por el automail (DN / MO únicos)"],
["DN sent per month","DN gửi theo tháng","每月傳送 DN 數","DN enviados por mes"],
["Unique DN sent successfully (log file), all customers","DN duy nhất đã gửi thành công (file log), mọi khách hàng","成功傳送的不重複 DN（log 檔），所有客戶","DN únicos enviados con éxito (archivo de log), todos los clientes"],
["Successful DN found in Outlook but missing in the log file","DN thành công có trong Outlook nhưng thiếu trong file log","Outlook 中有成功紀錄、但 log 檔缺少的 DN","DN exitosos en Outlook pero ausentes en el archivo de log"],
["Customers that are not in 20261201.xlsx — added from the automail success rows","Khách hàng chưa có trong 20261201.xlsx — bổ sung từ các dòng thành công của automail","不在 20261201.xlsx 的客戶 — 由 automail 成功列補入","Clientes que no están en 20261201.xlsx — agregados desde las filas exitosas del automail"],
["DN / MO with errors","DN / MO bị lỗi","異常的 DN / MO","DN / MO con errores"],
["One row = one DN / MO + error message (repeats merged). Newest first.","Mỗi dòng = một DN / MO + thông báo lỗi (các lần lặp được gộp). Mới nhất trước.","一列 = 一個 DN / MO + 錯誤訊息（重複已合併），最新在前。","Cada fila = un DN / MO + mensaje de error (repeticiones combinadas). Más reciente primero."],
["Pending only","Chỉ pending","僅待處理","Solo pendientes"],
["Resolved (later sent OK)","Đã xử lý (sau đó gửi OK)","已解決（之後傳送成功）","Resueltos (enviados después)"],
["All","Tất cả","全部","Todos"],
["🔍 Search customer, DN, MO, message...","🔍 Tìm khách hàng, DN, MO, thông báo...","🔍 搜尋客戶、DN、MO、訊息...","🔍 Buscar cliente, DN, MO, mensaje..."],
["Customers with EDI","Khách hàng có EDI","有 EDI 的客戶","Clientes con EDI"],
["EDI files sent OK","File EDI gửi thành công","成功傳送的 EDI 檔案","Archivos EDI enviados OK"],
["DN sent OK","DN gửi thành công","成功傳送 DN","DN enviados OK"],
["MO sent OK","MO gửi thành công","成功傳送 MO","MO enviados OK"],
["DN / MO pending","DN / MO đang pending","待處理 DN / MO","DN / MO pendientes"],
["Failed post files","File post lỗi","Post 失敗檔案","Archivos post fallidos"],
["Unique DN in the log file","DN duy nhất trong file log","log 檔中不重複 DN","DN únicos en el archivo de log"],
["Unique MO (Qualcomm test logs)","MO duy nhất (log test Qualcomm)","不重複 MO（Qualcomm 測試 log）","MO únicos (logs de prueba Qualcomm)"],
["Failed in automail, not sent yet","Báo lỗi trong automail, chưa gửi được","automail 回報失敗、尚未傳送","Falló en el automail, aún sin enviar"],
["Post Fail rows in the log (Mist)","Dòng Post Fail trong log (Mist)","log 中的 Post Fail 列（Mist）","Filas Post Fail en el log (Mist)"],
["Customer","Khách hàng","客戶","Cliente"],
["Files OK","File OK","成功檔案","Archivos OK"],
["DN OK","DN OK","DN 成功","DN OK"],
["MO OK","MO OK","MO 成功","MO OK"],
["Failed files","File lỗi","失敗檔案","Archivos fallidos"],
["Last sent","Gửi gần nhất","最近傳送","Último envío"],
["not in log file","chưa có trong file log","不在 log 檔","no está en el log"],
["Cause","Nguyên nhân","原因","Causa"],
["Customers","Khách hàng","客戶","Clientes"],
["EDI type","Loại EDI","EDI 類型","Tipo de EDI"],
["First seen","Thấy lần đầu","首次出現","Primera vez"],
["Last seen","Thấy gần nhất","最近出現","Última vez"],
["Times","Số lần","次數","Veces"],
["Error message","Thông báo lỗi","錯誤訊息","Mensaje de error"],
["Sent later","Đã gửi sau đó","之後已傳送","Enviado después"],
["DN / MO","DN / MO","DN / MO","DN / MO"],
["Part number not set up in EDI_CUST_SET (IE must maintain)","Mã liệu chưa cài đặt trong EDI_CUST_SET (IE cần bổ sung)","料號未在 EDI_CUST_SET 維護（需 IE 維護）","Número de parte no configurado en EDI_CUST_SET (IE debe mantenerlo)"],
["DN not found in ERP / no shipping data yet (SA must post DN)","Không thấy DN trong ERP / chưa có dữ liệu xuất hàng (SA cần hoàn tất DN)","ERP 找不到 DN / 尚無出貨資料（需 SA 過帳）","DN no encontrado en ERP / sin datos de envío (SA debe contabilizar)"],
["ERP BillOfLading is empty","BillOfLading trong ERP bị trống","ERP 的 BillOfLading 為空","BillOfLading de ERP vacío"],
["DN data already generated (duplicate)","Dữ liệu DN đã tạo trước đó (trùng)","DN 資料已產生過（重複）","Datos del DN ya generados (duplicado)"],
["Part-number quantity mismatch","Số lượng theo mã liệu không khớp","料號數量不一致","Cantidad por número de parte no coincide"],
["DN / part number data not found","Không tìm thấy dữ liệu DN / mã liệu","找不到 DN / 料號資料","No se encontraron datos de DN / número de parte"],
["Duplicate serial / CHIP_SERIAL_NUMBER","Trùng serial / CHIP_SERIAL_NUMBER","序號 / CHIP_SERIAL_NUMBER 重複","Serie / CHIP_SERIAL_NUMBER duplicado"],
["Previous-stage serial status not found","Không thấy trạng thái serial ở công đoạn trước","查無前一階序號狀態","No se encontró el estado de serie de la etapa previa"],
["Serial has no test item / MAC / flex-field record","Serial thiếu hạng mục test / MAC / flex-field","序號缺少測試項目 / MAC / flex-field 紀錄","La serie no tiene prueba / MAC / flex-field"],
["DN quantity mismatch (picking qty vs data found)","Số lượng DN không khớp (picking so với dữ liệu tìm được)","DN 數量不一致（揀貨量與取得資料）","Cantidad del DN no coincide (picking vs datos)"],
["Production data not ready yet – will retry","Dữ liệu sản xuất chưa sẵn sàng – sẽ thử lại","生產資料尚未就緒 – 將重試","Datos de producción aún no listos – se reintentará"],
["SFTP test data not ready / missing","Dữ liệu test trên SFTP chưa sẵn sàng / thiếu","SFTP 測試資料未就緒 / 缺漏","Datos de prueba en SFTP no listos / faltantes"],
["API upload error (duplicate / timeout)","Lỗi upload API (trùng / timeout)","API 上傳錯誤（重複 / 逾時）","Error de carga API (duplicado / tiempo agotado)"],
["FTP path not found","Không tìm thấy đường dẫn FTP","找不到 FTP 路徑","Ruta FTP no encontrada"],
["Upload status summary (trace / SFTP)","Tổng hợp trạng thái upload (trace / SFTP)","上傳狀態摘要（trace / SFTP）","Resumen de estado de carga (trace / SFTP)"],
["File waiting to be uploaded","File đang chờ upload","檔案待上傳","Archivo en espera de carga"],
["Program exception while building data (needs developer fix)","Lỗi chương trình khi tạo dữ liệu (cần dev sửa)","產生資料時程式例外（需開發修正）","Excepción del programa al generar datos (requiere corrección)"],
["Component internal PN not maintained","Mã liệu nội bộ linh kiện chưa được duy trì","元件內部料號未維護","PN interno del componente sin mantener"],
["Customer PN mapping failed (batch aborted)","Ánh xạ mã khách hàng thất bại (hủy cả lô)","客戶料號對應失敗（批次中止）","Falló el mapeo de PN del cliente (lote abortado)"],
["ERP data missing / inconsistent (AWB, picking no., qty)","Dữ liệu ERP thiếu / không nhất quán (AWB, picking no., số lượng)","ERP 資料短缺 / 不一致（AWB、揀貨單、數量）","Datos ERP faltantes / inconsistentes (AWB, picking, cantidad)"],
["Customer API connection down","Mất kết nối API khách hàng","客戶 API 連線中斷","Conexión API del cliente caída"],
["Warehouse scanned-out qty < DN qty","Số lượng kho quét xuất < số lượng DN","倉庫刷出貨數 < DN 數量","Cantidad escaneada del almacén < cantidad del DN"],
["No factory PPS outbound binding for DN","DN chưa gắn xuất kho PPS của nhà máy","DN 無工廠 PPS 出庫綁定","DN sin vínculo de salida PPS de fábrica"],
["No message in mail","Mail không có thông báo","郵件無訊息內容","Sin mensaje en el correo"],
["Error lines","Số dòng lỗi","錯誤列數","Líneas de error"],
["already generated earlier","đã tạo trước đó","先前已產生","ya generado antes"],
["🚢 Roll-out","🚢 Roll-out","🚢 Roll-out","🚢 Roll-out"],
["🚢 Roll-out issues from Redmine — department-wide, not affected by the period / member filters","🚢 Các issue Roll-out từ Redmine — số liệu toàn bộ phận, không bị ảnh hưởng bởi bộ lọc kỳ / thành viên","🚢 來自 Redmine 的 Roll-out 議題 — 全課數據，不受期間 / 成員篩選影響","🚢 Issues de Roll-out de Redmine — cifras de todo el departamento, sin afectar por los filtros de periodo / miembro"],
["Roll-out list","Danh sách Roll-out","Roll-out 清單","Lista de Roll-out"],
["PIC = issue author in Redmine. Completed date is blank while the roll-out is not completed.","PIC = người tạo issue trên Redmine. Ngày hoàn thành để trống khi roll-out chưa hoàn thành.","PIC = Redmine 議題建立者。未完成時完成日期留空。","PIC = autor del issue en Redmine. La fecha de finalización queda en blanco mientras no esté completado."],
["All statuses","Mọi trạng thái","所有狀態","Todos los estados"],
["Not completed","Chưa hoàn thành","未完成","No completado"],
["Completed","Đã hoàn thành","已完成","Completado"],
["🔍 Search title, PIC...","🔍 Tìm tiêu đề, PIC...","🔍 搜尋標題、PIC...","🔍 Buscar título, PIC..."],
["Completion rate","Tỉ lệ hoàn thành","完成率","Tasa de finalización"],
["Completed / not completed / total","Hoàn thành / chưa hoàn thành / tổng số","已完成 / 未完成 / 總數","Completado / no completado / total"],
["Total roll-outs","Tổng số Roll-out","Roll-out 總數","Total de Roll-out"],
["Average days open","Số ngày mở trung bình","平均未結天數","Promedio de días abiertos"],
["Not-completed roll-outs, since start date","Roll-out chưa hoàn thành, tính từ ngày bắt đầu","未完成的 Roll-out，自開始日起算","Roll-out sin completar, desde la fecha de inicio"],
["Title","Tiêu đề","標題","Título"],
["PIC","PIC","PIC","PIC"],
["Start date","Ngày bắt đầu","開始日期","Fecha de inicio"],
["Completed date","Ngày hoàn thành","完成日期","Fecha de finalización"],
["total","tổng","總數","total"],
["🎓 Training","🎓 Training","🎓 培訓","🎓 Capacitación"],
["🎓 Training sessions 2026 — internal VN (hosted by Mark) vs S1 / TW training VN staff · not affected by the period / member filters","🎓 Các buổi training 2026 — nội bộ VN (Mark chủ trì) và S1 / TW đào tạo nhân sự VN · không bị ảnh hưởng bởi bộ lọc kỳ / thành viên","🎓 2026 年培訓場次 — 越南內部（Mark 主持）與 S1 / 台灣培訓越南人員 · 不受期間 / 成員篩選影響","🎓 Sesiones de capacitación 2026 — interna VN (dirigida por Mark) vs S1 / TW capacitando al personal de VN · sin afectar por los filtros de periodo / miembro"],
["Internal VN vs S1 (TW)","Nội bộ VN so với S1 (TW)","越南內部 vs S1（台灣）","Interna VN vs S1 (TW)"],
["Share of sessions","Tỉ lệ số buổi","場次占比","Proporción de sesiones"],
["Sessions per month","Số buổi theo tháng","每月場次","Sesiones por mes"],
["Internal VN and S1 (TW)","Nội bộ VN và S1 (TW)","越南內部與 S1（台灣）","Interna VN y S1 (TW)"],
["By host","Theo người chủ trì","依主持人","Por anfitrión"],
["Number of sessions per host","Số buổi theo người chủ trì","每位主持人的場次","Número de sesiones por anfitrión"],
["Training sessions","Các buổi training","培訓場次","Sesiones de capacitación"],
["Internal VN = sessions hosted by Mark Ruan. All other sessions are trained by S1 (TW). Newest first.","Nội bộ VN = các buổi do Mark Ruan chủ trì. Mọi buổi còn lại do S1 (TW) đào tạo. Mới nhất trước.","越南內部 = 由 Mark Ruan 主持的場次，其餘皆為 S1（台灣）培訓。最新在前。","Interna VN = sesiones dirigidas por Mark Ruan. Las demás las imparte S1 (TW). Más reciente primero."],
["All types","Mọi loại","所有類型","Todos los tipos"],
["Internal VN","Nội bộ VN","越南內部","Interna VN"],
["S1 (TW)","S1 (TW)","S1（台灣）","S1 (TW)"],
["Include general company-wide sessions","Bao gồm các buổi chung toàn công ty","包含全公司通用場次","Incluir sesiones generales de toda la empresa"],
["🔍 Search topic, host, attendee...","🔍 Tìm chủ đề, người chủ trì, người tham gia...","🔍 搜尋主題、主持人、參加者...","🔍 Buscar tema, anfitrión, asistente..."],
["Total sessions","Tổng số buổi","總場次","Total de sesiones"],
["Internal VN (Mark)","Nội bộ VN (Mark)","越南內部（Mark）","Interna VN (Mark)"],
["S1 (TW) → VN","S1 (TW) → VN","S1（台灣）→ 越南","S1 (TW) → VN"],
["Total training time","Tổng thời gian training","培訓總時數","Tiempo total de capacitación"],
["Attendances (specialist sessions)","Lượt tham gia (buổi chuyên môn)","參加人次（專業場次）","Asistencias (sesiones especializadas)"],
["session(s) without duration","buổi chưa đo được thời lượng","場次無時長","sesión(es) sin duración"],
["All sessions measured","Đã đo thời lượng mọi buổi","所有場次皆有時長","Todas las sesiones medidas"],
["different people","người khác nhau","不同人員","personas distintas"],
["sessions","buổi","場次","sesiones"],
["Topic","Chủ đề","主題","Tema"],
["Host","Người chủ trì","主持人","Anfitrión"],
["Duration","Thời lượng","時長","Duración"],
["Attended / invited","Tham gia / được mời","出席 / 受邀","Asistieron / invitados"],
["Content / note","Nội dung / ghi chú","內容 / 備註","Contenido / nota"],
["Type","Loại","類型","Tipo"],
["Not counted","Không tính","不計入","No contada"],
["Unreplied mails","Mail chưa trả lời","未回覆郵件","Correos sin responder"],
["Day","Ca ngày","日班","Día"],["· OT","· OT","· OT","· OT"],["· Night","· Ca đêm","· 夜班","· Noche"],
["Shift","Ca","班別","Turno"],["On duty","Người trực","值班人員","De guardia"],["Waiting","Đã chờ","已等待","Espera"],
["Day shift","Ca ngày","日班","Turno de día"],["Night shift","Ca đêm","夜班","Turno de noche"],["OT","OT","OT","OT"],
["Oldest:","Cũ nhất:","最舊：","Más antiguo:"],
["Waiting confirm (QA / PMC):","Chờ xác nhận (QA / PMC):","待確認（QA / PMC）：","Esperando confirmación (QA / PMC):"],
["No unreplied mails in this period","Không có mail chưa trả lời trong kỳ này","此期間沒有未回覆郵件","No hay correos sin responder en este periodo"],
["On duty now","Đang trực","目前值班","De guardia ahora"],
["Duty roster","Lịch trực","值班表","Rol de guardia"],
["Source: DUTYMEMBER(2025_2026).xlsx — a week runs Sunday → Saturday","Nguồn: DUTYMEMBER(2025_2026).xlsx — một tuần chạy từ Chủ nhật → Thứ bảy","來源：DUTYMEMBER(2025_2026).xlsx — 每週自週日至週六","Fuente: DUTYMEMBER(2025_2026).xlsx — una semana va de domingo a sábado"],
["Nobody on duty found in the roster","Không tìm thấy người trực trong lịch","值班表中查無值班人員","No hay nadie de guardia en el rol"],
["Show unreplied mails assigned to","Hiển thị mail chưa trả lời được gán cho","顯示指派給下列人員的未回覆郵件","Mostrar correos sin responder asignados a"],
/* ---- pilot tab ---- */
["🏭 Department-wide figures — not affected by the member filter","🏭 Số liệu toàn bộ phận — không bị ảnh hưởng bởi bộ lọc thành viên","🏭 全部門數據 — 不受成員篩選影響","🏭 Cifras de todo el departamento — no les afecta el filtro de miembro"],
["Pilot builds released","Bản pilot đã phát hành","已發佈 Pilot 版本","Versiones piloto liberadas"],
["Running now","Đang chạy","目前執行中","En ejecución ahora"],
["Workstations in pilot","Máy trạm đang chạy pilot","Pilot 中的工作站","Estaciones en piloto"],
["Ending within 7 days","Kết thúc trong 7 ngày","7 天內結束","Terminan en 7 días"],
["Across running builds","Trên các bản đang chạy","涵蓋執行中的版本","En las versiones en ejecución"],
["Nothing expiring soon","Không có bản nào sắp hết hạn","近期無即將到期項目","Nada por vencer pronto"],
["Pilot programs released over time","Số bản pilot phát hành theo thời gian","Pilot 程式發佈趨勢","Programas piloto liberados en el tiempo"],
["By application","Theo ứng dụng","依應用程式","Por aplicación"],
["Workstations in pilot, programs released in the period","Máy trạm đang pilot, chương trình phát hành trong kỳ","Pilot 中的工作站、期間內發佈的程式","Estaciones en piloto, programas liberados en el periodo"],
["Pilot run list","Danh sách Pilot run","Pilot Run 清單","Lista de Pilot Run"],
["One row = one pilot build (application + pilot build name). Release date = latest of registration date and start time.","Mỗi dòng = một bản pilot (ứng dụng + tên bản pilot). Ngày phát hành = ngày muộn hơn giữa ngày đăng ký và thời điểm bắt đầu.","每列＝一個 Pilot 版本（應用程式＋版本名稱）。發佈日＝登記日與開始時間中較晚者。","Una fila = una versión piloto (aplicación + nombre de la versión). Fecha de liberación = la más reciente entre la fecha de registro y la hora de inicio."],
["🔍 Search application, build, description...","🔍 Tìm ứng dụng, bản pilot, mô tả...","🔍 搜尋應用程式、版本、說明…","🔍 Buscar aplicación, versión, descripción..."],
["Released","Phát hành","發佈日","Liberado"],["Application","Ứng dụng","應用程式","Aplicación"],["Pilot build","Bản pilot","Pilot 版本","Versión piloto"],
["Workstations","Máy trạm","工作站","Estaciones"],["Start","Bắt đầu","開始","Inicio"],["End","Kết thúc","結束","Fin"],
["Running","Đang chạy","執行中","En ejecución"],["Ending soon","Sắp hết hạn","即將結束","Por terminar"],["Expired","Đã hết hạn","已到期","Vencido"],
["No schedule","Chưa có lịch","未排程","Sin programación"],["Scheduled","Đã lên lịch","已排程","Programado"],
/* ---- footer ---- */
["□ General ■ Confidential □ Secret □ Top Secret","□ Thông thường ■ Bảo mật □ Tối mật □ Tuyệt mật","□ 一般 ■ 機密 □ 極機密 □ 絕對機密","□ General ■ Confidencial □ Secreto □ Ultra secreto"]
];
const D={vi:{},zh:{},es:{}}, LI={vi:1,zh:2,es:3};
E.forEach(r=>{ for(const k in LI) D[k][r[0]]=r[LI[k]]; });
const MS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], ES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const fmtM=(lg,i,y)=> lg==="vi"?`Tháng ${i+1}/${y}`: lg==="zh"?`${y}年${i+1}月`:`${ES[i]} ${y}`;
const fmtD=(lg,i,d,y)=> lg==="vi"?`${d}/${i+1}/${y}`: lg==="zh"?`${y}/${i+1}/${d}`:`${d} ${ES[i]} ${y}`;
const MRE="(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
function dates(lg,s){
  return s.replace(new RegExp(`\\b${MRE} (\\d{1,2}), (\\d{4})\\b`,"g"),(m,a,d,y)=>fmtD(lg,MS.indexOf(a),+d,y))
          .replace(new RegExp(`\\b${MRE} (\\d{4})\\b`,"g"),(m,a,y)=>fmtM(lg,MS.indexOf(a),y));
}
const UNIT={day:{vi:"ngày",zh:"日",es:"día"},week:{vi:"tuần",zh:"週",es:"semana"}};
let lang="vi";
const T=(lg,s)=>tr1(s,lg);
/* dynamic sentences: [regex, {vi,zh,es} -> function(m) returning translated text] */
const PAT=[
 [/^([▲▼]) new$/,(lg,m)=>m[1]+" "+{vi:"mới",zh:"新增",es:"nuevo"}[lg]],
 [/^vs previous (\d+) days$/,(lg,m)=>({vi:`so với ${m[1]} ngày trước đó`,zh:`與前 ${m[1]} 天相比`,es:`vs. los ${m[1]} días anteriores`})[lg]],
 [/^vs (.+?)( \(same days\))?$/,(lg,m)=>({vi:`so với ${dates(lg,m[1])}${m[2]?" (cùng số ngày)":""}`,zh:`與 ${dates(lg,m[1])} 相比${m[2]?"（同天數）":""}`,es:`vs. ${dates(lg,m[1])}${m[2]?" (mismos días)":""}`})[lg]],
 [/^(Count|Issues created|Builds released) per (day|week)(?: — (.*))?$/,(lg,m)=>{ const u=UNIT[m[2]][lg], w=m[3]?" — "+T(lg,m[3]):"";
    const h={Count:{vi:`Số lượng theo ${u}`,zh:`每${u}數量`,es:`Cantidad por ${u}`},"Issues created":{vi:`Issue được tạo theo ${u}`,zh:`每${u}建立議題數`,es:`Incidencias creadas por ${u}`},"Builds released":{vi:`Bản phát hành theo ${u}`,zh:`每${u}發佈版本數`,es:`Versiones liberadas por ${u}`}}[m[1]][lg]; return h+w; }],
 [/^per active day \((\d+) days\)$/,(lg,m)=>({vi:`mỗi ngày có hoạt động (${m[1]} ngày)`,zh:`每個活躍日（${m[1]} 天）`,es:`por día activo (${m[1]} días)`})[lg]],
 [/^issues · (\d+)% of the team$/,(lg,m)=>({vi:`issue · ${m[1]}% của cả nhóm`,zh:`筆議題 · 佔全組 ${m[1]}%`,es:`incidencias · ${m[1]}% del equipo`})[lg]],
 [/^(\d+) issue\(s\) — (oldest first|newest first); click # to open in Redmine$/,(lg,m)=>{ const o={"oldest first":{vi:"cũ nhất trước",zh:"由舊到新",es:"las más antiguas primero"},"newest first":{vi:"mới nhất trước",zh:"由新到舊",es:"las más recientes primero"}}[m[2]][lg];
    return ({vi:`${m[1]} issue — ${o}; bấm # để mở trong Redmine`,zh:`${m[1]} 筆議題 — ${o}；點擊 # 可在 Redmine 開啟`,es:`${m[1]} incidencia(s) — ${o}; haga clic en # para abrir en Redmine`})[lg]; }],
 [/^(\d+) request\(s\) shown — sorted by urgency, then expected date$/,(lg,m)=>({vi:`${m[1]} yêu cầu — sắp xếp theo mức khẩn, rồi đến ngày dự kiến`,zh:`顯示 ${m[1]} 筆需求 — 依緊急程度、再依預期日排序`,es:`${m[1]} solicitud(es) — ordenadas por urgencia y luego por fecha esperada`})[lg]],
 [/^Show more \((\d+)\)$/,(lg,m)=>({vi:`Xem thêm (${m[1]})`,zh:`顯示更多（${m[1]}）`,es:`Ver más (${m[1]})`})[lg]],
 [/^(.*) · overdue$/,(lg,m)=>m[1]+" · "+T(lg,"overdue")],
 [/^Priority · (.*)$/,(lg,m)=>({vi:"Ưu tiên",zh:"優先級",es:"Prioridad"})[lg]+" · "+T(lg,m[1])],
 [/^pilot build\(s\) end within 7 days: (.*)\.$/,(lg,m)=>({vi:`bản pilot sẽ kết thúc trong 7 ngày: ${m[1]}.`,zh:`個 Pilot 版本將於 7 天內結束：${m[1]}。`,es:`versión(es) piloto terminan en 7 días: ${m[1]}.`})[lg]],
 [/^Of (\d+) builds registered$/,(lg,m)=>({vi:`Trong ${m[1]} bản đã đăng ký`,zh:`共 ${m[1]} 個已登記版本`,es:`De ${m[1]} versiones registradas`})[lg]],
 [/^(\d+) mails sent to SFCS Duty — items still needing a reply are listed first$/,(lg,m)=>({vi:`${m[1]} mail gửi đến hộp thư trực SFCS — mục còn cần trả lời được xếp trước`,zh:`寄到 SFCS 值班信箱的郵件共 ${m[1]} 封 — 仍需回覆者排在最前`,es:`${m[1]} correos enviados al buzón de guardia SFCS — los que aún requieren respuesta van primero`})[lg]],
 [/^(\d+) of (\d+) replied$/,(lg,m)=>({vi:`${m[1]} / ${m[2]} đã trả lời`,zh:`${m[2]} 封中已回覆 ${m[1]} 封`,es:`${m[1]} de ${m[2]} respondidos`})[lg]],
 [/^(\d+) replies · (\d+) forwards\/new · (\d+)% of sent$/,(lg,m)=>({vi:`${m[1]} trả lời · ${m[2]} chuyển tiếp/mới · ${m[3]}% số đã gửi`,zh:`${m[1]} 回覆 · ${m[2]} 轉寄/新郵件 · 佔寄出 ${m[3]}%`,es:`${m[1]} respuestas · ${m[2]} reenvíos/nuevos · ${m[3]}% de lo enviado`})[lg]],
 [/^Auto reports sent by scripts:$/,(lg)=>({vi:"Báo cáo tự động do script gửi:",zh:"腳本寄出的自動報表：",es:"Reportes automáticos enviados por scripts:"})[lg]],
 [/^(\d+) unreplied mail\(s\) in the period · report data covers (\S+) → (\S+)$/,(lg,m)=>({vi:`${m[1]} mail chưa trả lời trong kỳ · dữ liệu báo cáo từ ${m[2]} → ${m[3]}`,zh:`期間內未回覆郵件 ${m[1]} 封 · 報表資料涵蓋 ${m[2]} → ${m[3]}`,es:`${m[1]} correo(s) sin responder en el periodo · los datos cubren ${m[2]} → ${m[3]}`})[lg]],
 [/^Week (\d+) · (.*)$/,(lg,m)=>({vi:`Tuần ${m[1]} · ${m[2]}`,zh:`第 ${m[1]} 週 · ${m[2]}`,es:`Semana ${m[1]} · ${m[2]}`})[lg]],
 [/^OT (Mon|Tue|Wed|Thu|Fri|Sat)$/,(lg,m)=>"OT "+T(lg,m[1])],
 [/^(Day shift|OT|Night shift) · (.*)$/,(lg,m)=>T(lg,m[1])+" · "+m[2]],
 [/^Updated: (.*) · Source: (.*) \+ Outlook mailbox · ITCR = requests created in the period \+ open backlog · Pilot Run is department-wide$/,(lg,m)=>({
   vi:`Cập nhật: ${m[1]} · Nguồn: ${m[2]} + hộp thư Outlook · ITCR = các yêu cầu tạo trong kỳ + tồn đọng chưa đóng · Pilot Run là số liệu toàn bộ phận`,
   zh:`更新：${m[1]} · 來源：${m[2]} + Outlook 信箱 · ITCR＝期間內建立的需求 + 未結積壓 · Pilot Run 為全部門數據`,
   es:`Actualizado: ${m[1]} · Fuente: ${m[2]} + buzón de Outlook · ITCR = solicitudes creadas en el periodo + pendientes abiertas · Pilot Run es de todo el departamento`})[lg]],
 [/^EDI Loader · (.*)$/,(lg,m)=>"EDI Loader · "+m[1]]
];
function tr1(s,lg){
  if(lg==="en"||!s) return s;
  const mm=s.match(/^(\s*)([\s\S]*?)(\s*)$/); const core=mm[2]; if(!core) return s;
  if(!/[A-Za-z]/.test(core)) return s;
  const key=core.replace(/\s+/g," ");
  let out=D[lg][key];
  if(out===undefined){
    for(const [re,fn] of PAT){ const m=key.match(re); if(m){ out=fn(lg,m); break; } }
  }
  let q;
  if(out===undefined && (q=key.match(/^(.*?)( [▲▼])$/))){ const t=tr1(q[1],lg); if(t!==q[1]) out=t+q[2]; }          /* sortable header arrows */
  if(out===undefined && (q=key.match(/^(.+?):$/))){ const t=tr1(q[1],lg); if(t!==q[1]) out=t+(lg==="zh"?"：":":"); }     /* legend labels "Done:" */
  if(out===undefined && /( \| | · )/.test(key)){        /* header / subtitle:  a | b | c   or  a · b */
    const sp=key.split(/( \| | · )/); let ch=false;
    const parts=sp.map((p,i)=>{ if(i%2) return p; const t=tr1(p,lg); if(t!==p) ch=true; return t; });
    if(ch) out=parts.join("");
  }
  if(out===undefined){ const d=dates(lg,key); if(d!==key) out=d; }
  return out===undefined ? s : mm[1]+out+mm[3];
}
const TIPW=["Day shift","Night shift","Closed / Resolved","In Progress","Closed","Done","Open","Overdue","Resolved","Critical","High","Medium","Low","issue(s)","build(s)","completed"];
const TIPD={"issue(s)":{vi:"issue",zh:"筆議題",es:"incidencias"},"build(s)":{vi:"bản",zh:"個版本",es:"versiones"}};
function trTip(s,lg){
  if(lg==="en"||!s) return s;
  const whole=tr1(s,lg); if(whole!==s) return whole;
  let r=dates(lg,s);
  if(s.length>70||!/(: |· )\d/.test(s)) return r;            /* only short "label: number" tooltips; never touch long subjects */
  TIPW.forEach(w=>{ const t=(TIPD[w]&&TIPD[w][lg])||D[lg][w]; if(t) r=r.split(w).join(t); });
  return r;
}
/* ---- DOM translator ---- */
const ATTR=["title","placeholder","data-tip"];
let busy=false,timer=0,obs=null;
const SKIP=new Set(["SCRIPT","STYLE","TEXTAREA"]);
function node(n){
  const orig=(n.__o!==undefined && n.nodeValue===n.__t)?n.__o:n.nodeValue;
  const t=tr1(orig,lang);
  n.__o=orig; n.__t=t; if(n.nodeValue!==t) n.nodeValue=t;
}
function walk(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:x=>x.parentNode&&!SKIP.has(x.parentNode.nodeName)&&!(x.parentNode.closest&&x.parentNode.closest("[data-noi18n]"))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  let n; while((n=w.nextNode())) node(n);
  root.querySelectorAll("[title],[placeholder],[data-tip]").forEach(el=>{
    if(el.closest("[data-noi18n]")) return;
    ATTR.forEach(a=>{ if(!el.hasAttribute(a)) return; const k="__a_"+a, cur=el.getAttribute(a);
      const o=(el[k]!==undefined && cur===el[k].t)?el[k].o:cur; const t=a==="data-tip"?trTip(o,lang):tr1(o,lang);
      el[k]={o,t}; if(cur!==t) el.setAttribute(a,t); });
  });
}
function run(){ timer=0; busy=true; if(obs) obs.disconnect(); try{ walk(document.body); document.title=tr1("Team Dashboard",lang); }finally{ if(obs) obs.observe(document.body,{childList:true,subtree:true,characterData:true}); busy=false; } }
function schedule(){ if(!timer) timer=setTimeout(run,0); }
function setLang(l){
  lang=LANGS.some(x=>x[0]===l)?l:"vi"; localStorage.setItem("dash-lang",lang);
  document.documentElement.lang={vi:"vi",en:"en",zh:"zh-Hant",es:"es-MX"}[lang];
  const sel=document.getElementById("selLang"); if(sel&&sel.value!==lang) sel.value=lang;
  if(typeof window.render==="function") window.render(); else run();
  run();
}
window.tr=s=>tr1(s,lang); window.setLang=setLang; window.getLang=()=>lang;
function boot(){
  const sel=document.getElementById("selLang");
  if(sel){ sel.innerHTML=LANGS.map(([c,n])=>`<option value="${c}">${n}</option>`).join(""); sel.onchange=()=>setLang(sel.value); }
  obs=new MutationObserver(()=>{ if(!busy) schedule(); });
  lang=localStorage.getItem("dash-lang")||"vi"; if(!LANGS.some(x=>x[0]===lang)) lang="vi";
  if(sel) sel.value=lang;
  document.documentElement.lang={vi:"vi",en:"en",zh:"zh-Hant",es:"es-MX"}[lang];
  if(lang!=="vi" && typeof window.render==="function") window.render();   /* re-render with the saved language (lesson texts are chosen in JS) */
  run();
}
window.__i18nBoot=boot;      /* called by index.html right after the first render */
})();
