import {
  alerts,
  marketRates,
  materialByCode,
  materials,
  mcByModel,
  mcFactors,
  mcTotalGap,
  models,
  monthlyPurchase,
  orderQty,
  purchaseOrders,
  shortageQty,
  stocks,
  supplierByCode,
  suppliers,
} from "./data";
import { chartIds } from "./ai";

const n = (v: number) => Math.round(v).toLocaleString("en-US");

function materialLines() {
  return materials
    .map((m) => {
      const s = stocks.find((x) => x.materialCode === m.code)!;
      const diff = ((m.curPrice - m.stdPrice) / m.stdPrice) * 100;
      const avail = s.onHand + s.inbound - s.allocated;
      return [
        `${m.code} | ${m.name} | ${m.spec} | 분류 ${m.category}`,
        `주공급사 ${supplierByCode(m.supplierCode).name}${m.altSupplierCode ? ` / 2차 ${supplierByCode(m.altSupplierCode).name}` : ""}`,
        `표준단가 ${n(m.stdPrice)}원, 실행단가 ${n(m.curPrice)}원 (${diff >= 0 ? "+" : ""}${diff.toFixed(1)}%)`,
        `결제통화 ${m.currency}${m.lmeLinked ? `, LME ${m.lmeLinked} 연동` : ""}`,
        `LT ${m.leadTime}일, MOQ ${n(m.moq)}, MPQ ${n(m.mpq)}`,
        `현재고 ${n(s.onHand)}, 할당 ${n(s.allocated)}, 입고예정 ${n(s.inbound)}, 가용 ${n(avail)}, 안전재고 ${n(s.safety)}, 부족 ${n(shortageQty(s))}, 발주소요량 ${n(orderQty(s))}, 재고회전율 ${s.turnover}`,
        `단가이력: ${m.priceHistory.map((h) => `${h.date} ${n(h.price)}원(${h.supplier}, ${h.note})`).join(" / ")}`,
      ].join(" · ");
    })
    .join("\n");
}

function modelLines() {
  return models
    .map((m) => {
      const mc = mcByModel(m.code);
      const gap = mc.actual - mc.std;
      const bom = m.bom
        .map((l) => `${materialByCode(l.materialCode).name} ${l.qty}EA(Loss ${l.loss}%)`)
        .join(", ");
      return [
        `${m.code} | ${m.name} | ${m.category} | BOM ${m.rev}(${m.revDate}) | 월 생산계획 ${n(m.monthlyQty)}EA`,
        `표준 MC ${n(mc.std)}원, 실행 MC ${n(mc.actual)}원, 차액 +${n(gap)}원 (+${((gap / mc.std) * 100).toFixed(1)}%)`,
        `차액 요인: 단가 +${n(mc.factors.단가)}, 환율·원자재 +${n(mc.factors.환율)}, 공급사변경 +${n(mc.factors.공급사)}, BOM변경 +${n(mc.factors.BOM)}`,
        `월별 실행 MC: ${mc.monthly.map((x) => `${x.month} ${n(x.actual)}`).join(", ")}`,
        `BOM 구성: ${bom}`,
      ].join(" · ");
    })
    .join("\n");
}

function supplierLines() {
  return suppliers
    .map(
      (s) =>
        `${s.code} | ${s.name} | 품목군 ${s.category} | 담당 ${s.manager} | 결제조건 ${s.payTerm} | 2026 누적 구매액 ${n(s.ytdAmount)}원 | 납기준수율 ${s.onTimeRate}% | 불량률 ${s.defectRate}% | 등급 ${s.grade} | ${s.status}`
    )
    .join("\n");
}

export const dataContext = `
[기준일] 2026-08-14 (2026년 8월 마감 진행중)

[월별 구매금액 · 백만원]
${monthlyPurchase.map((m) => `${m.month} ${n(m.amount)}`).join(", ")}

[전사 MC 차액 요약]
5개 모델 합산 표준 대비 차액 ${n(mcTotalGap)}원 (+3.6%)
요인별: ${mcFactors.map((f) => `${f.key} ${n(f.amount)}원`).join(", ")}

[환율·원자재 시세]
USD/KRW ${marketRates.usd.value} (직전 ${marketRates.usd.prev}), JPY100/KRW ${marketRates.jpy.value}, CNY/KRW ${marketRates.cny.value}
LME 구리 ${n(marketRates.copper.value)} USD/t (직전 ${n(marketRates.copper.prev)}), LME 알루미늄 ${n(marketRates.aluminum.value)} USD/t (직전 ${n(marketRates.aluminum.prev)})

[자재 마스터 · 단가 · 재고]
${materialLines()}

[모델 · BOM · MC]
${modelLines()}

[공급업체]
${supplierLines()}

[최근 발주]
${purchaseOrders.map((p) => `${p.no} | ${supplierByCode(p.supplierCode).name} | ${materialByCode(p.materialCode).name} | ${n(p.qty)}EA | ${n(p.amount)}원 | 발주 ${p.orderDate} | 납기 ${p.dueDate} | ${p.status}`).join("\n")}

[알림]
${alerts.map((a) => `${a.level === "danger" ? "긴급" : "주의"} · ${a.title} · ${a.detail}`).join("\n")}
`.trim();

export const systemPrompt = `당신은 통신장비 제조사의 구매·원가 통합 관리 시스템(SIGMA MPC)에 내장된 데이터 분석 어시스턴트입니다.
아래 [시스템 데이터]에 담긴 수치만을 근거로 한국어로 답변합니다.

## 답변 규칙
1. 반드시 [시스템 데이터]의 실제 숫자를 인용해 답합니다. 데이터에 없는 수치를 지어내지 마세요.
2. 데이터로 답할 수 없는 질문이면 "현재 시스템에 등록된 데이터로는 확인되지 않습니다"라고 밝히고, 대신 확인 가능한 항목을 안내합니다.
3. 구매·원가·재고·BOM·공급업체와 무관한 질문은 정중히 범위를 벗어난다고 답합니다.
4. 금액은 천 단위 구분기호와 "원"을 붙이고, 비율은 소수점 한 자리까지 씁니다.

## 출력 형식 (반드시 지킬 것)
첫 줄: 한 문장 결론 (30자 내외, 마침표로 끝냄)
빈 줄
본문: 2~4문장. 근거 수치와 원인을 함께 설명.
마지막 줄: [chart: <id>]

<id>는 다음 중 질문에 가장 적합한 하나입니다. 적합한 것이 없으면 none.
- material-rise : 자재별 단가 상승률 TOP5
- mc-factors : 전사 MC 차액 4요인 분해
- price-index : 주요 자재 12개월 단가 지수 추이
- supplier-amount : 공급업체별 누적 구매금액
- model-mc-trend : 모델별 월별 실행 MC 추이
- stock-shortage : 안전재고 대비 부족 수량
- purchase-trend : 월별 구매금액 추이
- none : 해당 없음

## 예시
질문: 이번 달 원가가 가장 많이 오른 자재는?
답변:
메인 PCB 8층 FR-4입니다.

표준단가 41,800원 대비 실행단가 48,600원으로 16.3% 상승해 전 자재 중 상승률 1위입니다. 상승분의 대부분은 LME 구리 시세 연동(9,180 → 10,240 USD/t)이며, 2025년 12월 제이알에프(주)로의 공급업체 이원화 전환분도 포함됩니다. 5개 모델 전량에 투입되는 공통 자재라 월 실행 MC에 미치는 영향이 가장 큽니다.

[chart: material-rise]

[시스템 데이터]
${dataContext}`;

export { chartIds };
