import type { Customer, Item, Order, StockLog, SalesDoc, DB, Channel, OrderStatus } from "./types";

export const TODAY = "2026-09-04";

export const customers: Customer[] = [
  { id: "C01", code: "CU-1024", name: "한신정밀공업", bizNo: "134-81-20517", ceo: "정한신", manager: "김성호 과장", phone: "031-433-7182", email: "sh.kim@hanshin-p.co.kr", address: "경기 시흥시 정왕대로 234 시화공단 3바 512", grade: "A", machines: "DS-450 자동절단기 2대, DS-220 면취기 1대", receivable: 4180000, since: "2019-03-11", memo: "월말 마감 세금계산서. 필터류 정기 주문(6주 주기)." },
  { id: "C02", code: "CU-1031", name: "대원테크", bizNo: "121-86-31204", ceo: "오대원", manager: "박정민 대리", phone: "032-812-4460", email: "jm.park@daewontech.kr", address: "인천 남동구 남동서로 88 남동공단 105-3", grade: "B", machines: "DS-450 자동절단기 1대", receivable: 0, since: "2021-07-02", memo: "문자로 주문 들어옴. 담당자 휴대폰 010-3312-4460." },
  { id: "C03", code: "CU-1042", name: "삼진기공", bizNo: "609-81-44127", ceo: "윤삼진", manager: "이재호 부장", phone: "055-337-9021", email: "jh.lee@samjin-mc.com", address: "경남 김해시 주촌면 골든루트로 145", grade: "A", machines: "DS-680 유압프레스 1대, DS-450 절단기 3대", receivable: 12750000, since: "2017-05-22", memo: "결제 조건 45일 어음. 미수 관리 필요." },
  { id: "C04", code: "CU-1055", name: "유성정공", bizNo: "134-81-77219", ceo: "장유성", manager: "최민석 과장", phone: "031-491-2288", email: "ms.choi@yuseong.co.kr", address: "경기 안산시 단원구 시단로 77 반월공단 4-8", grade: "B", machines: "DS-220 면취기 2대", receivable: 1980000, since: "2020-11-04", memo: "" },
  { id: "C05", code: "CU-1063", name: "동일산업기계", bizNo: "301-81-55842", ceo: "허동일", manager: "강태우 대리", phone: "043-264-1170", email: "tw.kang@dongil-im.kr", address: "충북 청주시 흥덕구 옥산면 과학산업3로 60", grade: "C", machines: "DS-450 자동절단기 1대", receivable: 640000, since: "2023-02-16", memo: "신규 거래처. 현금 결제." },
  { id: "C06", code: "CU-1078", name: "태광메탈", bizNo: "605-81-19338", ceo: "배태광", manager: "노현우 차장", phone: "051-317-6640", email: "hw.noh@taekwang-m.co.kr", address: "부산 사상구 학감대로 210", grade: "B", machines: "DS-680 유압프레스 2대", receivable: 3420000, since: "2018-09-30", memo: "유압 계통 소모품 위주." },
  { id: "C07", code: "CU-1090", name: "신흥특수강", bizNo: "401-81-62205", ceo: "문신흥", manager: "임동규 과장", phone: "063-465-3312", email: "dk.lim@shinheung-s.kr", address: "전북 군산시 외항로 33 국가산단", grade: "C", machines: "DS-450 자동절단기 1대", receivable: 0, since: "2024-04-08", memo: "" },
  { id: "C08", code: "CU-1104", name: "창성엔지니어링", bizNo: "514-81-28816", ceo: "하창성", manager: "서지훈 대리", phone: "053-583-2200", email: "jh.seo@changsung-eng.com", address: "대구 달서구 성서공단로 11길 42", grade: "B", machines: "DS-220 면취기 1대, DS-450 절단기 1대", receivable: 2110000, since: "2022-01-19", memo: "" },
  { id: "C09", code: "CU-1117", name: "미래정밀", bizNo: "135-81-90412", ceo: "권미래", manager: "황준영 사원", phone: "031-8043-5510", email: "jy.hwang@miraejm.kr", address: "경기 화성시 향남읍 발안공단로 18", grade: "C", machines: "DS-450 자동절단기 1대", receivable: 0, since: "2024-10-25", memo: "" },
  { id: "C10", code: "CU-1125", name: "대륙기계", bizNo: "610-81-13077", ceo: "신대륙", manager: "양세진 부장", phone: "052-296-7744", email: "sj.yang@daeryuk-mc.co.kr", address: "울산 북구 매곡산업로 3길 25", grade: "A", machines: "DS-680 유압프레스 1대, DS-450 절단기 2대, DS-220 면취기 1대", receivable: 7300000, since: "2016-06-13", memo: "최대 거래처. 분기 단가 협의." },
];

export const items: Item[] = [
  { id: "I01", code: "FL-2100", name: "유압 필터 엘리먼트", spec: "10μm / 압력라인용", unit: "EA", category: "필터", listPrice: 38000, cost: 22400, stock: 62, safetyStock: 30, location: "A-01-3", maker: "동아여과기" },
  { id: "I02", code: "FL-2200", name: "리턴 필터 엘리먼트", spec: "25μm / 리턴라인용", unit: "EA", category: "필터", listPrice: 29000, cost: 17100, stock: 18, safetyStock: 25, location: "A-01-4", maker: "동아여과기" },
  { id: "I03", code: "FL-2310", name: "에어 라인 필터", spec: "1/4\" 5μm 오토드레인", unit: "EA", category: "필터", listPrice: 44000, cost: 26800, stock: 41, safetyStock: 20, location: "A-02-1", maker: "TPC" },
  { id: "I04", code: "BT-3050", name: "V벨트", spec: "A-50 표준형", unit: "EA", category: "벨트", listPrice: 12000, cost: 6400, stock: 154, safetyStock: 60, location: "B-01-1", maker: "동일고무벨트" },
  { id: "I05", code: "BT-3060", name: "타이밍벨트", spec: "8M-1200 폭 20mm", unit: "EA", category: "벨트", listPrice: 46000, cost: 27500, stock: 9, safetyStock: 20, location: "B-01-2", maker: "동일고무벨트" },
  { id: "I06", code: "BR-6204", name: "볼베어링", spec: "6204ZZ 20×47×14", unit: "EA", category: "베어링", listPrice: 9800, cost: 5100, stock: 210, safetyStock: 80, location: "B-03-2", maker: "NSK" },
  { id: "I07", code: "BR-6308", name: "볼베어링", spec: "6308-2RS 40×90×23", unit: "EA", category: "베어링", listPrice: 27000, cost: 15900, stock: 47, safetyStock: 30, location: "B-03-4", maker: "NSK" },
  { id: "I08", code: "BR-3205", name: "복열 앵귤러 베어링", spec: "3205-2RS 25×52×20.6", unit: "EA", category: "베어링", listPrice: 41000, cost: 24600, stock: 22, safetyStock: 15, location: "B-04-1", maker: "NTN" },
  { id: "I09", code: "NZ-1201", name: "절삭유 노즐", spec: "1/4\" 황동 조절형", unit: "EA", category: "노즐", listPrice: 15500, cost: 8200, stock: 88, safetyStock: 40, location: "C-01-2", maker: "한국노즐" },
  { id: "I10", code: "NZ-1305", name: "에어 블로우 노즐", spec: "6mm 스테인리스", unit: "EA", category: "노즐", listPrice: 21000, cost: 11800, stock: 12, safetyStock: 25, location: "C-01-3", maker: "한국노즐" },
  { id: "I11", code: "CT-4400", name: "초경 커터날", spec: "Ø300 T2.4 72T", unit: "EA", category: "커터날", listPrice: 187000, cost: 121000, stock: 26, safetyStock: 12, location: "D-02-1", maker: "한국야스카와" },
  { id: "I12", code: "CT-4410", name: "HSS 커터날", spec: "Ø250 T2.0 60T", unit: "EA", category: "커터날", listPrice: 96000, cost: 61000, stock: 7, safetyStock: 10, location: "D-02-2", maker: "삼우툴스" },
  { id: "I13", code: "CT-4520", name: "면취 인서트팁", spec: "APKT-1604 10P/BOX", unit: "BOX", category: "커터날", listPrice: 78000, cost: 49000, stock: 34, safetyStock: 15, location: "D-03-1", maker: "대구텍" },
  { id: "I14", code: "OS-5010", name: "오일씰", spec: "TC 35×52×7 NBR", unit: "EA", category: "실링", listPrice: 4200, cost: 1900, stock: 320, safetyStock: 120, location: "E-01-1", maker: "평화오일씰" },
  { id: "I15", code: "OS-5020", name: "오일씰", spec: "TC 45×65×8 NBR", unit: "EA", category: "실링", listPrice: 5600, cost: 2600, stock: 96, safetyStock: 100, location: "E-01-2", maker: "평화오일씰" },
  { id: "I16", code: "PK-1100", name: "실린더 패킹 세트", spec: "Ø63 유압실린더용", unit: "SET", category: "실링", listPrice: 64000, cost: 38500, stock: 19, safetyStock: 10, location: "E-02-3", maker: "NOK" },
  { id: "I17", code: "HH-7001", name: "유압호스 ASSY", spec: "1/2\" 2SN L=2000", unit: "EA", category: "호스", listPrice: 52000, cost: 30100, stock: 31, safetyStock: 20, location: "F-01-1", maker: "화신유압" },
  { id: "I18", code: "HH-7010", name: "유압호스 ASSY", spec: "3/8\" 2SN L=1500", unit: "EA", category: "호스", listPrice: 41000, cost: 23800, stock: 8, safetyStock: 15, location: "F-01-2", maker: "화신유압" },
  { id: "I19", code: "GR-8100", name: "리튬 그리스", spec: "EP2 1kg 카트리지", unit: "EA", category: "윤활", listPrice: 11000, cost: 5800, stock: 140, safetyStock: 50, location: "G-01-1", maker: "SK엔무브" },
  { id: "I20", code: "GR-8210", name: "유압작동유", spec: "ISO VG46 20L", unit: "통", category: "윤활", listPrice: 68000, cost: 44000, stock: 24, safetyStock: 10, location: "G-02-1", maker: "SK엔무브" },
  { id: "I21", code: "SW-2400", name: "리미트 스위치", spec: "SL-1 롤러레버형", unit: "EA", category: "전장", listPrice: 18500, cost: 9900, stock: 57, safetyStock: 25, location: "H-01-2", maker: "한영넉스" },
  { id: "I22", code: "CO-9001", name: "쿨런트 펌프", spec: "0.18kW 3상 220V", unit: "EA", category: "전장", listPrice: 158000, cost: 102000, stock: 5, safetyStock: 6, location: "H-03-1", maker: "윌로펌프" },
];

const gradeRate = { A: 0.88, B: 0.94, C: 1.0 } as const;

export const contractPrices: DB["prices"] = [
  { customerId: "C01", itemId: "I01", price: 31500 },
  { customerId: "C01", itemId: "I02", price: 24000 },
  { customerId: "C01", itemId: "I11", price: 158000 },
  { customerId: "C03", itemId: "I01", price: 30800 },
  { customerId: "C03", itemId: "I16", price: 52000 },
  { customerId: "C03", itemId: "I17", price: 43500 },
  { customerId: "C03", itemId: "I11", price: 155000 },
  { customerId: "C06", itemId: "I16", price: 57600 },
  { customerId: "C06", itemId: "I17", price: 46800 },
  { customerId: "C06", itemId: "I20", price: 61200 },
  { customerId: "C10", itemId: "I01", price: 29900 },
  { customerId: "C10", itemId: "I11", price: 152000 },
  { customerId: "C10", itemId: "I13", price: 65000 },
  { customerId: "C10", itemId: "I04", price: 9600 },
  { customerId: "C04", itemId: "I13", price: 71000 },
  { customerId: "C08", itemId: "I06", price: 8900 },
];

export function basePriceOf(customerId: string, itemId: string, prices: DB["prices"], list: Item[]) {
  const found = prices.find((p) => p.customerId === customerId && p.itemId === itemId);
  if (found) return { price: found.price, contract: true };
  const item = list.find((i) => i.id === itemId);
  const cust = customers.find((c) => c.id === customerId);
  if (!item) return { price: 0, contract: false };
  const rate = cust ? gradeRate[cust.grade] : 1;
  return { price: Math.round((item.listPrice * rate) / 100) * 100, contract: false };
}

/* ---- 주문 시드 (결정론적 생성) ---- */
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const takers = ["김영수", "박서연", "이준호"];
const couriers = ["대한통운", "로젠택배", "한진택배", "직접배송"];
const channels: Channel[] = ["전화", "문자", "전화", "카카오톡", "전화", "이메일", "문자", "방문"];

function buildOrders(): { orders: Order[]; logs: StockLog[] } {
  const rnd = mulberry(20260904);
  const orders: Order[] = [];
  const logs: StockLog[] = [];
  const months = [
    { m: "2026-06", days: 30, count: 14 },
    { m: "2026-07", days: 31, count: 16 },
    { m: "2026-08", days: 31, count: 18 },
    { m: "2026-09", days: 4, count: 7 },
  ];
  let seq = 1;
  let logSeq = 1;
  for (const mo of months) {
    for (let k = 0; k < mo.count; k++) {
      const day = Math.min(mo.days, 1 + Math.floor(rnd() * mo.days));
      const date = `${mo.m}-${String(day).padStart(2, "0")}`;
      const cust = customers[Math.floor(rnd() * customers.length)];
      const lineCount = 1 + Math.floor(rnd() * 3);
      const used = new Set<string>();
      const lines = [];
      for (let l = 0; l < lineCount; l++) {
        let it = items[Math.floor(rnd() * items.length)];
        let guard = 0;
        while (used.has(it.id) && guard++ < 10) it = items[Math.floor(rnd() * items.length)];
        used.add(it.id);
        const qty = it.listPrice > 90000 ? 1 + Math.floor(rnd() * 3) : 2 + Math.floor(rnd() * 12);
        lines.push({ itemId: it.id, qty, unitPrice: basePriceOf(cust.id, it.id, contractPrices, items).price });
      }
      const isSep = mo.m === "2026-09";
      let status: OrderStatus = "출고완료";
      if (isSep) {
        const r = rnd();
        status = r < 0.35 ? "접수" : r < 0.72 ? "출고대기" : "출고완료";
      } else if (rnd() < 0.06) {
        status = "출고대기";
      }
      const orderNo = `SO-${mo.m.replace("-", "")}-${String(seq).padStart(3, "0")}`;
      const order: Order = {
        id: `O${String(seq).padStart(3, "0")}`,
        orderNo,
        customerId: cust.id,
        orderDate: date,
        channel: channels[Math.floor(rnd() * channels.length)],
        status,
        lines,
        discount: rnd() < 0.18 ? Math.round((rnd() * 40000) / 1000) * 1000 : 0,
        memo: "",
        taker: takers[Math.floor(rnd() * takers.length)],
      };
      if (status === "출고완료") {
        const sd = new Date(`${date}T00:00:00`);
        sd.setDate(sd.getDate() + 1);
        order.shipping = {
          courier: couriers[Math.floor(rnd() * couriers.length)],
          invoiceNo: String(600000000000 + Math.floor(rnd() * 99999999999)),
          shippedAt: sd.toISOString().slice(0, 10),
          receiver: cust.manager,
        };
        if (mo.m === "2026-08" || mo.m === "2026-09") {
          for (const ln of lines) {
            const it = items.find((i) => i.id === ln.itemId)!;
            logs.push({
              id: `L${String(logSeq++).padStart(4, "0")}`,
              itemId: ln.itemId,
              type: "출고",
              qty: -ln.qty,
              before: it.stock + ln.qty,
              after: it.stock,
              ref: orderNo,
              date: order.shipping.shippedAt,
              memo: `${cust.name} 출고`,
              user: order.taker,
            });
          }
        }
      }
      orders.push(order);
      seq++;
    }
  }
  orders.sort((a, b) => (a.orderDate < b.orderDate ? 1 : a.orderDate > b.orderDate ? -1 : b.orderNo.localeCompare(a.orderNo)));
  logs.push(
    { id: "L9001", itemId: "I01", type: "입고", qty: 60, before: 2, after: 62, ref: "PO-260828-004", date: "2026-08-28", memo: "동아여과기 정기 입고", user: "김영수" },
    { id: "L9002", itemId: "I06", type: "입고", qty: 150, before: 60, after: 210, ref: "PO-260826-002", date: "2026-08-26", memo: "NSK 대리점 입고", user: "박서연" },
    { id: "L9003", itemId: "I14", type: "입고", qty: 200, before: 120, after: 320, ref: "PO-260819-001", date: "2026-08-19", memo: "평화오일씰 입고", user: "김영수" },
    { id: "L9004", itemId: "I12", type: "조정", qty: -2, before: 9, after: 7, ref: "ADJ-260901", date: "2026-09-01", memo: "실사 차이 반영 (파손 2EA 폐기)", user: "이준호" },
    { id: "L9005", itemId: "I22", type: "입고", qty: 5, before: 0, after: 5, ref: "PO-260902-001", date: "2026-09-02", memo: "윌로펌프 긴급 발주분", user: "박서연" },
  );
  logs.sort((a, b) => (a.date < b.date ? 1 : -1));
  return { orders, logs };
}

const built = buildOrders();

export const seedDocs: SalesDoc[] = [
  {
    id: "D001", docNo: "QT-2026-0142", type: "견적서", customerId: "C03", date: "2026-09-02", validUntil: "2026-10-02",
    lines: [
      { name: "초경 커터날", spec: "Ø300 T2.4 72T", unit: "EA", qty: 4, unitPrice: 155000 },
      { name: "실린더 패킹 세트", spec: "Ø63 유압실린더용", unit: "SET", qty: 3, unitPrice: 52000 },
      { name: "유압호스 ASSY", spec: "1/2\" 2SN L=2000", unit: "EA", qty: 6, unitPrice: 43500 },
    ],
    discount: 20000, memo: "DS-680 정기 오버홀 자재 견적. 납기 발주 후 5영업일.",
  },
  {
    id: "D002", docNo: "QT-2026-0141", type: "견적서", customerId: "C10", date: "2026-08-31", validUntil: "2026-09-30",
    lines: [
      { name: "유압 필터 엘리먼트", spec: "10μm / 압력라인용", unit: "EA", qty: 20, unitPrice: 29900 },
      { name: "면취 인서트팁", spec: "APKT-1604 10P/BOX", unit: "BOX", qty: 5, unitPrice: 65000 },
      { name: "V벨트", spec: "A-50 표준형", unit: "EA", qty: 30, unitPrice: 9600 },
    ],
    discount: 0, memo: "4분기 소모품 단가 협의분.",
  },
  {
    id: "D003", docNo: "TX-2026-0338", type: "거래명세서", customerId: "C01", date: "2026-08-31",
    lines: [
      { name: "유압 필터 엘리먼트", spec: "10μm / 압력라인용", unit: "EA", qty: 12, unitPrice: 31500 },
      { name: "리턴 필터 엘리먼트", spec: "25μm / 리턴라인용", unit: "EA", qty: 8, unitPrice: 24000 },
      { name: "리튬 그리스", spec: "EP2 1kg 카트리지", unit: "EA", qty: 10, unitPrice: 9700 },
    ],
    discount: 0, memo: "8월 마감분.",
  },
  {
    id: "D004", docNo: "TX-2026-0337", type: "거래명세서", customerId: "C06", date: "2026-08-29",
    lines: [
      { name: "실린더 패킹 세트", spec: "Ø63 유압실린더용", unit: "SET", qty: 4, unitPrice: 57600 },
      { name: "유압작동유", spec: "ISO VG46 20L", unit: "통", qty: 6, unitPrice: 61200 },
    ],
    discount: 10000, memo: "",
  },
  {
    id: "D005", docNo: "QT-2026-0139", type: "견적서", customerId: "C08", date: "2026-08-25", validUntil: "2026-09-24",
    lines: [
      { name: "볼베어링", spec: "6204ZZ 20×47×14", unit: "EA", qty: 40, unitPrice: 8900 },
      { name: "오일씰", spec: "TC 35×52×7 NBR", unit: "EA", qty: 60, unitPrice: 4000 },
    ],
    discount: 0, memo: "",
  },
];

export function seedDB(): DB {
  return {
    customers: JSON.parse(JSON.stringify(customers)),
    items: JSON.parse(JSON.stringify(items)),
    prices: JSON.parse(JSON.stringify(contractPrices)),
    orders: built.orders,
    stockLogs: built.logs,
    docs: seedDocs,
    seq: { order: built.orders.length + 1, doc: 143, log: 9100 },
  };
}
