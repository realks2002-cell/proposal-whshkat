import { MapPin, Search, Star, Navigation } from "lucide-react";

const STORES = [
  { name: "○○ 매장 A", meta: "영업 중 · 320m", rating: "4.8" },
  { name: "○○ 매장 B", meta: "영업 중 · 540m", rating: "4.6" },
  { name: "○○ 매장 C", meta: "예약 가능 · 810m", rating: "4.9" },
  { name: "○○ 매장 D", meta: "영업 중 · 1.2km", rating: "4.5" },
];

const PINS = [
  { top: "24%", left: "30%" },
  { top: "44%", left: "58%" },
  { top: "62%", left: "38%" },
  { top: "36%", left: "74%" },
];

export function LbsScreens() {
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
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">lbs-platform.app</span>
        </div>

        <div className="flex flex-col sm:flex-row">
          {/* 리스트 패널 */}
          <aside className="w-full sm:w-[248px] shrink-0 border-b sm:border-b-0 sm:border-r border-line p-4">
            <div className="flex items-center gap-2 rounded-[5px] border border-line bg-bg px-3 py-2 text-sm text-muted">
              <Search className="h-4 w-4 text-accent" /> 내 주변 검색
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[12px] text-muted">
              <Navigation className="h-3.5 w-3.5 text-primary" /> 현재 위치 · 반경 1km
            </div>
            <ul className="mt-3 space-y-2">
              {STORES.map((s, i) => (
                <li key={i} className="flex items-center gap-3 rounded-[5px] border border-line bg-surface p-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[5px] bg-soft text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{s.name}</p>
                    <p className="text-[11px] text-muted">{s.meta}</p>
                  </div>
                  <span className="flex items-center gap-0.5 text-[11px] font-semibold text-ink">
                    <Star className="h-3 w-3 fill-accent text-accent" /> {s.rating}
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          {/* 지도 패널 */}
          <div
            className="relative min-h-[260px] flex-1"
            style={{
              backgroundColor: "var(--soft)",
              backgroundImage:
                "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          >
            {/* 현재 위치 */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="absolute inset-0 -m-3 rounded-full bg-primary/15" />
              <span className="relative grid h-6 w-6 place-items-center rounded-full bg-primary text-white ring-4 ring-white">
                <Navigation className="h-3 w-3" />
              </span>
            </span>

            {/* 매장 마커 */}
            {PINS.map((p, i) => (
              <span key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ top: p.top, left: p.left }}>
                <span className="grid h-7 w-7 place-items-center rounded-full rounded-bl-none bg-accent text-white shadow-sm">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
              </span>
            ))}

            <span className="absolute bottom-3 right-3 rounded-full border border-line bg-white/90 px-3 py-1 text-[11px] font-semibold text-muted backdrop-blur-sm">
              카카오맵 · PostGIS 반경 검색
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
