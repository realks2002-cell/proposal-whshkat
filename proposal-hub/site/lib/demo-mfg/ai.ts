export type AiChart =
  | { type: "bar"; unit: string; items: { label: string; value: number; sub?: string }[] }
  | { type: "line"; unit: string; labels: string[]; series: { name: string; values: number[]; color: string }[] }
  | { type: "donut"; unit: string; items: { label: string; value: number; color: string }[] };

export const suggestedQuestions = [
  "이번 달 원가가 가장 많이 오른 자재는?",
  "광중계기 PRU의 MC 상승 원인은?",
  "최근 1년간 단가가 가장 많이 상승한 자재는?",
  "구매 금액이 가장 큰 공급사는?",
  "모델별 월별 실행 MC 알려줘",
];

export const charts: Record<string, AiChart> = {
  "material-rise": {
    type: "bar",
    unit: "표준단가 대비 상승률 (%)",
    items: [
      { label: "메인 PCB 8층 FR-4", value: 16.3, sub: "41,800 → 48,600" },
      { label: "RF 파워앰프 PA-20W", value: 15.2, sub: "184,000 → 212,000" },
      { label: "광트랜시버 SFP+ 10G", value: 15.1, sub: "62,400 → 71,800" },
      { label: "알루미늄 방열 하우징", value: 11.5, sub: "58,200 → 64,900" },
      { label: "LNA 저잡음 증폭기", value: 10.8, sub: "47,300 → 52,400" },
    ],
  },
  "mc-factors": {
    type: "donut",
    unit: "MC 차액 요인 분해 (원)",
    items: [
      { label: "단가 상승", value: 26840000, color: "#447D9B" },
      { label: "환율·원자재", value: 12360000, color: "#FE7743" },
      { label: "공급업체 변경", value: 5180000, color: "#273F4F" },
      { label: "BOM 변경", value: 2440000, color: "#9CB8C8" },
    ],
  },
  "price-index": {
    type: "line",
    unit: "단가 지수 (2025.08 = 100)",
    labels: ["25.08", "25.10", "25.12", "26.02", "26.04", "26.06", "26.08"],
    series: [
      { name: "메인 PCB 8층 FR-4", values: [100, 103, 114.7, 116.2, 119.5, 121.8, 123.4], color: "#447D9B" },
      { name: "광트랜시버 SFP+ 10G", values: [100, 104.2, 112.4, 113.1, 116.8, 118.9, 121.9], color: "#FE7743" },
      { name: "RF 파워앰프 PA-20W", values: [100, 108.5, 111.9, 113.4, 116.5, 118.2, 120.5], color: "#273F4F" },
      { name: "LNA 저잡음 증폭기", values: [100, 101.2, 104.8, 108.6, 110.4, 112.1, 116.2], color: "#9CB8C8" },
    ],
  },
  "supplier-amount": {
    type: "bar",
    unit: "2026년 누적 구매금액 (백만원)",
    items: [
      { label: "한신전자(주)", value: 3184, sub: "RF 모듈 · 안테나" },
      { label: "대성알엔에프", value: 2418, sub: "필터 · 듀플렉서" },
      { label: "광진옵틱스", value: 1962, sub: "광부품" },
      { label: "신흥정밀", value: 1484, sub: "기구 · 방열" },
      { label: "코리아마이크로웨이브", value: 1208, sub: "RF 모듈" },
    ],
  },
  "model-mc-trend": {
    type: "line",
    unit: "실행 MC 지수 (2026.03 = 100)",
    labels: ["26.03", "26.04", "26.05", "26.06", "26.07", "26.08"],
    series: [
      { name: "RRH-3600", values: [100, 101.6, 102.8, 103.9, 104.6, 105.2], color: "#447D9B" },
      { name: "DU-3500", values: [100, 101.6, 102.8, 103.8, 104.6, 105.4], color: "#FE7743" },
      { name: "PRU-2600", values: [100, 101.2, 102.1, 102.9, 103.7, 104.4], color: "#273F4F" },
      { name: "IBS-800", values: [100, 101.0, 102.1, 102.9, 103.4, 103.8], color: "#9CB8C8" },
      { name: "MRU-1800", values: [100, 101.1, 102.0, 102.7, 103.2, 103.5], color: "#C7D4DC" },
    ],
  },
  "stock-shortage": {
    type: "bar",
    unit: "안전재고 대비 부족 수량 (EA)",
    items: [
      { label: "N-type RF 커넥터", value: 5400, sub: "가용 3,600 / 안전 9,000" },
      { label: "LNA 저잡음 증폭기", value: 2560, sub: "가용 40 / 안전 2,600" },
      { label: "광트랜시버 SFP+ 10G", value: 1380, sub: "가용 220 / 안전 1,600" },
      { label: "메인 PCB 8층 FR-4", value: 1360, sub: "가용 840 / 안전 2,200" },
      { label: "알루미늄 방열 하우징", value: 1240, sub: "가용 260 / 안전 1,500" },
    ],
  },
  "purchase-trend": {
    type: "line",
    unit: "월별 구매금액 (백만원)",
    labels: ["26.03", "26.04", "26.05", "26.06", "26.07", "26.08"],
    series: [
      {
        name: "구매금액",
        values: [1118, 1203, 1147, 1274, 1186, 1284],
        color: "#447D9B",
      },
    ],
  },
};

export const chartIds = Object.keys(charts);
