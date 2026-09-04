export type Grade = "A" | "B" | "C";
export type OrderStatus = "접수" | "출고대기" | "출고완료";
export type Channel = "전화" | "문자" | "카카오톡" | "이메일" | "방문";
export type DocType = "견적서" | "거래명세서";

export interface Customer {
  id: string;
  code: string;
  name: string;
  bizNo: string;
  ceo: string;
  manager: string;
  phone: string;
  email: string;
  address: string;
  grade: Grade;
  machines: string;
  receivable: number;
  since: string;
  memo: string;
}

export interface Item {
  id: string;
  code: string;
  name: string;
  spec: string;
  unit: string;
  category: string;
  listPrice: number;
  cost: number;
  stock: number;
  safetyStock: number;
  location: string;
  maker: string;
}

export interface OrderLine {
  itemId: string;
  qty: number;
  unitPrice: number;
}

export interface Shipping {
  courier: string;
  invoiceNo: string;
  shippedAt: string;
  receiver: string;
}

export interface Order {
  id: string;
  orderNo: string;
  customerId: string;
  orderDate: string;
  channel: Channel;
  status: OrderStatus;
  lines: OrderLine[];
  discount: number;
  memo: string;
  taker: string;
  shipping?: Shipping;
}

export interface StockLog {
  id: string;
  itemId: string;
  type: "입고" | "출고" | "조정";
  qty: number;
  before: number;
  after: number;
  ref: string;
  date: string;
  memo: string;
  user: string;
}

export interface DocLine {
  name: string;
  spec: string;
  unit: string;
  qty: number;
  unitPrice: number;
}

export interface SalesDoc {
  id: string;
  docNo: string;
  type: DocType;
  customerId: string;
  orderId?: string;
  date: string;
  validUntil?: string;
  lines: DocLine[];
  discount: number;
  memo: string;
}

export interface DB {
  customers: Customer[];
  items: Item[];
  prices: { customerId: string; itemId: string; price: number }[];
  orders: Order[];
  stockLogs: StockLog[];
  docs: SalesDoc[];
  seq: { order: number; doc: number; log: number };
}
