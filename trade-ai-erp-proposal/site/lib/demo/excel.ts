// 엑셀/문서 실제 생성 — xlsx로 진짜 다운로드 (견적서·Commercial Invoice·Packing List)
import * as XLSX from "xlsx";
import {
  type Quote, type Shipment, type DemoState, type PurchaseOrder,
  type Project, type Customer, type Manufacturer, type Currency,
  quoteTotal, lineTotal, currencySymbol,
} from "./data";

function download(wb: XLSX.WorkBook, filename: string) {
  XLSX.writeFile(wb, filename);
}

export function exportQuoteXlsx(q: Quote, customerName: string, projectName: string) {
  const header = [
    ["QUOTATION / 견적서"],
    [],
    ["견적번호", q.no, "", "작성일", q.date],
    ["고객사", customerName, "", "유효기일", q.validUntil],
    ["선번(Project)", projectName, "", "인코텀즈", q.incoterms],
    ["통화", q.currency, "", "상태", q.status],
    [],
    ["No", "품목", "HS Code", "수량", "단위", "단가", "금액"],
  ];
  const rows = q.items.map((it, i) => [
    i + 1, it.name, it.hsCode, it.qty, it.unit, it.unitPrice, lineTotal(it),
  ]);
  const total = [["", "", "", "", "", "합계", quoteTotal(q)]];
  const ws = XLSX.utils.aoa_to_sheet([...header, ...rows, [], ...total]);
  ws["!cols"] = [{ wch: 6 }, { wch: 26 }, { wch: 12 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 14 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Quotation");
  download(wb, `${q.no}_Quotation.xlsx`);
}

// Commercial Invoice + Packing List 동시 생성 (선적 데이터 + 연결 PO/견적 품목 연동)
export function exportCIPL(state: DemoState, sh: Shipment) {
  const proj = state.projects.find((p) => p.id === sh.projectId);
  const cust = state.customers.find((c) => c.id === proj?.customerId);
  const order = state.orders.find((o) => o.id === sh.poId);
  const quote = state.quotes.find((q) => q.projectId === sh.projectId && q.status === "accepted");
  const items = quote?.items ?? order?.items ?? [];
  const cur = quote?.currency ?? order?.currency ?? "USD";
  const sym = currencySymbol[cur];

  // Commercial Invoice
  const ciHead = [
    ["COMMERCIAL INVOICE"],
    [],
    ["Invoice No", `CI-${sh.no}`, "", "Date", sh.etd],
    ["Shipper", "BUSAN TRADE CO., LTD.", "", "B/L No", sh.blNo],
    ["Consignee", cust?.name ?? "", "", "Vessel", sh.vessel],
    ["Port of Loading", sh.portLoad, "", "Port of Discharge", sh.portDest],
    ["Incoterms", proj?.incoterms ?? "", "", "Currency", cur],
    [],
    ["No", "Description", "HS Code", "Qty", "Unit", `Unit Price (${sym})`, `Amount (${sym})`],
  ];
  const ciRows = items.map((it, i) => [i + 1, it.name, it.hsCode, it.qty, it.unit, it.unitPrice, lineTotal(it)]);
  const ciTotal = items.reduce((s, it) => s + lineTotal(it), 0);
  const ci = XLSX.utils.aoa_to_sheet([...ciHead, ...ciRows, [], ["", "", "", "", "", "TOTAL", ciTotal]]);
  ci["!cols"] = [{ wch: 6 }, { wch: 26 }, { wch: 12 }, { wch: 8 }, { wch: 6 }, { wch: 14 }, { wch: 14 }];

  // Packing List (수량/박스/중량 — 데모용 환산)
  const plHead = [
    ["PACKING LIST"],
    [],
    ["Invoice No", `CI-${sh.no}`, "", "B/L No", sh.blNo],
    ["Consignee", cust?.name ?? "", "", "Vessel", sh.vessel],
    [],
    ["No", "Description", "Qty", "Unit", "CTNS", "N.W (kg)", "G.W (kg)"],
  ];
  const plRows = items.map((it, i) => {
    const ctns = Math.max(1, Math.ceil(it.qty / 50));
    const nw = Math.round(it.qty * 1.2);
    const gw = Math.round(nw * 1.08);
    return [i + 1, it.name, it.qty, it.unit, ctns, nw, gw];
  });
  const totCtns = plRows.reduce((s, r) => s + (r[4] as number), 0);
  const totNw = plRows.reduce((s, r) => s + (r[5] as number), 0);
  const totGw = plRows.reduce((s, r) => s + (r[6] as number), 0);
  const pl = XLSX.utils.aoa_to_sheet([...plHead, ...plRows, [], ["", "", "", "TOTAL", totCtns, totNw, totGw]]);
  pl["!cols"] = [{ wch: 6 }, { wch: 26 }, { wch: 8 }, { wch: 6 }, { wch: 8 }, { wch: 10 }, { wch: 10 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ci, "Commercial Invoice");
  XLSX.utils.book_append_sheet(wb, pl, "Packing List");
  download(wb, `${sh.no}_CI_PL.xlsx`);
}

// ── 데이터 이관(마이그레이션) 시연: 선번 일괄 등록 ──

// 일괄 업로드용 빈 양식 다운로드
export function exportProjectTemplate() {
  const ws = XLSX.utils.aoa_to_sheet([
    ["선번코드", "프로젝트명", "고객사", "제조사", "인코텀즈", "통화"],
    ["PJ-2607-010", "(예시) 신규 밸브 수출", "Sakura Trading Co., Ltd.", "한일밸브", "FOB Busan", "JPY"],
  ]);
  ws["!cols"] = [{ wch: 14 }, { wch: 24 }, { wch: 24 }, { wch: 16 }, { wch: 16 }, { wch: 8 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "선번_업로드_양식");
  download(wb, "선번_일괄등록_양식.xlsx");
}

// 업로드한 엑셀을 파싱해 Project[]로 변환 (고객사/제조사는 이름으로 매칭)
export async function importProjectsFile(
  file: File, customers: Customer[], manufacturers: Manufacturer[],
): Promise<Project[]> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, string>>(ws);
  const result: Project[] = [];
  rows.forEach((r, i) => {
    const code = String(r["선번코드"] ?? "").trim();
    const name = String(r["프로젝트명"] ?? "").trim();
    if (!code || !name) return;
    const cust = customers.find((c) => c.name === String(r["고객사"] ?? "").trim());
    const manu = manufacturers.find((m) => m.name === String(r["제조사"] ?? "").trim());
    const cur = String(r["통화"] ?? "USD").trim().toUpperCase() as Currency;
    result.push({
      id: `pimp_${Date.now()}_${i}`, code, name,
      customerId: cust?.id ?? customers[0]?.id ?? "",
      manufacturerId: manu?.id ?? manufacturers[0]?.id ?? "",
      incoterms: String(r["인코텀즈"] ?? "FOB Busan").trim(),
      currency: (["USD", "JPY", "CNY", "KRW"].includes(cur) ? cur : "USD") as Currency,
      status: "active",
    });
  });
  return result;
}

// 기존 엑셀 데이터 마이그레이션 시연: 발주 일괄 템플릿 다운로드
export function exportOrderTemplate(orders: PurchaseOrder[], state: DemoState) {
  const rows = orders.map((o) => {
    const proj = state.projects.find((p) => p.id === o.projectId);
    return {
      발주번호: o.no, 선번: proj?.code, 프로젝트: proj?.name,
      제조사: state.manufacturers.find((m) => m.id === o.manufacturerId)?.name,
      발주일: o.date, 납기일: o.dueDate, 통화: o.currency, 상태: o.status,
      금액: o.items.reduce((s, it) => s + lineTotal(it), 0),
    };
  });
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "발주목록");
  download(wb, "발주_일괄_export.xlsx");
}
