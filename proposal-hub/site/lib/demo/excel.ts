import * as XLSX from "xlsx";
import type { Submission } from "./types";
import { withVat } from "./types";

function fmtDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function exportSubmissions(subs: Submission[], fileName: string): void {
  const storeRows = subs.map((s) => ({
    직영여부: s.store.ownership,
    매장명: s.store.storeName,
    보증보험: s.store.insurance,
    평균매출액: s.store.avgSales,
    주소: s.store.address,
    이메일주소: s.store.email,
    잠금장치: s.store.lock,
    사업자번호: s.store.bizNo,
    대표자명: s.store.ceo,
    점포연락처: s.store.storePhone,
    담당자연락처: s.store.managerPhone,
    결제일자: s.store.paymentDate,
    상품수: s.products.length,
    비고: s.store.note,
    제출일: fmtDate(s.submittedAt),
  }));

  const generalRows: Record<string, string>[] = [];
  const exclusiveRows: Record<string, string>[] = [];
  const oemRows: Record<string, string>[] = [];

  for (const s of subs) {
    for (const p of s.products) {
      if (p.kind === "범용") {
        generalRows.push({
          매장명: s.store.storeName,
          매입처: p.supplier,
          해당브랜드: p.brand,
          상품명: p.name,
          "규격/단위": p.spec,
          발주단위: p.orderUnit,
          리드타임: p.leadTime,
          월사용량: p.monthlyUsage,
          구매가: p.price,
          과세구분: p.tax,
        });
      } else {
        exclusiveRows.push({
          매장명: s.store.storeName,
          상품명: p.name,
          규격: p.spec,
          BOX당입수량: p.boxQty,
          매장발주단위: p.storeOrderUnit,
          보관방법: p.storage,
          "과/면세": p.tax,
          "본사매입가(VAT별도)": p.hqPriceExVat,
          "본사매입가(VAT포함)": withVat(p.hqPriceExVat, p.tax),
          "매장판매가 공급가(VAT별도)": p.sellPriceExVat,
          "매장판매가 공급가(VAT포함)": withVat(p.sellPriceExVat, p.tax),
        });
      }
    }
    for (const om of s.oems) {
      oemRows.push({
        매장명: s.store.storeName,
        제품명: om.name,
        현재사용량: om.currentUsage,
        레시피: om.recipe,
        매입요청가: om.requestPrice,
        추가요청사항: om.extraRequest,
      });
    }
  }

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(storeRows), "매장리스트");
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(generalRows.length ? generalRows : [{ 안내: "범용 상품 없음" }]),
    "범용상품",
  );
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(exclusiveRows.length ? exclusiveRows : [{ 안내: "전용 상품 없음" }]),
    "전용상품",
  );
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(oemRows.length ? oemRows : [{ 안내: "OEM 없음" }]),
    "OEM",
  );

  XLSX.writeFile(wb, fileName);
}
