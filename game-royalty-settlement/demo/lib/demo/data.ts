export type Currency = "KRW" | "USD" | "JPY" | "EUR";

export type AutoLevel = "excel" | "partial" | "ocr";

export type Channel = {
  id: string;
  name: string;
  short: string;
  currency: Currency;
  auto: AutoLevel;
  format: string;
  account: string;
  color: string;
  feeRate: number;
  columns?: string[];
};

export const CHANNELS: Channel[] = [
  { id: "nintendo", feeRate: 0.30, name: "Nintendo eShop", short: "NIN", currency: "JPY", auto: "excel", format: "XLSX", account: "partner-jp@konohana.co.kr", color: "#0051D5" },
  { id: "psn", feeRate: 0.30, name: "PlayStation Store", short: "PSN", currency: "USD", auto: "excel", format: "CSV", account: "dev-partner@konohana.co.kr", color: "#2B6FE3" },
  { id: "steam", feeRate: 0.30, name: "Steam", short: "STM", currency: "USD", auto: "excel", format: "CSV", account: "steamworks@konohana.co.kr", color: "#5C90EC" },
  { id: "xbox", feeRate: 0.30, name: "Xbox Store", short: "XBX", currency: "USD", auto: "partial", format: "XLSX", account: "partner-center@konohana.co.kr", color: "#8CB0F3" },
  { id: "epic", feeRate: 0.12, name: "Epic Games Store", short: "EPC", currency: "EUR", auto: "excel", format: "CSV", account: "devportal@konohana.co.kr", color: "#B6CCF8" },
  { id: "dmm", feeRate: 0.30, name: "DMM GAMES", short: "DMM", currency: "JPY", auto: "ocr", format: "이미지 정산서 (PNG)", account: "정산팀 메일 수신", color: "#16325C" },
];

export const channelById = (id: string) => CHANNELS.find((c) => c.id === id);

/* ── 표준 항목 ─────────────────────────────────────── */

export type StdField = "gameTitle" | "units" | "gross" | "currency" | "soldAt";

export const STD_FIELDS: { key: StdField; label: string; hint: string; required: boolean }[] = [
  { key: "gameTitle", label: "게임명", hint: "게임 마스터와 대조", required: true },
  { key: "units", label: "판매수량", hint: "정수", required: true },
  { key: "gross", label: "매출액", hint: "채널 정산 통화 기준", required: true },
  { key: "currency", label: "통화", hint: "미지정 시 채널 기본 통화", required: false },
  { key: "soldAt", label: "판매일", hint: "분기 귀속 판단", required: true },
];

export const SRC_COLUMNS: Record<string, string[]> = {
  nintendo: ["Title", "Units Sold", "Net Revenue", "Currency", "Sales Date", "Region Code", "Platform"],
  psn: ["Product Name", "Qty", "Net Proceeds", "Curr", "Transaction Date", "SKU", "Territory"],
  steam: ["Game", "Gross Units", "Net Revenue (USD)", "Date", "Country", "Package ID"],
  xbox: ["제품명", "판매수량", "정산금액", "판매일", "지역"],
  epic: ["Offer Title", "Units", "Developer Net Revenue", "Currency Code", "Report Date", "Offer ID", "Country"],
  dmm: ["商品名", "販売数", "売上金額", "計上月"],
};

export type Mapping = Partial<Record<StdField, string>>;

export const SEED_MAPPINGS: Record<string, Mapping> = {
  nintendo: { gameTitle: "Title", units: "Units Sold", gross: "Net Revenue", currency: "Currency", soldAt: "Sales Date" },
  psn: { gameTitle: "Product Name", units: "Qty", gross: "Net Proceeds", currency: "Curr", soldAt: "Transaction Date" },
  steam: { gameTitle: "Game", units: "Gross Units", gross: "Net Revenue (USD)", soldAt: "Date" },
  xbox: { gameTitle: "제품명", units: "판매수량", gross: "정산금액", soldAt: "판매일" },
  epic: { gameTitle: "Offer Title", units: "Units", gross: "Developer Net Revenue", currency: "Currency Code", soldAt: "Report Date" },
  dmm: { gameTitle: "商品名", units: "販売数", gross: "売上金額", soldAt: "計上月" },
};

/* ── 정산 대상(개발사) ────────────────────────────── */

export type Developer = {
  id: string;
  name: string;
  country: string;
  currency: Currency;
  templateId: string;
  contact: string;
};

export const DEVELOPERS: Developer[] = [
  { id: "d_pixel", name: "픽셀하르츠 스튜디오", country: "대한민국", currency: "KRW", templateId: "tpl_kr", contact: "정산팀 김도현" },
  { id: "d_moon", name: "스튜디오 문라이트", country: "대한민국", currency: "KRW", templateId: "tpl_kr", contact: "경영지원 박세라" },
  { id: "d_arc", name: "아크노바 게임즈", country: "대한민국", currency: "KRW", templateId: "tpl_kr", contact: "사업팀 이준호" },
  { id: "d_aozora", name: "スタジオ蒼空 (아오조라)", country: "일본", currency: "JPY", templateId: "tpl_jp", contact: "経理部 田中" },
  { id: "d_kogane", name: "コガネワークス (코가네)", country: "일본", currency: "JPY", templateId: "tpl_jp", contact: "管理部 佐々木" },
  { id: "d_yume", name: "夢の木ソフト (유메노키)", country: "일본", currency: "JPY", templateId: "tpl_jp", contact: "経理 山口" },
  { id: "d_north", name: "Northgate Interactive", country: "미국", currency: "USD", templateId: "tpl_us", contact: "Finance, M. Reyes" },
  { id: "d_redwood", name: "Redwood Pixel Labs", country: "미국", currency: "USD", templateId: "tpl_us", contact: "Accounting, J. Park" },
  { id: "d_nord", name: "Nordlicht Studios", country: "독일", currency: "EUR", templateId: "tpl_eu", contact: "Buchhaltung, K. Weber" },
];

export const devById = (id: string) => DEVELOPERS.find((d) => d.id === id);

/* ── 보고서 양식 ───────────────────────────────────── */

export type Template = {
  id: string;
  name: string;
  region: string;
  currency: Currency;
  file: string;
  columns: string[];
  note: string;
};

export const SEED_TEMPLATES: Template[] = [
  {
    id: "tpl_kr", name: "국내 개발사 표준 양식", region: "대한민국", currency: "KRW",
    file: "royalty_report_KR_v3.xlsx",
    columns: ["게임명", "판매수량", "매출액(원)", "요율", "로열티(원)", "정산분기"],
    note: "원화 단일 통화, 부가세 별도 표기",
  },
  {
    id: "tpl_jp", name: "日本開発社 標準様式", region: "일본", currency: "JPY",
    file: "royalty_report_JP_v2.xlsx",
    columns: ["タイトル", "販売数", "売上高(JPY)", "料率", "ロイヤリティ(JPY)", "対象四半期", "適用レート"],
    note: "원화 매출 → 엔화 환산액 병기, 적용 환율 표기 필수",
  },
  {
    id: "tpl_us", name: "US Developer Statement", region: "미국", currency: "USD",
    file: "royalty_statement_US_v4.xlsx",
    columns: ["Title", "Units", "Net Revenue (KRW)", "Rate", "Royalty (USD)", "Quarter", "FX Rate"],
    note: "Recoupment(선급금 차감) 잔액 컬럼 포함",
  },
  {
    id: "tpl_eu", name: "EU Developer Statement", region: "유럽", currency: "EUR",
    file: "royalty_statement_EU_v1.xlsx",
    columns: ["Title", "Units", "Net Revenue (KRW)", "Rate", "Royalty (EUR)", "Quarter", "FX Rate", "VAT"],
    note: "EUR 환산, 역외 부가세 구분 표기",
  },
];

/* ── 정산 조건 ─────────────────────────────────────── */

export type CalcType = "rate" | "unit" | "tier" | "advance";

export const CALC_TYPES: { key: CalcType; label: string; desc: string }[] = [
  { key: "rate", label: "매출 대비 비율", desc: "분기 원화 매출에 요율을 곱해 산정" },
  { key: "unit", label: "수량 기준", desc: "판매 수량 × 개당 지급 단가" },
  { key: "tier", label: "단계별 요율", desc: "매출 구간마다 다른 요율을 누진 적용" },
  { key: "advance", label: "선급금 차감", desc: "요율 산정액에서 선급금 잔액을 회수한 뒤 지급" },
];

export type Tier = { upTo: number | null; rate: number };

export type Condition = {
  type: CalcType;
  rate: number;
  unitPrice: number;
  tiers: Tier[];
  advanceTotal: number;
  recouped: number;
  minGuarantee: number;
};

export const emptyCondition: Condition = {
  type: "rate",
  rate: 0.25,
  unitPrice: 4000,
  tiers: [
    { upTo: 50_000_000, rate: 0.2 },
    { upTo: 150_000_000, rate: 0.25 },
    { upTo: null, rate: 0.3 },
  ],
  advanceTotal: 0,
  recouped: 0,
  minGuarantee: 0,
};

/* ── 게임 마스터 ───────────────────────────────────── */

export type Game = {
  id: string;
  title: string;
  titleEn: string;
  devId: string;
  platform: string;
  releasedAt: string;
  channels: string[];
  condition: Condition;
  templateId: string;
  active: boolean;
};

const c = (over: Partial<Condition>): Condition => ({ ...emptyCondition, ...over });

const RAW_GAMES: [string, string, string, string, string, string[], Condition][] = [
  ["성검전기 이터널 블레이드", "Eternal Blade Chronicle", "d_aozora", "Switch / PS5", "2024-03-14", ["nintendo", "psn", "steam", "xbox"], c({ type: "tier" })],
  ["마법소녀 루미나 스타라이트", "Lumina Starlight", "d_kogane", "Switch", "2024-07-25", ["nintendo", "steam"], c({ type: "rate", rate: 0.28 })],
  ["하늘섬 표류기", "Skyisle Drifter", "d_pixel", "Switch / PS5 / PC", "2023-11-02", ["nintendo", "psn", "steam", "epic"], c({ type: "rate", rate: 0.32 })],
  ["사쿠라 검객전", "Sakura Blade Saga", "d_aozora", "PS5", "2025-01-30", ["psn", "steam"], c({ type: "advance", rate: 0.3, advanceTotal: 40_000_000, recouped: 16_500_000 })],
  ["네오시티 런너 2087", "Neocity Runner 2087", "d_north", "PC / Xbox", "2024-09-12", ["steam", "xbox", "epic"], c({ type: "tier" })],
  ["요괴 여관 이야기", "Yokai Inn Stories", "d_yume", "Switch", "2023-06-08", ["nintendo", "dmm"], c({ type: "unit", unitPrice: 4200 })],
  ["갑주기병 아이언로어", "Ironlore Vanguard", "d_moon", "PS5 / Xbox", "2025-04-17", ["psn", "xbox", "steam"], c({ type: "rate", rate: 0.26 })],
  ["별빛 목장 다이어리", "Starlit Ranch Diary", "d_pixel", "Switch / PC", "2022-10-20", ["nintendo", "steam", "epic", "dmm"], c({ type: "rate", rate: 0.24 })],
  ["크림슨 로터스 사가", "Crimson Lotus Saga", "d_kogane", "PS5 / Switch", "2024-12-05", ["psn", "nintendo"], c({ type: "tier" })],
  ["팬텀 기어 리볼트", "Phantom Gear Revolt", "d_redwood", "PC / PS5", "2025-02-27", ["steam", "psn", "epic"], c({ type: "rate", rate: 0.3 })],
  ["은하 정거장 노바", "Nova Transit Station", "d_north", "PC", "2023-08-31", ["steam", "epic"], c({ type: "advance", rate: 0.35, advanceTotal: 25_000_000, recouped: 25_000_000 })],
  ["꼬마 마녀 미르", "Little Witch Mir", "d_yume", "Switch", "2024-05-16", ["nintendo", "dmm"], c({ type: "unit", unitPrice: 3600 })],
  ["드림 카페테리아 스토리", "Dream Cafeteria Story", "d_moon", "Switch / PC", "2023-03-09", ["nintendo", "steam"], c({ type: "rate", rate: 0.22 })],
  ["검은 숲의 늑대 기사단", "Wolfguard of Darkwood", "d_nord", "PC / PS5 / Xbox", "2024-11-21", ["steam", "psn", "xbox", "epic"], c({ type: "tier" })],
  ["코즈믹 다이버 오디세이", "Cosmic Diver Odyssey", "d_redwood", "PS5 / PC", "2025-06-12", ["psn", "steam"], c({ type: "rate", rate: 0.27 })],
  ["아이돌 스텝 스테이지", "Idol Step Stage", "d_kogane", "Switch", "2023-12-14", ["nintendo", "dmm"], c({ type: "unit", unitPrice: 5100 })],
  ["파이널 기어 브레이커", "Final Gear Breaker", "d_arc", "PS5 / Xbox", "2024-08-08", ["psn", "xbox"], c({ type: "rate", rate: 0.29 })],
  ["봉인의 탑 리버스", "Tower of Seals Reverse", "d_aozora", "Switch / PC", "2022-05-19", ["nintendo", "steam", "epic"], c({ type: "rate", rate: 0.2 })],
  ["쿠킹 아일랜드 서머", "Cooking Island Summer", "d_pixel", "Switch", "2025-05-29", ["nintendo", "dmm"], c({ type: "unit", unitPrice: 3900 })],
  ["사이버 닌자 젠키", "Cyber Ninja Zenki", "d_north", "PC / Xbox / PS5", "2024-02-15", ["steam", "xbox", "psn", "epic"], c({ type: "tier" })],
  ["눈꽃의 성 세레니아", "Serenia, Castle of Snow", "d_yume", "Switch / PS5", "2023-09-28", ["nintendo", "psn"], c({ type: "rate", rate: 0.25 })],
  ["로봇 친구 피코와 나", "Piko, My Robot Friend", "d_moon", "Switch", "2024-04-04", ["nintendo", "dmm"], c({ type: "unit", unitPrice: 3300 })],
  ["그림자 검사 카게츠", "Kagetsu the Shadow Blade", "d_aozora", "PS5 / PC", "2025-03-20", ["psn", "steam", "epic"], c({ type: "advance", rate: 0.32, advanceTotal: 60_000_000, recouped: 21_000_000 })],
  ["하이스쿨 밴드 리듬즈", "Highschool Band Rhythms", "d_arc", "Switch / PC", "2023-07-07", ["nintendo", "steam"], c({ type: "rate", rate: 0.23 })],
];

export const SEED_GAMES: Game[] = RAW_GAMES.map(([title, titleEn, devId, platform, releasedAt, channels, cond], i) => ({
  id: `g${String(i + 1).padStart(2, "0")}`,
  title,
  titleEn,
  devId,
  platform,
  releasedAt,
  channels,
  condition: cond,
  templateId: devById(devId)!.templateId,
  active: true,
}));

/* ── 분기 · 환율 ───────────────────────────────────── */

export const QUARTERS = ["2026-Q2", "2026-Q1", "2025-Q4"] as const;
export type Quarter = (typeof QUARTERS)[number];
export const CURRENT_Q: Quarter = "2026-Q2";

export const QUARTER_RANGE: Record<string, string> = {
  "2026-Q2": "2026.04.01 – 2026.06.30",
  "2026-Q1": "2026.01.01 – 2026.03.31",
  "2025-Q4": "2025.10.01 – 2025.12.31",
};

export type FxTable = Record<Currency, number>;

export const SEED_FX: Record<string, FxTable> = {
  "2026-Q2": { KRW: 1, USD: 1382.5, JPY: 9.124, EUR: 1498.2 },
  "2026-Q1": { KRW: 1, USD: 1361.8, JPY: 9.038, EUR: 1471.5 },
  "2025-Q4": { KRW: 1, USD: 1408.2, JPY: 9.256, EUR: 1512.7 },
};

export const FX_SOURCE: Record<string, string> = {
  "2026-Q2": "입금일 매매기준율 · 2026-07-15 고시",
  "2026-Q1": "입금일 매매기준율 · 2026-04-15 고시",
  "2025-Q4": "입금일 매매기준율 · 2026-01-15 고시",
};

export type OcrCell = { gameId: string; title: string; units: number; amount: number; conf: number };

export const SEED_OCR: OcrCell[] = [
  { gameId: "g06", title: "요괴 여관 이야기", units: 412, amount: 1_606_800, conf: 0.98 },
  { gameId: "g08", title: "별빛 목장 다이어리", units: 386, amount: 1_505_400, conf: 0.97 },
  { gameId: "g12", title: "꼬마 마녀 미르", units: 508, amount: 1_981_200, conf: 0.72 },
  { gameId: "g16", title: "아이돌 스텝 스테이지", units: 297, amount: 1_158_300, conf: 0.95 },
  { gameId: "g19", title: "쿠킹 아일랜드 서머", units: 641, amount: 2_499_900, conf: 0.61 },
  { gameId: "g22", title: "로봇 친구 피코와 나", units: 233, amount: 908_700, conf: 0.96 },
];

/* ── 판매 데이터 생성 (결정론적) ───────────────────── */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const UNIT_PRICE: Record<Currency, number> = { KRW: 42000, USD: 29.99, JPY: 4980, EUR: 27.99 };

export type SalesRow = {
  quarter: string;
  channelId: string;
  gameId: string;
  units: number;
  gross: number;
  currency: Currency;
};

export function salesRow(quarter: string, channelId: string, gameId: string): SalesRow | null {
  const game = SEED_GAMES.find((g) => g.id === gameId);
  const ch = channelById(channelId);
  if (!game || !ch || !game.channels.includes(channelId)) return null;
  if (channelId === "dmm" && quarter === "2026-Q2") {
    const o = SEED_OCR.find((x) => x.gameId === gameId);
    if (o) return { quarter, channelId, gameId, units: o.units, gross: o.amount, currency: "JPY" };
  }
  const h = hash(`${quarter}|${channelId}|${gameId}`);
  const base = 240 + (h % 5400);
  const boost = game.releasedAt >= "2025-01-01" ? 1.65 : 1;
  const chWeight = { nintendo: 1.35, psn: 1.15, steam: 1.5, xbox: 0.55, epic: 0.4, dmm: 0.32 }[channelId] ?? 1;
  const qWeight = quarter === "2026-Q2" ? 1 : quarter === "2026-Q1" ? 0.88 : 1.24;
  const units = Math.round(base * boost * chWeight * qWeight);
  const price = UNIT_PRICE[ch.currency];
  const gross = ch.currency === "KRW" || ch.currency === "JPY"
    ? Math.round(units * price * (0.86 + (h % 21) / 100))
    : Math.round(units * price * (0.86 + (h % 21) / 100) * 100) / 100;
  return { quarter, channelId, gameId, units, gross, currency: ch.currency };
}

export function channelRows(quarter: string, channelId: string): SalesRow[] {
  return SEED_GAMES.filter((g) => g.channels.includes(channelId))
    .map((g) => salesRow(quarter, channelId, g.id))
    .filter((r): r is SalesRow => r !== null);
}

/* ── 수집 현황 ─────────────────────────────────────── */

export type CollectStatus = "완료" | "검토필요" | "미수집";

export type Collection = {
  status: CollectStatus;
  rows: number;
  amountKRW: number;
  updatedAt: string;
  by: string;
  file: string;
  missing: number;
};

const emptyCollection = (): Collection => ({ status: "미수집", rows: 0, amountKRW: 0, updatedAt: "", by: "", file: "", missing: 0 });

export function toKRW(amount: number, cur: Currency, quarter: string) {
  return Math.round(amount * (SEED_FX[quarter]?.[cur] ?? 1));
}

export function collectionOf(quarter: string, channelId: string, status: CollectStatus, meta: Partial<Collection> = {}): Collection {
  const ch = channelById(channelId)!;
  const rows = channelRows(quarter, channelId);
  const amount = rows.reduce((s, r) => s + r.gross, 0);
  return {
    status,
    rows: rows.length,
    amountKRW: toKRW(amount, ch.currency, quarter),
    updatedAt: meta.updatedAt ?? "",
    by: meta.by ?? "",
    file: meta.file ?? "",
    missing: meta.missing ?? 0,
  };
}

function fullQuarter(quarter: string): Record<string, Collection> {
  const out: Record<string, Collection> = {};
  for (const ch of CHANNELS) out[ch.id] = collectionOf(quarter, ch.id, "완료", { updatedAt: `${quarter} 마감`, by: "정산 담당 한지우", file: `${ch.short}_${quarter}.${ch.format === "CSV" ? "csv" : "xlsx"}` });
  return out;
}

export const SEED_COLLECTIONS: Record<string, Record<string, Collection>> = {
  "2026-Q2": {
    nintendo: collectionOf("2026-Q2", "nintendo", "완료", { updatedAt: "2026-07-08 10:24", by: "한지우", file: "NIN_2026Q2_sales.xlsx" }),
    psn: collectionOf("2026-Q2", "psn", "완료", { updatedAt: "2026-07-08 11:02", by: "한지우", file: "PSN_2026Q2_netproceeds.csv" }),
    steam: collectionOf("2026-Q2", "steam", "완료", { updatedAt: "2026-07-09 09:41", by: "서민경", file: "STM_2026Q2_revenue.csv" }),
    xbox: { ...collectionOf("2026-Q2", "xbox", "검토필요", { updatedAt: "2026-07-09 14:15", by: "서민경", file: "XBX_2026Q2.xlsx" }), missing: 6 },
    epic: emptyCollection(),
    dmm: emptyCollection(),
  },
  "2026-Q1": fullQuarter("2026-Q1"),
  "2025-Q4": fullQuarter("2025-Q4"),
};

/* ── 보완 입력 대상 (Xbox) ─────────────────────────── */

export type GapRow = { gameId: string; missing: ("currency" | "devId" | "soldAt")[] };

export const SEED_GAPS: GapRow[] = [
  { gameId: "g05", missing: ["currency"] },
  { gameId: "g07", missing: ["currency", "devId"] },
  { gameId: "g14", missing: ["currency"] },
  { gameId: "g17", missing: ["devId"] },
  { gameId: "g20", missing: ["currency", "soldAt"] },
  { gameId: "g01", missing: ["soldAt"] },
];

/* ── OCR 리포트 (미디어스퀘어) ─────────────────────── */


/* ── 계정 · 권한 ───────────────────────────────────── */

export const MENUS = ["대시보드", "데이터 수집", "로열티 정산", "보고서", "기준정보", "설정"] as const;
export type Menu = (typeof MENUS)[number];

export type Account = {
  id: string;
  name: string;
  email: string;
  role: string;
  view: Menu[];
  confirm: boolean;
  lastLogin: string;
};

export const SEED_ACCOUNTS: Account[] = [
  { id: "u1", name: "한지우", email: "jw.han@konohana.co.kr", role: "정산 담당", view: [...MENUS], confirm: true, lastLogin: "2026-08-31 09:12" },
  { id: "u2", name: "서민경", email: "mk.seo@konohana.co.kr", role: "정산 담당", view: ["대시보드", "데이터 수집", "로열티 정산", "보고서", "기준정보"], confirm: false, lastLogin: "2026-08-30 17:40" },
  { id: "u3", name: "오재현", email: "jh.oh@konohana.co.kr", role: "부서장", view: [...MENUS], confirm: true, lastLogin: "2026-08-29 11:05" },
  { id: "u4", name: "정유선", email: "ys.jung@konohana.co.kr", role: "사업기획", view: ["대시보드", "보고서"], confirm: false, lastLogin: "2026-08-28 15:22" },
  { id: "u5", name: "IT팀 공용", email: "it-ops@konohana.co.kr", role: "사내 IT", view: ["대시보드", "설정"], confirm: false, lastLogin: "2026-08-21 10:03" },
];

/* ── 조정 · 상태 ───────────────────────────────────── */

export type Adjustment = { original: number; adjusted: number; reason: string; by: string; at: string };

export type SettleStatus = "작성중" | "검토중" | "확정";

export type ReportDoc = { id: string; quarter: string; devId: string; templateId: string; createdAt: string; by: string };

export const SEED_REPORTS: ReportDoc[] = DEVELOPERS.slice(0, 9).map((d, i) => ({
  id: `r_${d.id}_2026Q1`,
  quarter: "2026-Q1",
  devId: d.id,
  templateId: d.templateId,
  createdAt: `2026-04-1${i % 5} 1${i % 6}:2${i % 6}`,
  by: "한지우",
}));

export const SEED_ADJUSTMENTS: Record<string, Adjustment> = {
  "2026-Q1|g11": {
    original: 0,
    adjusted: 0,
    reason: "선급금 전액 회수 완료, 잔여 지급 없음 (2026-03 계약 부속합의)",
    by: "한지우",
    at: "2026-04-11 16:20",
  },
};


/* ── 업로드 파싱 미리보기 ──────────────────────────── */

export type PreviewLevel = "ok" | "warn" | "error";

export type PreviewRow = {
  no: number;
  cells: Record<string, string>;
  level: PreviewLevel;
  note: string;
};

const ANOMALIES: Record<string, { cells: Record<string, string>; level: PreviewLevel; note: string }[]> = {
  epic: [
    { cells: { "Offer Title": "네오시티 런너 2087 — Season Pass", Units: "128", "Developer Net Revenue": "3,225.72", "Currency Code": "EUR", "Report Date": "2026-05-22" }, level: "error", note: "게임 마스터 미등록 타이틀 (DLC) · 정산 대상 확인 필요" },
    { cells: { "Offer Title": "하늘섬 표류기", Units: "-34", "Developer Net Revenue": "-856.66", "Currency Code": "EUR", "Report Date": "2026-06-03" }, level: "warn", note: "환불 행 · 해당 게임 매출에서 차감 반영" },
    { cells: { "Offer Title": "검은 숲의 늑대 기사단", Units: "", "Developer Net Revenue": "1,904.30", "Currency Code": "EUR", "Report Date": "2026-06-11" }, level: "error", note: "필수 항목 '판매수량' 값 없음" },
    { cells: { "Offer Title": "팬텀 기어 리볼트", Units: "241", "Developer Net Revenue": "6,072.19", "Currency Code": "", "Report Date": "2026-06-18" }, level: "warn", note: "통화 열 공란 · 채널 기본 통화(EUR) 적용" },
  ],
  xbox: [
    { cells: { "제품명": "사이버 닌자 젠키", "판매수량": "319", "정산금액": "9,142.55", "판매일": "" }, level: "warn", note: "판매일 없음 · 리포트 기간(2026 Q2) 귀속 처리" },
    { cells: { "제품명": "갑주기병 아이언로어", "판매수량": "204", "정산금액": "5,838.20", "판매일": "2026-05-09" }, level: "warn", note: "통화 열 미제공 · 채널 기본 통화(USD) 적용" },
  ],
};

export function previewRows(quarter: string, channelId: string, mapping: Mapping, limit = 8): PreviewRow[] {
  const ch = channelById(channelId);
  if (!ch) return [];
  const cols = SRC_COLUMNS[channelId] ?? [];
  const base = channelRows(quarter, channelId).slice(0, limit);
  const rows: PreviewRow[] = base.map((r, i) => {
    const game = SEED_GAMES.find((g) => g.id === r.gameId)!;
    const cells: Record<string, string> = {};
    for (const col of cols) {
      if (col === mapping.gameTitle) cells[col] = game.title;
      else if (col === mapping.units) cells[col] = r.units.toLocaleString("ko-KR");
      else if (col === mapping.gross) cells[col] = r.currency === "USD" || r.currency === "EUR" ? r.gross.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(r.gross).toLocaleString("ko-KR");
      else if (col === mapping.currency) cells[col] = r.currency;
      else if (col === mapping.soldAt) cells[col] = `2026-0${4 + (i % 3)}-${String(6 + i * 2).padStart(2, "0")}`;
      else cells[col] = ["JP", "US", "KR", "DE", "FR"][i % 5];
    }
    return { no: i + 1, cells, level: "ok" as PreviewLevel, note: "" };
  });
  const extra = (ANOMALIES[channelId] ?? []).map((a, i) => ({
    no: rows.length + i + 1,
    cells: Object.fromEntries(cols.map((c) => [c, a.cells[c] ?? ""])),
    level: a.level,
    note: a.note,
  }));
  return [...rows, ...extra];
}

export const columnsOf = (ch: Channel) => ch.columns ?? SRC_COLUMNS[ch.id] ?? [];
