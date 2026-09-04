import { MapPin, Star } from "lucide-react";

// 화면 예시 목업 — K-관광안심지도: 지도 마커 시각화 + 필터 + 상세 팝업
const GRADES = [
  { label: "매우 친절", color: "#0F766E" },
  { label: "친절", color: "#3B82F6" },
  { label: "보통", color: "#F59E0B" },
  { label: "불친절", color: "#F97316" },
  { label: "매우 불친절", color: "#DC2626" },
];

// 지도 위 마커 좌표(% 기준) + 등급 인덱스
const PINS = [
  { x: 26, y: 32, g: 0 }, { x: 44, y: 22, g: 1 }, { x: 62, y: 30, g: 0 },
  { x: 34, y: 52, g: 2 }, { x: 55, y: 48, g: 1 }, { x: 72, y: 44, g: 3 },
  { x: 48, y: 66, g: 0 }, { x: 66, y: 62, g: 2 }, { x: 30, y: 70, g: 4 },
  { x: 78, y: 70, g: 1 },
];

export function AppScreens() {
  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
        {/* 브라우저 바 */}
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">k-tourism-safety-map.app</span>
        </div>

        <div className="flex flex-col sm:flex-row">
          {/* 필터 사이드 */}
          <aside className="w-full sm:w-[172px] shrink-0 border-b sm:border-b-0 sm:border-r border-line bg-bg p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">평가 등급</p>
            <ul className="mt-2.5 space-y-1.5">
              {GRADES.map((g, i) => (
                <li key={g.label} className="flex items-center gap-2 text-[12px] text-ink">
                  <span className={`grid h-4 w-4 place-items-center rounded-[4px] border ${i < 3 ? "border-primary bg-primary/10" : "border-line"}`}>
                    {i < 3 && <span className="h-1.5 w-1.5 rounded-[2px]" style={{ background: g.color }} />}
                  </span>
                  <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />
                  {g.label}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">지역</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["전체", "서울", "부산", "제주"].map((r, i) => (
                <span key={r} className={`rounded-full px-2 py-0.5 text-[11px] ${i === 0 ? "bg-primary text-white" : "border border-line text-muted"}`}>{r}</span>
              ))}
            </div>
          </aside>

          {/* 지도 */}
          <div className="relative flex-1 min-h-[260px]" style={{ background: "linear-gradient(135deg,#eef2f7,#e3ebf3)" }}>
            {/* 지도 격자 */}
            <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(#cfd8e3 1px,transparent 1px),linear-gradient(90deg,#cfd8e3 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
            {/* 강 느낌 */}
            <div className="absolute left-0 right-0 top-1/2 h-10 -translate-y-1/2 -rotate-6 bg-[#c7d7e6]/60 blur-[2px]" />

            {PINS.map((p, i) => (
              <span key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <MapPin className="h-5 w-5 drop-shadow-sm" style={{ color: GRADES[p.g].color, fill: GRADES[p.g].color }} strokeWidth={1.5} />
              </span>
            ))}

            {/* 클러스터 배지 */}
            <span className="absolute grid h-8 w-8 place-items-center rounded-full text-[11px] font-bold text-white shadow-md" style={{ left: "16%", top: "50%", background: "#1D4ED8" }}>12</span>

            {/* 상세 팝업 */}
            <div className="absolute right-3 top-3 w-[178px] rounded-[6px] border border-line bg-white p-3 shadow-lg">
              <p className="text-[13px] font-bold text-ink">○○ 관광안내소</p>
              <p className="mt-0.5 text-[11px] text-muted">서울 중구 · 관광지</p>
              <div className="mt-2 flex items-center gap-1">
                {[0, 1, 2, 3].map((s) => <Star key={s} className="h-3 w-3 text-[#F59E0B]" fill="#F59E0B" />)}
                <Star className="h-3 w-3 text-line" fill="#e5e7eb" />
                <span className="ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold text-white" style={{ background: "#0F766E" }}>매우 친절</span>
              </div>
              <p className="mt-2 rounded-[4px] bg-soft px-2 py-1.5 text-[11px] leading-snug text-muted">“안내 직원이 외국어 응대까지 친절했습니다.”</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
