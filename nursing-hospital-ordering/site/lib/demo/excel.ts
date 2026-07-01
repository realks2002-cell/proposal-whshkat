import * as XLSX from "xlsx";
import { Order, OrderStatus, Hospital, ORDER_FLOW } from "./data";

const ERP_HEADERS = ["주문번호", "발주일자", "요양병원", "사업자등록번호", "품목수", "총 발주금액", "처리상태"];

function hospitalName(hospitals: Hospital[], id: string) {
  return hospitals.find((h) => h.id === id);
}

// 발주 데이터 → 본사 ERP 양식 엑셀 다운로드
export function exportOrdersToErp(orders: Order[], hospitals: Hospital[], period: string) {
  const rows: (string | number)[][] = [ERP_HEADERS];
  for (const o of orders) {
    const h = hospitalName(hospitals, o.hospitalId);
    rows.push([o.id, o.createdAt, h?.name ?? o.hospitalId, h?.bizNo ?? "", o.items.length, o.total, o.status]);
  }
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 16 }, { wch: 12 }, { wch: 16 }, { wch: 16 }, { wch: 8 }, { wch: 14 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "발주내역");
  XLSX.writeFile(wb, `ERP_발주내역_${period}.xlsx`);
}

// 데모용: 본사가 출고·배송 처리한 "결과 파일"을 자동 생성 (각 주문 상태를 한 단계 진행)
export function exportErpResultSample(orders: Order[], hospitals: Hospital[], period: string) {
  const rows: (string | number)[][] = [ERP_HEADERS];
  for (const o of orders) {
    const h = hospitalName(hospitals, o.hospitalId);
    const idx = ORDER_FLOW.indexOf(o.status);
    const next = ORDER_FLOW[Math.min(idx + 1, ORDER_FLOW.length - 1)];
    rows.push([o.id, o.createdAt, h?.name ?? o.hospitalId, h?.bizNo ?? "", o.items.length, o.total, next]);
  }
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 16 }, { wch: 12 }, { wch: 16 }, { wch: 16 }, { wch: 8 }, { wch: 14 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "처리결과");
  XLSX.writeFile(wb, `ERP_처리결과_${period}.xlsx`);
}

export type ErpParseResult = {
  updates: { orderId: string; status: OrderStatus }[];
  matched: number;
  unmatched: string[];
};

// 업로드된 ERP 결과 엑셀 파싱 → 주문번호 식별 + 처리상태 추출
export async function parseErpResult(file: File, knownIds: Set<string>): Promise<ErpParseResult> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });

  const updates: { orderId: string; status: OrderStatus }[] = [];
  const unmatched: string[] = [];

  for (const r of rows) {
    const id = String(r["주문번호"] ?? "").trim();
    const statusRaw = String(r["처리상태"] ?? r["상태"] ?? "").trim();
    if (!id) continue;
    if (!knownIds.has(id)) {
      unmatched.push(id);
      continue;
    }
    if ((ORDER_FLOW as string[]).includes(statusRaw)) {
      updates.push({ orderId: id, status: statusRaw as OrderStatus });
    }
  }
  return { updates, matched: updates.length, unmatched };
}

// 병원별 맞춤단가 일괄 업로드 템플릿 다운로드
export function exportPricingTemplate(
  products: { id: string; name: string; basePrice: number }[],
  current: Record<string, number>,
  hospitalName: string
) {
  const rows: (string | number)[][] = [["상품코드", "상품명", "기본가", "공급단가"]];
  for (const p of products) rows.push([p.id, p.name, p.basePrice, current[p.id] ?? p.basePrice]);
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 10 }, { wch: 20 }, { wch: 12 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "단가표");
  XLSX.writeFile(wb, `단가표_${hospitalName}.xlsx`);
}

export type PricingParseResult = {
  entries: { productId: string; price: number }[];
  matched: number;
  errors: number;
};

// 업로드된 단가 엑셀 파싱 → 상품코드 매칭 + 공급단가 추출
export async function parsePricingUpload(file: File, validIds: Set<string>): Promise<PricingParseResult> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });

  const entries: { productId: string; price: number }[] = [];
  let errors = 0;
  for (const r of rows) {
    const pid = String(r["상품코드"] ?? "").trim();
    const priceRaw = r["공급단가"];
    const price = Number(String(priceRaw).replace(/[^0-9.-]/g, ""));
    if (!pid || !validIds.has(pid) || !Number.isFinite(price) || price <= 0) {
      errors++;
      continue;
    }
    entries.push({ productId: pid, price: Math.round(price) });
  }
  return { entries, matched: entries.length, errors };
}
