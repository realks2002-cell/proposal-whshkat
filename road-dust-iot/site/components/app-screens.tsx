// 로우 데이터 열람 화면(PC 웹) 목업 — 기간·항목·장치 필터 + 측정 이력 목록 + CSV 다운로드
// 디자인 토큰만 사용(border-line·bg-soft·text-muted 등), 정본 와이어프레임 골격 유지

function Bar({ w, h = "h-2" }: { w: string; h?: string }) {
  return <div className={`${w} ${h} rounded-[3px] bg-line/70`} />;
}

const ROWS = [
  { t: "09:12:40", d: "DEV-01", pm1: "8", pm25: "14", pm10: "22", temp: "24.1", hum: "51" },
  { t: "09:12:30", d: "DEV-01", pm1: "9", pm25: "15", pm10: "24", temp: "24.1", hum: "51" },
  { t: "09:12:20", d: "DEV-01", pm1: "8", pm25: "13", pm10: "21", temp: "24.0", hum: "52" },
  { t: "09:12:10", d: "DEV-01", pm1: "10", pm25: "17", pm10: "26", temp: "24.0", hum: "52" },
];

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
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">measure-log.internal</span>
        </div>

        <div className="opacity-80 p-4">
          {/* 필터 바 */}
          <div className="flex flex-wrap items-center gap-2">
            <Bar w="w-24" h="h-7" />
            <Bar w="w-24" h="h-7" />
            <Bar w="w-28" h="h-7" />
            <div className="ml-auto flex items-center gap-2 rounded-[5px] border border-line bg-primary/10 px-3 py-1.5">
              <Bar w="w-14" h="h-3" />
            </div>
          </div>

          {/* 장치 상태 배지 */}
          <div className="mt-3 flex items-center gap-2 rounded-[5px] border border-line bg-soft/60 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-[11px] text-muted">DEV-01 최근 수신</span>
            <span className="text-[11px] font-semibold text-ink">09:12:40 (3초 전)</span>
          </div>

          {/* 측정 이력 테이블 */}
          <div className="mt-3 overflow-x-auto rounded-[5px] border border-line">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-soft/70 text-muted">
                <tr>
                  {["시각", "장치", "PM1.0", "PM2.5", "PM10", "온도", "습도"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-3 py-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.t}</td>
                    <td className="px-3 py-1.5 text-muted">{r.d}</td>
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.pm1}</td>
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.pm25}</td>
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.pm10}</td>
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.temp}</td>
                    <td className="px-3 py-1.5 tabular-nums text-ink">{r.hum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 그래프 자리 */}
          <div className="mt-3 flex h-[90px] items-end gap-1.5 rounded-[5px] border border-line p-3">
            {[40, 62, 52, 78, 88, 70, 60, 84, 92, 66].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[3px] bg-primary/50" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* 중앙 안내 배지 */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-line bg-white/90 px-4 py-2 text-sm font-semibold text-muted shadow-sm backdrop-blur-sm">
            화면 예시 — 실제 화면은 기획 확정 단계에서 함께 정합니다
          </span>
        </div>
      </div>
    </div>
  );
}
