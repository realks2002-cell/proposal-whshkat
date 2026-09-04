import type { Submission, StoreInfo, ProductRow, OemRow } from "./types";
import { SEED } from "./seed";

const KEY = "franchise-demo:submissions:v1";

export function loadSubmissions(): Submission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) {
      window.localStorage.setItem(KEY, JSON.stringify(SEED));
      return SEED;
    }
    return JSON.parse(raw) as Submission[];
  } catch {
    return SEED;
  }
}

export function saveSubmissions(list: Submission[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(list));
}

export function addSubmission(sub: Submission): void {
  const list = loadSubmissions();
  saveSubmissions([sub, ...list]);
}

export function resetSubmissions(): Submission[] {
  if (typeof window === "undefined") return SEED;
  window.localStorage.setItem(KEY, JSON.stringify(SEED));
  return SEED;
}

export function clearSubmissions(): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify([]));
}

export function emptyStore(): StoreInfo {
  return {
    ownership: "가맹",
    storeName: "",
    insurance: "",
    avgSales: "",
    address: "",
    email: "",
    lock: "",
    bizNo: "",
    ceo: "",
    storePhone: "",
    managerPhone: "",
    paymentDate: "",
    note: "",
  };
}

let rowSeq = 0;
export function rowId(prefix: string): string {
  rowSeq += 1;
  return `${prefix}-${Date.now()}-${rowSeq}`;
}

export function emptyProduct(kind: ProductRow["kind"] = "범용"): ProductRow {
  return {
    id: rowId("p"),
    kind,
    name: "",
    spec: "",
    tax: "과세",
    supplier: "",
    brand: "",
    orderUnit: "",
    leadTime: "",
    monthlyUsage: "",
    price: "",
    boxQty: "",
    storeOrderUnit: "",
    storage: "냉동",
    hqPriceExVat: "",
    sellPriceExVat: "",
  };
}

export function emptyOem(): OemRow {
  return {
    id: rowId("oem"),
    name: "",
    currentUsage: "",
    recipe: "",
    requestPrice: "",
    extraRequest: "",
  };
}
