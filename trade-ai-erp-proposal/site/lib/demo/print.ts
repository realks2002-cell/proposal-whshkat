// 견적서 PDF — 새 창에 인쇄용 HTML을 렌더 → 브라우저 인쇄 대화상자(=PDF로 저장). 한글 폰트 깨짐 없음.
import { type Quote, fmtMoney, lineTotal, quoteTotal } from "./data";

const STATUS_KO: Record<string, string> = { draft: "초안", sent: "발송", accepted: "수주확정", rejected: "거절" };

export function printQuote(q: Quote, customer: string, project: string) {
  const rows = q.items
    .map(
      (it, i) => `<tr>
        <td class="c">${i + 1}</td><td>${esc(it.name)}</td><td class="c">${esc(it.hsCode)}</td>
        <td class="r">${it.qty.toLocaleString()} ${esc(it.unit)}</td>
        <td class="r">${fmtMoney(it.unitPrice, q.currency)}</td>
        <td class="r">${fmtMoney(lineTotal(it), q.currency)}</td></tr>`,
    )
    .join("");

  const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${q.no}_Quotation</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Pretendard Variable',Pretendard,sans-serif;color:#1A1D23;padding:40px;font-size:13px}
    .head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #16B877;padding-bottom:16px;margin-bottom:24px}
    h1{font-size:28px;font-weight:800;letter-spacing:-.02em;color:#181D24}
    .sub{font-size:11px;color:#6B7280;margin-top:4px}
    .company{text-align:right;font-size:12px;line-height:1.6}
    .company b{font-size:14px;color:#16B877}
    .meta{display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;margin-bottom:20px}
    .meta div{display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:6px 0;font-size:12px}
    .meta span:first-child{color:#6B7280}
    table{width:100%;border-collapse:collapse;margin-top:8px}
    th{background:#181D24;color:#fff;font-weight:600;font-size:11px;padding:8px;text-align:left}
    td{padding:8px;border-bottom:1px solid #eee;font-size:12px}
    .c{text-align:center}.r{text-align:right}
    tfoot td{font-weight:800;font-size:14px;border-top:2px solid #181D24;background:#F4F6F8}
    .badge{display:inline-block;background:#16B877;color:#fff;border-radius:4px;padding:2px 10px;font-size:11px;font-weight:700}
    .note{margin-top:28px;font-size:11px;color:#9CA3AF;line-height:1.7;border-top:1px solid #eee;padding-top:12px}
    @media print{body{padding:0}@page{margin:18mm}}
  </style></head><body>
    <div class="head">
      <div><h1>QUOTATION</h1><div class="sub">견적서 · ${q.no}</div></div>
      <div class="company"><b>BUSAN TRADE CO., LTD.</b><br>부산광역시 중구 중앙대로<br>Tel +82-51-000-0000<br>trade@busantrade.co.kr</div>
    </div>
    <div class="meta">
      <div><span>고객사</span><b>${esc(customer)}</b></div>
      <div><span>견적번호</span><b>${q.no}</b></div>
      <div><span>선번(Project)</span><b>${esc(project)}</b></div>
      <div><span>작성일</span><b>${q.date}</b></div>
      <div><span>인코텀즈</span><b>${esc(q.incoterms)} / ${q.currency}</b></div>
      <div><span>유효기일</span><b>${q.validUntil}</b></div>
      <div><span>상태</span><span class="badge">${STATUS_KO[q.status] ?? q.status}</span></div>
    </div>
    <table>
      <thead><tr><th style="width:36px">No</th><th>품목</th><th style="width:80px">HS Code</th><th class="r" style="width:90px">수량</th><th class="r" style="width:90px">단가</th><th class="r" style="width:110px">금액</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td colspan="5" class="r">합계 (${q.currency})</td><td class="r">${fmtMoney(quoteTotal(q), q.currency)}</td></tr></tfoot>
    </table>
    <div class="note">· 본 견적은 유효기일 내 유효하며, 환율·원자재 시황에 따라 변동될 수 있습니다.<br>· 결제 조건 및 선적 일정은 계약 시 별도 협의합니다.<br>· 데모용 시연 문서입니다.</div>
    <script>window.onload=function(){setTimeout(function(){window.print()},300)}</script>
  </body></html>`;

  const w = window.open("", "_blank", "width=900,height=1000");
  if (!w) { alert("팝업이 차단되었습니다. 팝업 허용 후 다시 시도하세요."); return; }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

function esc(s: string): string {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}
