export type Supplier = {
  code: string;
  name: string;
  category: string;
  manager: string;
  phone: string;
  payTerm: string;
  grade: "A" | "B" | "C";
  ytdAmount: number;
  onTimeRate: number;
  defectRate: number;
  status: "거래중" | "신규" | "중단";
};

export const suppliers: Supplier[] = [
  { code: "SUP-1001", name: "한신전자(주)", category: "RF 모듈", manager: "김도현", phone: "031-8043-2210", payTerm: "월말 마감 / 익월 30일", grade: "A", ytdAmount: 3184200000, onTimeRate: 97.4, defectRate: 0.21, status: "거래중" },
  { code: "SUP-1002", name: "대성알엔에프", category: "필터·듀플렉서", manager: "이승우", phone: "031-495-7712", payTerm: "월말 마감 / 익월 45일", grade: "A", ytdAmount: 2417800000, onTimeRate: 95.1, defectRate: 0.34, status: "거래중" },
  { code: "SUP-1003", name: "광진옵틱스", category: "광부품", manager: "박세진", phone: "032-329-1180", payTerm: "월말 마감 / 익월 30일", grade: "B", ytdAmount: 1962400000, onTimeRate: 91.8, defectRate: 0.62, status: "거래중" },
  { code: "SUP-1004", name: "신흥정밀", category: "기구·방열", manager: "정민아", phone: "055-262-4408", payTerm: "월말 마감 / 익월 60일", grade: "B", ytdAmount: 1483600000, onTimeRate: 89.2, defectRate: 0.48, status: "거래중" },
  { code: "SUP-1005", name: "코리아마이크로웨이브", category: "RF 모듈", manager: "최준영", phone: "031-360-9925", payTerm: "월말 마감 / 익월 30일", grade: "A", ytdAmount: 1207500000, onTimeRate: 96.6, defectRate: 0.18, status: "거래중" },
  { code: "SUP-1006", name: "삼진커넥터", category: "커넥터·케이블", manager: "한지훈", phone: "032-681-3341", payTerm: "월말 마감 / 익월 30일", grade: "B", ytdAmount: 864300000, onTimeRate: 93.5, defectRate: 0.55, status: "거래중" },
  { code: "SUP-1007", name: "유니콤테크", category: "전원·SMPS", manager: "오예린", phone: "031-777-2043", payTerm: "월말 마감 / 익월 45일", grade: "C", ytdAmount: 612900000, onTimeRate: 86.4, defectRate: 1.12, status: "거래중" },
  { code: "SUP-1008", name: "제이알에프(주)", category: "PCB", manager: "서동하", phone: "041-589-6620", payTerm: "월말 마감 / 익월 30일", grade: "B", ytdAmount: 528100000, onTimeRate: 92.0, defectRate: 0.41, status: "신규" },
];

export type Material = {
  code: string;
  name: string;
  spec: string;
  unit: string;
  category: string;
  supplierCode: string;
  altSupplierCode?: string;
  currency: "KRW" | "USD";
  stdPrice: number;
  curPrice: number;
  leadTime: number;
  moq: number;
  mpq: number;
  lmeLinked?: "구리" | "알루미늄";
  priceHistory: { date: string; price: number; supplier: string; note: string }[];
};

export const materials: Material[] = [
  {
    code: "M-RF-0142",
    name: "RF 파워앰프 모듈 PA-20W",
    spec: "2100MHz / 20W / LDMOS",
    unit: "EA",
    category: "RF 모듈",
    supplierCode: "SUP-1001",
    altSupplierCode: "SUP-1005",
    currency: "KRW",
    stdPrice: 184000,
    curPrice: 212000,
    leadTime: 45,
    moq: 100,
    mpq: 20,
    priceHistory: [
      { date: "2024-07", price: 176000, supplier: "한신전자(주)", note: "연간 단가계약 체결" },
      { date: "2025-01", price: 184000, supplier: "한신전자(주)", note: "2025년 표준단가 확정" },
      { date: "2025-09", price: 197000, supplier: "한신전자(주)", note: "LDMOS 트랜지스터 수급난 공문 접수" },
      { date: "2026-03", price: 205000, supplier: "한신전자(주)", note: "환율 상승분 반영 (1,320 → 1,381)" },
      { date: "2026-07", price: 212000, supplier: "한신전자(주)", note: "협력사 견적 인상 (+3.4%)" },
    ],
  },
  {
    code: "M-OP-0207",
    name: "광트랜시버 SFP+ 10G",
    spec: "10GBASE-LR / 1310nm / 10km",
    unit: "EA",
    category: "광부품",
    supplierCode: "SUP-1003",
    currency: "USD",
    stdPrice: 62400,
    curPrice: 71800,
    leadTime: 60,
    moq: 200,
    mpq: 50,
    priceHistory: [
      { date: "2024-08", price: 58900, supplier: "광진옵틱스", note: "USD 44.5 / 환율 1,324" },
      { date: "2025-02", price: 62400, supplier: "광진옵틱스", note: "2025년 표준단가 확정 (USD 46.2)" },
      { date: "2025-11", price: 66200, supplier: "광진옵틱스", note: "환율 1,412 반영" },
      { date: "2026-05", price: 69100, supplier: "광진옵틱스", note: "DFB 레이저칩 원가 상승" },
      { date: "2026-07", price: 71800, supplier: "광진옵틱스", note: "환율 1,438 반영" },
    ],
  },
  {
    code: "M-FL-0318",
    name: "듀플렉서 필터 DPX-2600",
    spec: "2600MHz / 삽입손실 0.8dB",
    unit: "EA",
    category: "필터",
    supplierCode: "SUP-1002",
    currency: "KRW",
    stdPrice: 96000,
    curPrice: 99500,
    leadTime: 35,
    moq: 150,
    mpq: 30,
    priceHistory: [
      { date: "2024-09", price: 92500, supplier: "대성알엔에프", note: "신규 등록" },
      { date: "2025-02", price: 96000, supplier: "대성알엔에프", note: "2025년 표준단가 확정" },
      { date: "2026-01", price: 98200, supplier: "대성알엔에프", note: "은도금 공정비 인상" },
      { date: "2026-06", price: 99500, supplier: "대성알엔에프", note: "정기 단가 조정" },
    ],
  },
  {
    code: "M-PC-0091",
    name: "메인 PCB 8층 FR-4",
    spec: "220×160mm / 8L / ENIG",
    unit: "EA",
    category: "PCB",
    supplierCode: "SUP-1008",
    currency: "KRW",
    stdPrice: 41800,
    curPrice: 48600,
    leadTime: 28,
    moq: 300,
    mpq: 50,
    lmeLinked: "구리",
    priceHistory: [
      { date: "2024-10", price: 39400, supplier: "동아PCB", note: "기존 공급사 단가" },
      { date: "2025-03", price: 41800, supplier: "동아PCB", note: "2025년 표준단가 확정" },
      { date: "2025-12", price: 45200, supplier: "제이알에프(주)", note: "공급업체 이원화 전환 (품질 이슈)" },
      { date: "2026-04", price: 47100, supplier: "제이알에프(주)", note: "LME 구리 9,180 → 10,240 USD/t" },
      { date: "2026-07", price: 48600, supplier: "제이알에프(주)", note: "LME 구리 연동 자동 조정" },
    ],
  },
  {
    code: "M-MC-0455",
    name: "알루미늄 방열 하우징",
    spec: "다이캐스팅 ADC12 / 3.2kg",
    unit: "EA",
    category: "기구",
    supplierCode: "SUP-1004",
    currency: "KRW",
    stdPrice: 58200,
    curPrice: 64900,
    leadTime: 40,
    moq: 100,
    mpq: 25,
    lmeLinked: "알루미늄",
    priceHistory: [
      { date: "2024-09", price: 54600, supplier: "신흥정밀", note: "금형 상각 완료 후 단가" },
      { date: "2025-02", price: 58200, supplier: "신흥정밀", note: "2025년 표준단가 확정" },
      { date: "2025-10", price: 61400, supplier: "신흥정밀", note: "LME 알루미늄 2,410 → 2,680 USD/t" },
      { date: "2026-06", price: 64900, supplier: "신흥정밀", note: "전력비·물류비 인상분 반영" },
    ],
  },
  {
    code: "M-PW-0163",
    name: "SMPS 전원모듈 48V 200W",
    spec: "AC220V → DC48V / 200W",
    unit: "EA",
    category: "전원",
    supplierCode: "SUP-1007",
    currency: "KRW",
    stdPrice: 73500,
    curPrice: 76200,
    leadTime: 30,
    moq: 100,
    mpq: 20,
    priceHistory: [
      { date: "2024-11", price: 71000, supplier: "유니콤테크", note: "신규 등록" },
      { date: "2025-03", price: 73500, supplier: "유니콤테크", note: "2025년 표준단가 확정" },
      { date: "2026-02", price: 76200, supplier: "유니콤테크", note: "인덕터 코어 단가 인상" },
    ],
  },
  {
    code: "M-CN-0512",
    name: "N-type RF 커넥터",
    spec: "N(F) / 50Ω / 방수형",
    unit: "EA",
    category: "커넥터",
    supplierCode: "SUP-1006",
    currency: "KRW",
    stdPrice: 8400,
    curPrice: 8900,
    leadTime: 21,
    moq: 1000,
    mpq: 100,
    priceHistory: [
      { date: "2024-08", price: 8100, supplier: "삼진커넥터", note: "연간 단가계약" },
      { date: "2025-02", price: 8400, supplier: "삼진커넥터", note: "2025년 표준단가 확정" },
      { date: "2026-05", price: 8900, supplier: "삼진커넥터", note: "황동 원자재 상승" },
    ],
  },
  {
    code: "M-OP-0288",
    name: "광케이블 어셈블리 LC-LC",
    spec: "SM 듀플렉스 / 3m / LSZH",
    unit: "EA",
    category: "광부품",
    supplierCode: "SUP-1003",
    currency: "KRW",
    stdPrice: 12600,
    curPrice: 13100,
    leadTime: 25,
    moq: 500,
    mpq: 50,
    priceHistory: [
      { date: "2024-10", price: 12200, supplier: "광진옵틱스", note: "신규 등록" },
      { date: "2025-03", price: 12600, supplier: "광진옵틱스", note: "2025년 표준단가 확정" },
      { date: "2026-04", price: 13100, supplier: "광진옵틱스", note: "LSZH 자켓 소재 인상" },
    ],
  },
  {
    code: "M-RF-0176",
    name: "LNA 저잡음 증폭기",
    spec: "1.8~2.7GHz / NF 0.9dB",
    unit: "EA",
    category: "RF 모듈",
    supplierCode: "SUP-1005",
    currency: "KRW",
    stdPrice: 47300,
    curPrice: 52400,
    leadTime: 42,
    moq: 200,
    mpq: 25,
    priceHistory: [
      { date: "2024-09", price: 45100, supplier: "코리아마이크로웨이브", note: "신규 등록" },
      { date: "2025-02", price: 47300, supplier: "코리아마이크로웨이브", note: "2025년 표준단가 확정" },
      { date: "2026-01", price: 49800, supplier: "코리아마이크로웨이브", note: "GaAs 웨이퍼 수급 지연" },
      { date: "2026-07", price: 52400, supplier: "코리아마이크로웨이브", note: "협력사 공문 (+5.2%)" },
    ],
  },
  {
    code: "M-AN-0034",
    name: "옴니 안테나 유닛",
    spec: "698~2700MHz / 5dBi",
    unit: "EA",
    category: "안테나",
    supplierCode: "SUP-1001",
    currency: "KRW",
    stdPrice: 31500,
    curPrice: 32200,
    leadTime: 33,
    moq: 200,
    mpq: 40,
    priceHistory: [
      { date: "2024-12", price: 30800, supplier: "한신전자(주)", note: "신규 등록" },
      { date: "2025-03", price: 31500, supplier: "한신전자(주)", note: "2025년 표준단가 확정" },
      { date: "2026-06", price: 32200, supplier: "한신전자(주)", note: "정기 단가 조정" },
    ],
  },
];

export const materialByCode = (code: string) =>
  materials.find((m) => m.code === code)!;
export const supplierByCode = (code: string) =>
  suppliers.find((s) => s.code === code)!;

export type Model = {
  code: string;
  name: string;
  rev: string;
  revDate: string;
  category: string;
  monthlyQty: number;
  bom: { materialCode: string; qty: number; loss: number }[];
};

export const models: Model[] = [
  {
    code: "PRU-2600",
    name: "광중계기 PRU-2600 (Remote Unit)",
    rev: "Rev.C",
    revDate: "2026-05-18",
    category: "광중계기",
    monthlyQty: 420,
    bom: [
      { materialCode: "M-RF-0142", qty: 2, loss: 1.5 },
      { materialCode: "M-OP-0207", qty: 2, loss: 0.8 },
      { materialCode: "M-FL-0318", qty: 1, loss: 1.0 },
      { materialCode: "M-PC-0091", qty: 1, loss: 2.0 },
      { materialCode: "M-MC-0455", qty: 1, loss: 0.5 },
      { materialCode: "M-PW-0163", qty: 1, loss: 0.8 },
      { materialCode: "M-CN-0512", qty: 4, loss: 3.0 },
      { materialCode: "M-RF-0176", qty: 2, loss: 1.2 },
    ],
  },
  {
    code: "DU-3500",
    name: "광중계기 DU-3500 (Donor Unit)",
    rev: "Rev.B",
    revDate: "2026-02-09",
    category: "광중계기",
    monthlyQty: 180,
    bom: [
      { materialCode: "M-RF-0142", qty: 1, loss: 1.5 },
      { materialCode: "M-OP-0207", qty: 4, loss: 0.8 },
      { materialCode: "M-FL-0318", qty: 2, loss: 1.0 },
      { materialCode: "M-PC-0091", qty: 1, loss: 2.0 },
      { materialCode: "M-MC-0455", qty: 1, loss: 0.5 },
      { materialCode: "M-PW-0163", qty: 1, loss: 0.8 },
      { materialCode: "M-OP-0288", qty: 4, loss: 2.5 },
      { materialCode: "M-CN-0512", qty: 2, loss: 3.0 },
    ],
  },
  {
    code: "IBS-800",
    name: "인빌딩 중계기 IBS-800",
    rev: "Rev.D",
    revDate: "2026-06-24",
    category: "인빌딩",
    monthlyQty: 650,
    bom: [
      { materialCode: "M-RF-0142", qty: 1, loss: 1.5 },
      { materialCode: "M-FL-0318", qty: 1, loss: 1.0 },
      { materialCode: "M-PC-0091", qty: 1, loss: 2.0 },
      { materialCode: "M-MC-0455", qty: 1, loss: 0.5 },
      { materialCode: "M-PW-0163", qty: 1, loss: 0.8 },
      { materialCode: "M-CN-0512", qty: 2, loss: 3.0 },
      { materialCode: "M-AN-0034", qty: 2, loss: 1.0 },
    ],
  },
  {
    code: "RRH-3600",
    name: "5G RF 유닛 RRH-3600",
    rev: "Rev.A",
    revDate: "2026-04-02",
    category: "5G",
    monthlyQty: 240,
    bom: [
      { materialCode: "M-RF-0142", qty: 4, loss: 1.5 },
      { materialCode: "M-OP-0207", qty: 2, loss: 0.8 },
      { materialCode: "M-FL-0318", qty: 2, loss: 1.0 },
      { materialCode: "M-PC-0091", qty: 2, loss: 2.0 },
      { materialCode: "M-MC-0455", qty: 1, loss: 0.5 },
      { materialCode: "M-PW-0163", qty: 1, loss: 0.8 },
      { materialCode: "M-RF-0176", qty: 4, loss: 1.2 },
      { materialCode: "M-CN-0512", qty: 6, loss: 3.0 },
    ],
  },
  {
    code: "MRU-1800",
    name: "마이크로 중계기 MRU-1800",
    rev: "Rev.B",
    revDate: "2025-11-30",
    category: "인빌딩",
    monthlyQty: 780,
    bom: [
      { materialCode: "M-RF-0176", qty: 1, loss: 1.2 },
      { materialCode: "M-FL-0318", qty: 1, loss: 1.0 },
      { materialCode: "M-PC-0091", qty: 1, loss: 2.0 },
      { materialCode: "M-PW-0163", qty: 1, loss: 0.8 },
      { materialCode: "M-CN-0512", qty: 2, loss: 3.0 },
      { materialCode: "M-AN-0034", qty: 1, loss: 1.0 },
    ],
  },
];

export const modelByCode = (code: string) => models.find((m) => m.code === code)!;

export const bomAmount = (model: Model, kind: "std" | "cur") =>
  model.bom.reduce((sum, line) => {
    const m = materialByCode(line.materialCode);
    const price = kind === "std" ? m.stdPrice : m.curPrice;
    return sum + price * line.qty * (1 + line.loss / 100);
  }, 0);

export type Stock = {
  materialCode: string;
  onHand: number;
  safety: number;
  allocated: number;
  inbound: number;
  location: string;
  lastIn: string;
  turnover: number;
};

export const stocks: Stock[] = [
  { materialCode: "M-RF-0142", onHand: 620, safety: 1400, allocated: 480, inbound: 200, location: "A-01-03", lastIn: "2026-08-04", turnover: 6.2 },
  { materialCode: "M-OP-0207", onHand: 940, safety: 1600, allocated: 720, inbound: 0, location: "A-02-01", lastIn: "2026-07-28", turnover: 5.4 },
  { materialCode: "M-FL-0318", onHand: 2180, safety: 1800, allocated: 640, inbound: 300, location: "B-01-02", lastIn: "2026-08-08", turnover: 4.8 },
  { materialCode: "M-PC-0091", onHand: 1120, safety: 2200, allocated: 880, inbound: 600, location: "B-03-04", lastIn: "2026-08-11", turnover: 7.1 },
  { materialCode: "M-MC-0455", onHand: 780, safety: 1500, allocated: 520, inbound: 0, location: "C-01-01", lastIn: "2026-07-22", turnover: 5.9 },
  { materialCode: "M-PW-0163", onHand: 2450, safety: 2000, allocated: 900, inbound: 0, location: "C-02-03", lastIn: "2026-08-06", turnover: 4.2 },
  { materialCode: "M-CN-0512", onHand: 5400, safety: 9000, allocated: 3800, inbound: 2000, location: "D-01-05", lastIn: "2026-08-09", turnover: 8.4 },
  { materialCode: "M-OP-0288", onHand: 3260, safety: 2400, allocated: 800, inbound: 0, location: "A-02-05", lastIn: "2026-07-19", turnover: 3.6 },
  { materialCode: "M-RF-0176", onHand: 1080, safety: 2600, allocated: 1440, inbound: 400, location: "A-01-06", lastIn: "2026-08-02", turnover: 6.8 },
  { materialCode: "M-AN-0034", onHand: 1960, safety: 1700, allocated: 700, inbound: 0, location: "D-02-02", lastIn: "2026-08-05", turnover: 5.1 },
];

export const stockByCode = (code: string) => stocks.find((s) => s.materialCode === code)!;

export const shortageQty = (s: Stock) => {
  const available = s.onHand + s.inbound - s.allocated;
  return Math.max(0, s.safety - available);
};

export const orderQty = (s: Stock) => {
  const need = shortageQty(s);
  if (need === 0) return 0;
  const m = materialByCode(s.materialCode);
  const rounded = Math.ceil(need / m.mpq) * m.mpq;
  return Math.max(rounded, m.moq);
};

export type PurchaseOrder = {
  no: string;
  supplierCode: string;
  materialCode: string;
  qty: number;
  amount: number;
  orderDate: string;
  dueDate: string;
  status: "발주대기" | "발주완료" | "입고중" | "입고완료";
};

export const purchaseOrders: PurchaseOrder[] = [
  { no: "PO-260812-014", supplierCode: "SUP-1001", materialCode: "M-RF-0142", qty: 800, amount: 169600000, orderDate: "2026-08-12", dueDate: "2026-09-26", status: "발주완료" },
  { no: "PO-260811-013", supplierCode: "SUP-1008", materialCode: "M-PC-0091", qty: 1800, amount: 87480000, orderDate: "2026-08-11", dueDate: "2026-09-08", status: "입고중" },
  { no: "PO-260810-012", supplierCode: "SUP-1005", materialCode: "M-RF-0176", qty: 1600, amount: 83840000, orderDate: "2026-08-10", dueDate: "2026-09-21", status: "발주완료" },
  { no: "PO-260807-011", supplierCode: "SUP-1003", materialCode: "M-OP-0207", qty: 1000, amount: 71800000, orderDate: "2026-08-07", dueDate: "2026-10-06", status: "발주완료" },
  { no: "PO-260805-010", supplierCode: "SUP-1004", materialCode: "M-MC-0455", qty: 900, amount: 58410000, orderDate: "2026-08-05", dueDate: "2026-09-14", status: "입고중" },
  { no: "PO-260803-009", supplierCode: "SUP-1006", materialCode: "M-CN-0512", qty: 6000, amount: 53400000, orderDate: "2026-08-03", dueDate: "2026-08-24", status: "입고완료" },
  { no: "PO-260731-008", supplierCode: "SUP-1002", materialCode: "M-FL-0318", qty: 900, amount: 89550000, orderDate: "2026-07-31", dueDate: "2026-09-04", status: "입고완료" },
];

export const monthlyPurchase = [
  { month: "25.09", amount: 892 },
  { month: "25.10", amount: 964 },
  { month: "25.11", amount: 1041 },
  { month: "25.12", amount: 1186 },
  { month: "26.01", amount: 907 },
  { month: "26.02", amount: 852 },
  { month: "26.03", amount: 1118 },
  { month: "26.04", amount: 1203 },
  { month: "26.05", amount: 1147 },
  { month: "26.06", amount: 1274 },
  { month: "26.07", amount: 1186 },
  { month: "26.08", amount: 1284 },
];

export const mcFactors = [
  { key: "단가 상승", amount: 26840000, color: "#447D9B" },
  { key: "환율·원자재", amount: 12360000, color: "#FE7743" },
  { key: "공급업체 변경", amount: 5180000, color: "#273F4F" },
  { key: "BOM 변경", amount: 2440000, color: "#9CB8C8" },
];

export const mcTotalGap = mcFactors.reduce((s, f) => s + f.amount, 0);

export type ModelMc = {
  modelCode: string;
  std: number;
  actual: number;
  factors: { 단가: number; 환율: number; 공급사: number; BOM: number };
  monthly: { month: string; std: number; actual: number }[];
};

export const modelMc: ModelMc[] = [
  {
    modelCode: "PRU-2600",
    std: 1042400,
    actual: 1128900,
    factors: { 단가: 48200, 환율: 24600, 공급사: 8900, BOM: 4800 },
    monthly: [
      { month: "26.03", std: 1042400, actual: 1081200 },
      { month: "26.04", std: 1042400, actual: 1094600 },
      { month: "26.05", std: 1042400, actual: 1103800 },
      { month: "26.06", std: 1042400, actual: 1112400 },
      { month: "26.07", std: 1042400, actual: 1121500 },
      { month: "26.08", std: 1042400, actual: 1128900 },
    ],
  },
  {
    modelCode: "DU-3500",
    std: 907600,
    actual: 992300,
    factors: { 단가: 31400, 환율: 41200, 공급사: 7600, BOM: 4500 },
    monthly: [
      { month: "26.03", std: 907600, actual: 941800 },
      { month: "26.04", std: 907600, actual: 956400 },
      { month: "26.05", std: 907600, actual: 968100 },
      { month: "26.06", std: 907600, actual: 977900 },
      { month: "26.07", std: 907600, actual: 985200 },
      { month: "26.08", std: 907600, actual: 992300 },
    ],
  },
  {
    modelCode: "IBS-800",
    std: 480900,
    actual: 511200,
    factors: { 단가: 17800, 환율: 6900, 공급사: 4100, BOM: 1500 },
    monthly: [
      { month: "26.03", std: 480900, actual: 492600 },
      { month: "26.04", std: 480900, actual: 497400 },
      { month: "26.05", std: 480900, actual: 502800 },
      { month: "26.06", std: 480900, actual: 506900 },
      { month: "26.07", std: 480900, actual: 509400 },
      { month: "26.08", std: 480900, actual: 511200 },
    ],
  },
  {
    modelCode: "RRH-3600",
    std: 1594700,
    actual: 1748600,
    factors: { 단가: 89400, 환율: 42100, 공급사: 14200, BOM: 8200 },
    monthly: [
      { month: "26.03", std: 1594700, actual: 1662400 },
      { month: "26.04", std: 1594700, actual: 1689200 },
      { month: "26.05", std: 1594700, actual: 1708600 },
      { month: "26.06", std: 1594700, actual: 1726900 },
      { month: "26.07", std: 1594700, actual: 1739400 },
      { month: "26.08", std: 1594700, actual: 1748600 },
    ],
  },
  {
    modelCode: "MRU-1800",
    std: 233800,
    actual: 249100,
    factors: { 단가: 9100, 환율: 2800, 공급사: 2600, BOM: 800 },
    monthly: [
      { month: "26.03", std: 233800, actual: 240600 },
      { month: "26.04", std: 233800, actual: 243200 },
      { month: "26.05", std: 233800, actual: 245400 },
      { month: "26.06", std: 233800, actual: 247100 },
      { month: "26.07", std: 233800, actual: 248300 },
      { month: "26.08", std: 233800, actual: 249100 },
    ],
  },
];

export const mcByModel = (code: string) => modelMc.find((m) => m.modelCode === code)!;

export const riseTop5 = [
  { code: "M-RF-0142", name: "RF 파워앰프 모듈 PA-20W", rate: 15.2, from: 184000, to: 212000 },
  { code: "M-OP-0207", name: "광트랜시버 SFP+ 10G", rate: 15.1, from: 62400, to: 71800 },
  { code: "M-PC-0091", name: "메인 PCB 8층 FR-4", rate: 16.3, from: 41800, to: 48600 },
  { code: "M-MC-0455", name: "알루미늄 방열 하우징", rate: 11.5, from: 58200, to: 64900 },
  { code: "M-RF-0176", name: "LNA 저잡음 증폭기", rate: 10.8, from: 47300, to: 52400 },
];

export const marketRates = {
  usd: { value: 1438.2, prev: 1412.5, updated: "2026-08-14 09:05" },
  jpy: { value: 962.4, prev: 968.1, updated: "2026-08-14 09:05" },
  cny: { value: 198.6, prev: 197.2, updated: "2026-08-14 09:05" },
  copper: { value: 10240, prev: 9180, updated: "2026-08-13 종가" },
  aluminum: { value: 2680, prev: 2410, updated: "2026-08-13 종가" },
};

export const supplierMonthly = [
  { name: "한신전자(주)", amounts: [286, 312, 341, 368, 394, 421] },
  { name: "대성알엔에프", amounts: [231, 218, 264, 249, 278, 291] },
  { name: "광진옵틱스", amounts: [168, 194, 187, 213, 226, 241] },
  { name: "신흥정밀", amounts: [142, 137, 156, 164, 171, 183] },
  { name: "코리아마이크로웨이브", amounts: [98, 116, 124, 138, 147, 162] },
];

export const supplierMonths = ["26.03", "26.04", "26.05", "26.06", "26.07", "26.08"];

export const alerts = [
  { level: "danger" as const, title: "M-CN-0512 N-type RF 커넥터", detail: "가용재고 3,600 / 안전재고 9,000 · 발주 필요" },
  { level: "danger" as const, title: "M-RF-0176 LNA 저잡음 증폭기", detail: "가용재고 40 / 안전재고 2,600 · 발주 필요" },
  { level: "danger" as const, title: "M-PC-0091 메인 PCB 8층 FR-4", detail: "가용재고 840 / 안전재고 2,200 · 발주 필요" },
  { level: "warn" as const, title: "M-RF-0142 RF 파워앰프 모듈", detail: "협력사 단가 인상 공문 접수 (+3.4%)" },
  { level: "warn" as const, title: "LME 구리 10,240 USD/t", detail: "메인 PCB 연동단가 자동 조정 대기" },
];
