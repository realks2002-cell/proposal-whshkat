export type Role = "viewer" | "site" | "admin";
export type SiteKind = "일반현장" | "하이테크";

export const CURRENT_YEAR = 2026;
export const CURRENT_MONTH = 8;
export const MY_SITE = "PT-HT2";
export const YEARS = [2024, 2025, 2026] as const;

export const ROLE_LABEL: Record<Role, string> = {
  viewer: "열람 임직원",
  site: "현장 입력자",
  admin: "관리자",
};

export const ROLE_USER: Record<Role, string> = {
  viewer: "정○○ 대리",
  site: "김○○ 안전관리자",
  admin: "박○○ 안전보건팀장",
};

export type Site = {
  code: string;
  name: string;
  kind: SiteKind;
  active: boolean;
};

export const SITES: Site[] = [
  { code: "PT-HT2", name: "평택 하이테크 2현장", kind: "하이테크", active: true },
  { code: "PT-HT3", name: "평택 하이테크 3현장", kind: "하이테크", active: true },
  { code: "HS-SEMI4", name: "화성 반도체 P4현장", kind: "하이테크", active: true },
  { code: "IC-CR1", name: "이천 클린룸 증설현장", kind: "하이테크", active: true },
  { code: "CJ-MEM2", name: "청주 메모리 2공장", kind: "하이테크", active: true },
  { code: "AS-DP5", name: "아산 디스플레이 A5현장", kind: "하이테크", active: true },
  { code: "PJ-DP10", name: "파주 디스플레이 P10현장", kind: "하이테크", active: true },
  { code: "OC-BAT3", name: "오창 2차전지 3공장", kind: "하이테크", active: true },
  { code: "SS-EM1", name: "서산 전자소재 신축현장", kind: "하이테크", active: true },
  { code: "GM-CR2", name: "구미 전자 클린룸현장", kind: "하이테크", active: true },
  { code: "CA-PKG1", name: "천안 패키징 신축현장", kind: "하이테크", active: true },
  { code: "YI-CL1", name: "용인 반도체 클러스터 1공구", kind: "하이테크", active: true },
  { code: "US-REF", name: "울산 정유 플랜트", kind: "일반현장", active: true },
  { code: "YS-PC3", name: "여수 석유화학 3공구", kind: "일반현장", active: true },
  { code: "DS-TA", name: "대산 석유화학 정기보수현장", kind: "일반현장", active: true },
  { code: "GY-BF4", name: "광양 제철 4고로현장", kind: "일반현장", active: true },
  { code: "PH-STL", name: "포항 제강 합리화현장", kind: "일반현장", active: true },
  { code: "IN-LOG", name: "인천 물류센터 신축현장", kind: "일반현장", active: true },
  { code: "GP-LOG2", name: "김포 물류센터 2공구", kind: "일반현장", active: true },
  { code: "BS-PORT", name: "부산 신항 배후단지 현장", kind: "일반현장", active: true },
  { code: "SH-IND3", name: "시흥 산업단지 3공구", kind: "일반현장", active: true },
  { code: "BW-IND", name: "반월 산업단지 개보수현장", kind: "일반현장", active: true },
  { code: "CW-MCH", name: "창원 기계 플랜트현장", kind: "일반현장", active: true },
  { code: "GS-WND", name: "군산 풍력 기자재현장", kind: "일반현장", active: true },
  { code: "SC-PWR", name: "삼척 발전 정비현장", kind: "일반현장", active: true },
  { code: "DJ-PWR", name: "당진 화력 개선현장", kind: "일반현장", active: true },
  { code: "SJ-IDC", name: "세종 데이터센터 신축현장", kind: "일반현장", active: true },
  { code: "HN-IDC2", name: "하남 데이터센터 2현장", kind: "일반현장", active: true },
  { code: "DG-RAIL", name: "대구 도시철도 4공구", kind: "일반현장", active: true },
  { code: "NY-RES", name: "남양주 주거복합 신축현장", kind: "일반현장", active: false },
];

export const IRR_TYPES = ["설비·기계", "작업방법", "정리정돈", "개인보호구", "고소작업", "화기·전기"] as const;
export const GRADES = ["상", "중", "하"] as const;
export const ACTION_STATUS = ["조치완료", "조치중", "미조치"] as const;
export const SUGGEST_STATUS = ["접수", "검토중", "채택", "미채택"] as const;
export const WORKSTOP_STATUS = ["접수", "조치중", "해제완료"] as const;
export const ALERT_LEVELS = ["관심", "주의", "경계", "심각"] as const;

export type Alias = {
  id: string;
  raw: string;
  code: string;
  source: "기준정보" | "업로드 등록" | "수동 등록";
  createdAt: string;
};

export const SEED_ALIASES: Alias[] = [
  { id: "al-1", raw: "여수 석화 3공구", code: "YS-PC3", source: "기준정보", createdAt: "2024-03-11" },
  { id: "al-2", raw: "P4 현장", code: "HS-SEMI4", source: "기준정보", createdAt: "2024-05-02" },
  { id: "al-3", raw: "이천클린룸", code: "IC-CR1", source: "기준정보", createdAt: "2024-07-19" },
  { id: "al-4", raw: "울산정유(SK)", code: "US-REF", source: "기준정보", createdAt: "2025-01-08" },
  { id: "al-5", raw: "오창 배터리 3공장", code: "OC-BAT3", source: "수동 등록", createdAt: "2025-04-22" },
  { id: "al-6", raw: "포항제강 합리화", code: "PH-STL", source: "기준정보", createdAt: "2025-06-30" },
];

export const SEED_UNMAPPED: string[] = ["삼척 발전 O/H 현장", "당진 #3 보일러 현장"];

export type MonthlyRecord = {
  siteCode: string;
  year: number;
  month: number;
  inspections: number;
  irrational: number;
  byType: Record<string, number>;
  byGrade: Record<string, number>;
  targetRate: number;
  workStopReceived: number;
  workStopReleased: number;
  eduTarget: number;
  eduDone: number;
  suggestions: number;
  suggestionsAdopted: number;
  alerts: number;
};

export type BatchDelta = {
  irrational: number;
  byType: Record<string, number>;
  byGrade: Record<string, number>;
};

export type Batch = {
  id: string;
  siteCode: string;
  year: number;
  month: number;
  fileName: string;
  uploadedAt: string;
  uploadedBy: string;
  total: number;
  ok: number;
  err: number;
  status: "반영됨" | "대체됨";
  delta: BatchDelta;
};

export type EntryKind = "irrational" | "suggestion" | "alert" | "workstop";

export const ENTRY_LABEL: Record<EntryKind, string> = {
  irrational: "불합리 발생",
  suggestion: "개선제안",
  alert: "자체위험경보",
  workstop: "작업중지 접수",
};

export type Entry = {
  id: string;
  kind: EntryKind;
  siteCode: string;
  date: string;
  type: string;
  grade: string;
  title: string;
  status: string;
  owner: string;
  count: number;
  photos: string[];
  createdBy: string;
};

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const TYPE_WEIGHT = [0.26, 0.22, 0.17, 0.15, 0.11, 0.09];
const GRADE_WEIGHT = [0.14, 0.42, 0.44];

function spread(total: number, weights: number[], keys: readonly string[], r: () => number) {
  const out: Record<string, number> = {};
  let left = total;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) {
      out[k] = left;
      return;
    }
    const v = Math.max(0, Math.round(total * weights[i] * (0.78 + r() * 0.44)));
    const take = Math.min(v, left);
    out[k] = take;
    left -= take;
  });
  return out;
}

function monthList() {
  const out: Array<{ year: number; month: number }> = [];
  for (const y of YEARS) {
    const last = y === CURRENT_YEAR ? CURRENT_MONTH : 12;
    for (let m = 1; m <= last; m++) out.push({ year: y, month: m });
  }
  return out;
}

export function buildRecords(): MonthlyRecord[] {
  const out: MonthlyRecord[] = [];
  const months = monthList();
  SITES.forEach((site, si) => {
    const big = site.kind === "하이테크";
    months.forEach(({ year, month }) => {
      const r = rng(si * 7919 + year * 131 + month * 17);
      const partial = year === CURRENT_YEAR && month === CURRENT_MONTH;
      const scale = partial ? 0.58 : 1;
      const maturity = 1 - (year - 2024) * 0.06 - month * 0.004;
      const base = big ? 520 + Math.round(r() * 380) : 190 + Math.round(r() * 260);
      const inspections = Math.round(base * scale);
      const rate = (big ? 2.4 : 3.1) * maturity * (0.72 + r() * 0.62);
      const irrational = Math.max(1, Math.round((inspections * rate) / 100));
      const eduTarget = Math.round((big ? 210 : 96) * (0.8 + r() * 0.5));
      const eduDone = Math.round(eduTarget * Math.min(0.995, 0.72 + (year - 2024) * 0.06 + r() * 0.2));
      const suggestions = Math.round((big ? 22 : 12) * (0.6 + r() * 0.9) * scale);
      const suggestionsAdopted = Math.round(suggestions * (0.32 + r() * 0.3));
      const workStopReceived = Math.round((big ? 4 : 2) * (0.3 + r() * 1.6) * scale);
      const workStopReleased = Math.max(0, workStopReceived - (r() > 0.72 ? 1 : 0));
      out.push({
        siteCode: site.code,
        year,
        month,
        inspections,
        irrational,
        byType: spread(irrational, TYPE_WEIGHT, IRR_TYPES, r),
        byGrade: spread(irrational, GRADE_WEIGHT, GRADES, r),
        targetRate: big ? 2.2 : 2.8,
        workStopReceived,
        workStopReleased,
        eduTarget,
        eduDone,
        suggestions,
        suggestionsAdopted,
        alerts: Math.round((big ? 3 : 2) * (0.2 + r() * 1.7) * scale),
      });
    });
  });
  return out;
}

const SEED_BATCH_SITES: Array<[string, number, number, string]> = [
  ["PT-HT2", 24, 24, "평택HT2_불합리대장_2607.xlsx"],
  ["HS-SEMI4", 31, 29, "화성P4_불합리_202607.xlsx"],
  ["US-REF", 18, 18, "울산정유_7월_불합리.xlsx"],
  ["YS-PC3", 22, 20, "여수3공구_불합리대장_7월.xlsx"],
  ["CJ-MEM2", 27, 26, "청주메모리2_2026-07.xlsx"],
  ["GY-BF4", 15, 14, "광양4고로_불합리_0731.xlsx"],
];

export function buildBatches(): Batch[] {
  return SEED_BATCH_SITES.map(([code, total, ok, fileName], i) => {
    const r = rng(4111 + i * 313);
    return {
      id: `b-seed-${i}`,
      siteCode: code,
      year: 2026,
      month: 7,
      fileName,
      uploadedAt: `2026-08-${String((i % 5) + 1).padStart(2, "0")} ${String(9 + (i % 4)).padStart(2, "0")}:${String((10 + i * 7) % 60).padStart(2, "0")}`,
      uploadedBy: i % 3 === 0 ? "김○○ 안전관리자" : i % 3 === 1 ? "이○○ 안전기사" : "최○○ 공무담당",
      total,
      ok,
      err: total - ok,
      status: "반영됨" as const,
      delta: {
        irrational: ok,
        byType: spread(ok, TYPE_WEIGHT, IRR_TYPES, r),
        byGrade: spread(ok, GRADE_WEIGHT, GRADES, r),
      },
    };
  });
}

const ENTRY_SEED: Array<[EntryKind, string, string, string, string, string, string]> = [
  ["irrational", "PT-HT2", "2026-08-18", "고소작업", "상", "3층 개구부 안전난간 미설치 구간 확인", "조치중"],
  ["irrational", "PT-HT2", "2026-08-14", "개인보호구", "중", "용접 작업자 차광보안면 미착용", "조치완료"],
  ["irrational", "HS-SEMI4", "2026-08-17", "설비·기계", "중", "이동식 크레인 아웃트리거 받침목 미설치", "조치중"],
  ["irrational", "US-REF", "2026-08-12", "화기·전기", "상", "배관 절단부 인근 가연물 미제거", "조치완료"],
  ["suggestion", "PT-HT2", "2026-08-11", "작업방법", "중", "클린룸 자재 반입동선 일방통행 전환 제안", "채택"],
  ["suggestion", "PT-HT2", "2026-08-05", "정리정돈", "하", "층별 폐자재 집하장 색상 구획 표준화", "검토중"],
  ["suggestion", "CJ-MEM2", "2026-08-08", "설비·기계", "중", "고소작업대 일일점검표 QR 전자화", "채택"],
  ["alert", "PT-HT2", "2026-08-16", "고소작업", "경계", "집중호우 예보에 따른 외부 비계 작업 경보", "발행"],
  ["alert", "YS-PC3", "2026-08-09", "화기·전기", "주의", "폭염 특보 연계 화기작업 시간 제한 경보", "발행"],
  ["workstop", "PT-HT2", "2026-08-19", "고소작업", "상", "12구역 비계 연결부 결속 불량 — 작업중지 요청", "조치중"],
  ["workstop", "GY-BF4", "2026-08-13", "설비·기계", "중", "대차 레일 이물 협착 위험 — 작업중지 접수", "해제완료"],
];

export function buildEntries(): Entry[] {
  return ENTRY_SEED.map(([kind, siteCode, date, type, grade, title, status], i) => ({
    id: `e-seed-${i}`,
    kind,
    siteCode,
    date,
    type,
    grade,
    title,
    status,
    owner: i % 3 === 0 ? "김○○ 안전관리자" : i % 3 === 1 ? "이○○ 안전기사" : "한○○ 공사팀장",
    count: 1,
    photos: kind === "workstop" ? [`작업중지_현장사진_${i + 1}.jpg`] : [],
    createdBy: "김○○ 안전관리자",
  }));
}
