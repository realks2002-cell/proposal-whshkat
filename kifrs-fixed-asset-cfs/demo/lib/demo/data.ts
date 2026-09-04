export type Currency = "USD" | "TWD" | "CNY" | "SGD" | "JPY" | "CZK";
export type AssetClass = "building" | "machinery" | "vehicle" | "fixture" | "software" | "rights";
export type CloseState = "closed" | "open" | "pending";

export const CLASS_LABEL: Record<AssetClass, string> = {
  building: "건물·구축물", machinery: "기계장치", vehicle: "차량운반구",
  fixture: "비품·집기", software: "소프트웨어", rights: "산업재산권",
};
export const INTANGIBLE: AssetClass[] = ["software", "rights"];

export type Corp = {
  code: string; name: string; nameEn: string; country: string;
  ccy: Currency; fyEnd: string; rateEnd: number; rateAvg: number;
  usefulLife: Record<AssetClass, number>;
  residualRate: number;
  startRule: "acq" | "next";
};

const life = (b: number, m: number, v: number, f: number, s: number, r: number): Record<AssetClass, number> =>
  ({ building: b, machinery: m, vehicle: v, fixture: f, software: s, rights: r });

export const CORPS: Corp[] = [
  { code: "US-01", name: "미국법인", nameEn: "US Corp",       country: "United States", ccy: "USD", fyEnd: "12-31", rateEnd: 1386.5, rateAvg: 1372.4, usefulLife: life(40, 10, 5, 5, 5, 10), residualRate: 0,    startRule: "acq"  },
  { code: "US-02", name: "미국판매법인", nameEn: "US Sales",  country: "United States", ccy: "USD", fyEnd: "12-31", rateEnd: 1386.5, rateAvg: 1372.4, usefulLife: life(40, 8, 5, 4, 3, 10),  residualRate: 0,    startRule: "next" },
  { code: "TW-01", name: "대만법인", nameEn: "Taiwan Corp",   country: "Taiwan",        ccy: "TWD", fyEnd: "12-31", rateEnd: 42.85, rateAvg: 42.31,  usefulLife: life(35, 8, 5, 5, 5, 8),   residualRate: 0.05, startRule: "acq"  },
  { code: "TW-02", name: "대만생산법인", nameEn: "Taiwan Mfg", country: "Taiwan",       ccy: "TWD", fyEnd: "12-31", rateEnd: 42.85, rateAvg: 42.31,  usefulLife: life(30, 7, 5, 4, 5, 8),   residualRate: 0.05, startRule: "next" },
  { code: "CN-01", name: "상해법인", nameEn: "Shanghai Corp", country: "China",         ccy: "CNY", fyEnd: "12-31", rateEnd: 194.2, rateAvg: 191.8,  usefulLife: life(20, 10, 4, 5, 3, 10), residualRate: 0.05, startRule: "next" },
  { code: "CN-02", name: "심천법인", nameEn: "Shenzhen Corp", country: "China",         ccy: "CNY", fyEnd: "12-31", rateEnd: 194.2, rateAvg: 191.8,  usefulLife: life(20, 10, 4, 5, 3, 10), residualRate: 0.05, startRule: "next" },
  { code: "CN-03", name: "청도생산법인", nameEn: "Qingdao Mfg", country: "China",       ccy: "CNY", fyEnd: "12-31", rateEnd: 194.2, rateAvg: 191.8,  usefulLife: life(20, 8, 4, 5, 3, 10),  residualRate: 0.05, startRule: "acq"  },
  { code: "SG-01", name: "싱가포르법인", nameEn: "Singapore Corp", country: "Singapore",ccy: "SGD", fyEnd: "12-31", rateEnd: 1074.3, rateAvg: 1061.9, usefulLife: life(50, 10, 5, 5, 5, 10), residualRate: 0,   startRule: "acq"  },
  { code: "SG-02", name: "싱가포르물류법인", nameEn: "SG Logistics", country: "Singapore", ccy: "SGD", fyEnd: "12-31", rateEnd: 1074.3, rateAvg: 1061.9, usefulLife: life(50, 12, 6, 5, 5, 10), residualRate: 0, startRule: "next" },
  { code: "JP-01", name: "일본법인", nameEn: "Japan Corp",    country: "Japan",         ccy: "JPY", fyEnd: "03-31", rateEnd: 9.42,  rateAvg: 9.18,   usefulLife: life(38, 9, 6, 5, 5, 8),   residualRate: 0.1,  startRule: "next" },
  { code: "JP-02", name: "오사카지점법인", nameEn: "Osaka Corp", country: "Japan",      ccy: "JPY", fyEnd: "03-31", rateEnd: 9.42,  rateAvg: 9.18,   usefulLife: life(38, 9, 6, 5, 5, 8),   residualRate: 0.1,  startRule: "next" },
  { code: "CZ-01", name: "체코법인", nameEn: "Czech Corp",    country: "Czechia",       ccy: "CZK", fyEnd: "12-31", rateEnd: 61.74, rateAvg: 60.92,  usefulLife: life(30, 10, 5, 4, 3, 10), residualRate: 0,   startRule: "acq"  },
  { code: "CZ-02", name: "체코생산법인", nameEn: "Czech Mfg", country: "Czechia",       ccy: "CZK", fyEnd: "12-31", rateEnd: 61.74, rateAvg: 60.92,  usefulLife: life(30, 8, 5, 4, 3, 10),  residualRate: 0,   startRule: "next" },
  { code: "CZ-03", name: "브르노연구법인", nameEn: "Brno R&D", country: "Czechia",      ccy: "CZK", fyEnd: "12-31", rateEnd: 61.74, rateAvg: 60.92,  usefulLife: life(30, 8, 5, 4, 3, 10),  residualRate: 0,   startRule: "acq"  },
];

export const CCY_DECIMALS: Record<Currency, number> = { USD: 2, TWD: 2, CNY: 2, SGD: 2, JPY: 0, CZK: 2 };

export type Asset = {
  id: string; no: string; corp: string; cls: AssetClass;
  name: string; acqDate: string; cost: number; life: number;
  residual: number; dept: string;
  disposed?: { date: string; proceeds: number };
};

const NAMES: Record<AssetClass, string[]> = {
  building: ["본사 사옥", "제2공장 건물", "물류창고", "연구동", "주차타워"],
  machinery: ["CNC 가공기", "사출성형기 200T", "자동 검사설비", "레이저 커팅기", "컨베이어 라인", "항온항습기", "표면처리 설비", "포장 자동화기"],
  vehicle: ["업무용 승용차", "지게차 3T", "배송 트럭", "통근 버스"],
  fixture: ["사무용 가구 세트", "회의실 AV 시스템", "서버랙", "노트북 20대", "복합기", "실험대", "냉장 쇼케이스"],
  software: ["ERP 라이선스", "CAD 라이선스", "PLM 시스템", "보안 솔루션", "MES 패키지"],
  rights: ["특허권 A", "상표권 B", "실용신안권 C", "디자인권 D"],
};

const DEPTS = ["경영지원", "생산1팀", "생산2팀", "품질보증", "연구개발", "영업", "물류"];

// 결정론적 난수
function rng(seed: number) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

const BASE_COST: Record<AssetClass, [number, number]> = {
  building: [800_000, 4_500_000], machinery: [60_000, 480_000], vehicle: [25_000, 90_000],
  fixture: [4_000, 40_000], software: [12_000, 150_000], rights: [20_000, 120_000],
};
const CCY_MULT: Record<Currency, number> = { USD: 1, TWD: 32, CNY: 7.2, SGD: 1.35, JPY: 150, CZK: 23 };

export const ASSETS: Asset[] = (() => {
  const out: Asset[] = [];
  const r = rng(20260630);
  CORPS.forEach((c, ci) => {
    const n = 34 + Math.floor(r() * 18);
    for (let i = 0; i < n; i++) {
      const classes: AssetClass[] = ["building", "machinery", "machinery", "machinery", "vehicle", "fixture", "fixture", "software", "rights"];
      const cls = classes[Math.floor(r() * classes.length)];
      const [lo, hi] = BASE_COST[cls];
      const mult = CCY_MULT[c.ccy];
      const raw = (lo + r() * (hi - lo)) * mult;
      const dec = CCY_DECIMALS[c.ccy];
      const cost = dec === 0 ? Math.round(raw / 1000) * 1000 : Math.round(raw / 100) * 100;
      let y = 2018 + Math.floor(r() * 9);
      let m = 1 + Math.floor(r() * 12);
      if (y >= 2026) { y = 2026; m = 1 + Math.floor(r() * 6); }
      const life = c.usefulLife[cls];
      const nm = NAMES[cls][Math.floor(r() * NAMES[cls].length)];
      const a: Asset = {
        id: `${c.code}-${String(i + 1).padStart(3, "0")}`,
        no: `${c.code}-${cls.slice(0, 2).toUpperCase()}-${String(i + 1).padStart(4, "0")}`,
        corp: c.code, cls, name: `${nm}`,
        acqDate: `${y}-${String(m).padStart(2, "0")}-${String(1 + Math.floor(r() * 27)).padStart(2, "0")}`,
        cost, life, residual: Math.round(cost * c.residualRate),
        dept: DEPTS[Math.floor(r() * DEPTS.length)],
      };
      if (r() < 0.07 && y < 2024) {
        const dy = 2026, dm = 1 + Math.floor(r() * 6);
        a.disposed = { date: `${dy}-${String(dm).padStart(2, "0")}-15`, proceeds: Math.round(cost * (0.1 + r() * 0.35)) };
      }
      out.push(a);
    }
    void ci;
  });
  return out;
})();

export const PERIODS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"];
export const CURRENT = "2026-06";

// 미마감 2개 법인 (연결결산 배너용)
export const UNCLOSED = ["CZ-03", "JP-02"];
