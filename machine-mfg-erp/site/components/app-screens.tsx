// 기계 제조사 맞춤형 관리 프로그램 — 주문·재고 화면 예시 목업

function Bar({ w, h = "h-2" }: { w: string; h?: string }) {
  return <div className={`${w} ${h} rounded-[3px] bg-line/70`} />;
}

const NAV_ITEMS = ["대시보드", "거래처 관리", "품목·단가", "주문 접수", "출고·발송", "재고", "견적서·명세서"];

const KPI = [
  { k: "오늘 접수", v: "7건" },
  { k: "발송 대기", v: "3건" },
  { k: "재고 부족 품목", v: "2건" },
  { k: "이번 달 견적", v: "41건" },
];

const ORDERS = [
  { biz: "대성기계공업", item: "베어링 세트 외 2", qty: "12", status: "출고완료" },
  { biz: "한일정밀", item: "필터 카트리지", qty: "8", status: "출고대기" },
  { biz: "신영테크", item: "구동벨트 A형", qty: "20", status: "접수" },
  { biz: "삼진기공", item: "오일씰 외 1", qty: "15", status: "출고완료" },
];

export function AppScreens() {
  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface">
        {/* 브라우저 바 */}
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">order.company.app</span>
        </div>

        <div className="flex">
          {/* 사이드바 */}
          <aside className="hidden sm:flex w-[152px] shrink-0 flex-col gap-1 border-r border-line bg-soft/60 p-3">
            {NAV_ITEMS.map((n, i) => (
              <div
                key={n}
                className={`rounded-[5px] px-2.5 py-2 text-[11px] font-medium ${
                  i === 3 ? "bg-primary text-white" : "text-muted"
                }`}
              >
                {n}
              </div>
            ))}
          </aside>

          {/* 메인 */}
          <div className="flex-1 min-w-0 p-4">
            <p className="text-sm font-bold text-ink">주문 접수</p>

            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
              {KPI.map((k) => (
                <div key={k.k} className="rounded-[5px] border border-line p-2.5">
                  <p className="text-[10px] text-muted">{k.k}</p>
                  <p className="mt-1 text-[15px] font-bold text-ink">{k.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-[5px] border border-line overflow-hidden">
              <div className="grid grid-cols-4 gap-2 bg-soft px-3 py-1.5 text-[10px] font-semibold text-muted">
                <span>거래처</span><span>품목</span><span>수량</span><span>상태</span>
              </div>
              {ORDERS.map((o, i) => (
                <div key={i} className={`grid grid-cols-4 gap-2 px-3 py-2 text-[11px] text-ink ${i !== ORDERS.length - 1 ? "border-b border-line" : ""}`}>
                  <span className="truncate">{o.biz}</span>
                  <span className="truncate text-muted">{o.item}</span>
                  <span className="text-muted">{o.qty}</span>
                  <span className={o.status === "출고완료" ? "text-primary font-medium" : "text-accent font-medium"}>{o.status}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-end gap-2">
              <Bar w="w-16" h="h-6" />
              <Bar w="w-16" h="h-6" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-3">
          <span className="rounded-full border border-line bg-white/90 px-4 py-1.5 text-[11px] font-semibold text-muted shadow-sm backdrop-blur-sm">
            화면 예시 — 실제 화면은 기획 확정 단계에서 함께 정합니다
          </span>
        </div>
      </div>
    </div>
  );
}
