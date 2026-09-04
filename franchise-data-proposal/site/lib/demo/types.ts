export type Ownership = "직영" | "가맹";
export type ProductKind = "범용" | "전용";
export type TaxType = "과세" | "면세";
export type StorageType = "냉동" | "냉장" | "실온";

export interface StoreInfo {
  ownership: Ownership;
  storeName: string;
  insurance: string;
  avgSales: string;
  address: string;
  email: string;
  lock: string;
  bizNo: string;
  ceo: string;
  storePhone: string;
  managerPhone: string;
  paymentDate: string;
  note: string;
}

export interface ProductRow {
  id: string;
  kind: ProductKind;
  // 공통
  name: string;
  spec: string;
  tax: TaxType;
  // 범용 전용
  supplier: string; // 매입처
  brand: string; // 해당브랜드
  orderUnit: string; // 발주단위
  leadTime: string; // 리드타임
  monthlyUsage: string; // 월사용량
  price: string; // 구매가
  // 전용 전용
  boxQty: string; // BOX당 입수량
  storeOrderUnit: string; // 매장발주단위
  storage: StorageType; // 보관방법
  hqPriceExVat: string; // 본사매입가(VAT별도)
  sellPriceExVat: string; // 매장판매가 공급가(VAT별도)
}

export interface OemRow {
  id: string;
  name: string; // 제품명
  currentUsage: string; // 현재사용량
  recipe: string; // 레시피
  requestPrice: string; // 매입요청가
  extraRequest: string; // 추가요청사항
}

export interface Submission {
  id: string;
  store: StoreInfo;
  products: ProductRow[];
  oems: OemRow[];
  attachedFileName: string;
  submittedAt: string; // ISO
}

export function withVat(exVat: string, tax: TaxType): string {
  const n = Number(String(exVat).replace(/[^0-9.]/g, ""));
  if (!exVat || Number.isNaN(n)) return "";
  const inc = tax === "면세" ? n : Math.round(n * 1.1);
  return String(inc);
}
