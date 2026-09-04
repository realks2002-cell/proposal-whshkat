// ⚠️ 화면 예시 PLACEHOLDER — 제안서마다 "과업에 맞는 목업"으로 반드시 교체할 것.
//   · 웹 / 백오피스 / 대시보드 → 데스크톱 브라우저 목업 (사이드바 + KPI + 표/차트)
//   · 모바일 앱            → 폰 프레임 목업 (로그인 · 홈 · 핵심 플로우)
//   교체 예시는 ga-commission-settlement/site/components/settlement-screens.tsx 참고.
//   이 자리표시 골격을 그대로 배포하지 말 것. (디자인 토큰만 사용: border-line·bg-soft·text-muted 등)

function Bar({ w, h = "h-2" }: { w: string; h?: string }) {
  return <div className={`${w} ${h} rounded-[3px] bg-line/70`} />;
}

export function AppScreens() {
  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[8px] border border-dashed border-line bg-surface">
        {/* 브라우저 바 */}
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">your-product.app</span>
        </div>

        {/* 와이어프레임 골격 */}
        <div className="flex opacity-70">
          <aside className="hidden sm:flex w-[136px] shrink-0 flex-col gap-2.5 border-r border-line bg-soft/60 p-4">
            <Bar w="w-20" h="h-3" />
            {Array.from({ length: 6 }).map((_, i) => <Bar key={i} w="w-full" />)}
          </aside>
          <div className="flex-1 min-w-0 p-4">
            <Bar w="w-40" h="h-3" />
            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-[5px] border border-line p-3"><Bar w="w-10" /><div className="mt-2" /><Bar w="w-16" h="h-3.5" /></div>
              ))}
            </div>
            <div className="mt-2.5 grid lg:grid-cols-2 gap-2.5">
              <div className="rounded-[5px] border border-line p-3 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Bar key={i} w="w-full" />)}</div>
              <div className="flex h-[110px] items-end gap-2 rounded-[5px] border border-line p-3">
                {[40, 62, 52, 78, 88, 100].map((h, i) => <div key={i} className="flex-1 rounded-t-[3px] bg-line/70" style={{ height: `${h}%` }} />)}
              </div>
            </div>
          </div>
        </div>

        {/* 중앙 안내 배지 */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-line bg-white/90 px-4 py-2 text-sm font-semibold text-muted shadow-sm backdrop-blur-sm">
            화면 예시 — 이 제안서 과업에 맞는 목업으로 교체
          </span>
        </div>
      </div>
    </div>
  );
}
