import * as XLSX from "xlsx";
import { Order, OrderStatus, Affiliate, ORDER_FLOW } from "./data";

const ERP_HEADERS = ["요청번호", "요청일자", "계열사", "사업자등록번호", "품목수", "총 요청금액", "처리상태"];

function affiliateOf(affiliates: Affiliate[], id: string) {
  return affiliates.find((c) => c.id === id);
}

// 구매요청 데이터 → 본사 ERP 업로드용 엑셀 자동 생성·다운로드
export function exportOrdersToErp(orders: Order[], affiliates: Affiliate[], period: string) {
  const rows: (string | number)[][] = [ERP_HEADERS];
  for (const o of orders) {
    const c = affiliateOf(affiliates, o.affiliateId);
    rows.push([o.id, o.createdAt, c?.name ?? o.affiliateId, c?.bizNo ?? "", o.items.length, o.total, o.status]);
  }
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 16 }, { wch: 12 }, { wch: 18 }, { wch: 16 }, { wch: 8 }, { wch: 14 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "구매요청내역");
  XLSX.writeFile(wb, `ERP업로드_구매요청_${period}.xlsx`);
}

// 데모용: 본사가 ERP에서 발주·출고 처리한 "결과 파일"을 자동 생성 (각 요청 상태를 한 단계 진행)
export function exportErpResultSample(orders: Order[], affiliates: Affiliate[], period: string) {
  const rows: (string | number)[][] = [ERP_HEADERS];
  for (const o of orders) {
    const c = affiliateOf(affiliates, o.affiliateId);
    const idx = ORDER_FLOW.indexOf(o.status);
    const next = ORDER_FLOW[Math.min(idx + 1, ORDER_FLOW.length - 1)];
    rows.push([o.id, o.createdAt, c?.name ?? o.affiliateId, c?.bizNo ?? "", o.items.length, o.total, next]);
  }
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 16 }, { wch: 12 }, { wch: 18 }, { wch: 16 }, { wch: 8 }, { wch: 14 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "처리결과");
  XLSX.writeFile(wb, `ERP처리결과_${period}.xlsx`);
}

export type ErpParseResult = {
  updates: { orderId: string; status: OrderStatus }[];
  matched: number;
  unmatched: string[];
};

// 업로드된 ERP 결과 엑셀 파싱 → 요청번호 식별 + 처리상태 추출
export async function parseErpResult(file: File, knownIds: Set<string>): Promise<ErpParseResult> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });

  const updates: { orderId: string; status: OrderStatus }[] = [];
  const unmatched: string[] = [];

  for (const r of rows) {
    const id = String(r["요청번호"] ?? r["발주번호"] ?? "").trim();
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

// 계열사별 적용단가 일괄 업로드 템플릿 다운로드
export function exportPricingTemplate(
  products: { id: string; code: string; name: string; basePrice: number }[],
  current: Record<string, number>,
  affiliateName: string
) {
  const rows: (string | number)[][] = [["품번", "상품코드", "품명", "기본가", "적용단가"]];
  for (const p of products) rows.push([p.code, p.id, p.name, p.basePrice, current[p.id] ?? p.basePrice]);
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws["!cols"] = [{ wch: 14 }, { wch: 10 }, { wch: 22 }, { wch: 12 }, { wch: 12 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "단가표");
  XLSX.writeFile(wb, `단가표_${affiliateName}.xlsx`);
}

export type PricingParseResult = {
  entries: { productId: string; price: number }[];
  matched: number;
  errors: number;
};

// 업로드된 단가 엑셀 파싱 → 상품코드 매칭 + 적용단가 추출
export async function parsePricingUpload(file: File, validIds: Set<string>): Promise<PricingParseResult> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });

  const entries: { productId: string; price: number }[] = [];
  let errors = 0;
  for (const r of rows) {
    const pid = String(r["상품코드"] ?? "").trim();
    const priceRaw = r["적용단가"] ?? r["공급단가"];
    const price = Number(String(priceRaw).replace(/[^0-9.-]/g, ""));
    if (!pid || !validIds.has(pid) || !Number.isFinite(price) || price <= 0) {
      errors++;
      continue;
    }
    entries.push({ productId: pid, price: Math.round(price) });
  }
  return { entries, matched: entries.length, errors };
}
