// 추천 엔진 산출물 예시 — UI 화면이 아니라 API 응답·스코어링 결과·필터 요약을 보여준다.
//   본 과업은 순수 백엔드(추천 알고리즘·DB 스키마·API)이므로 "화면 목업" 대신 정직한 시각물로 구성.
//   디자인 토큰만 사용: bg·surface·soft·line·ink·muted·primary·accent.

const RANKS = [
  { rank: 1, id: "T-2041", score: 92, region: 34, cause: 28, level: 18, time: 12 },
  { rank: 2, id: "T-1188", score: 87, region: 30, cause: 26, level: 20, time: 11 },
  { rank: 3, id: "T-3390", score: 79, region: 28, cause: 22, level: 17, time: 12 },
];

const JSON_LINES = [
  { t: "{", c: "muted" },
  { t: '  "student_id": "S-7712",', c: "ink" },
  { t: '  "recommendations": [', c: "ink" },
  { t: '    { "tutor_id": "T-2041", "rank": 1, "score": 92.4 },', c: "primary" },
  { t: '    { "tutor_id": "T-1188", "rank": 2, "score": 87.1 },', c: "ink" },
  { t: '    { "tutor_id": "T-3390", "rank": 3, "score": 79.6 }', c: "ink" },
  { t: "  ],", c: "ink" },
  { t: '  "excluded": 41, "candidates": 12', c: "muted" },
  { t: "}", c: "muted" },
];

function ScoreBar({ label, value, max = 40 }: { label: string; value: number; max?: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 shrink-0 text-[10px] text-muted">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-soft overflow-hidden">
        <div style={{ width: `${(value / max) * 100}%` }} className="h-full rounded-full bg-accent" />
      </div>
      <span className="w-5 shrink-0 text-right text-[10px] tabular-nums text-ink">{value}</span>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* 1. 필터링 통과/제외 요약 */}
      <div className="rounded-[8px] border border-line bg-surface p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">Filtering</p>
        <h4 className="mt-1 text-base font-bold text-ink">조건 필터링 결과</h4>
        <div className="mt-4 space-y-2.5">
          {[
            { k: "전체 강사 풀", v: "53" },
            { k: "지역·시간·수준 제약 제외", v: "−41", muted: true },
            { k: "배정 한도 초과 제외", v: "−0", muted: true },
            { k: "스코어링 대상 후보", v: "12", accent: true },
          ].map((r) => (
            <div key={r.k} className="flex items-center justify-between border-b border-line pb-2 last:border-0">
              <span className="text-sm text-muted">{r.k}</span>
              <span className={`text-sm font-bold tabular-nums ${r.accent ? "text-primary" : r.muted ? "text-muted" : "text-ink"}`}>{r.v}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-[5px] bg-soft px-3 py-2 text-[11px] text-muted leading-relaxed">불가능한 매칭을 먼저 걸러내 추천 신뢰도를 확보합니다.</p>
      </div>

      {/* 2. 순위별 적합도 점수 카드 */}
      <div className="rounded-[8px] border border-line bg-surface p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">Scoring</p>
        <h4 className="mt-1 text-base font-bold text-ink">순위별 적합도 점수</h4>
        <div className="mt-4 space-y-3">
          {RANKS.map((r) => (
            <div key={r.id} className="rounded-[5px] border border-line bg-bg p-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary/15 text-[11px] font-bold text-primary">{r.rank}</span>
                  <span className="text-sm font-semibold text-ink tabular-nums">{r.id}</span>
                </span>
                <span className="text-sm font-extrabold text-primary tabular-nums">{r.score}점</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <ScoreBar label="지역" value={r.region} />
                <ScoreBar label="중단원인" value={r.cause} />
                <ScoreBar label="수준" value={r.level} />
                <ScoreBar label="시간" value={r.time} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 추천 API 응답(JSON) */}
      <div className="rounded-[8px] border border-line bg-surface p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">API Response</p>
        <h4 className="mt-1 text-base font-bold text-ink">추천 결과 JSON</h4>
        <div className="mt-4 rounded-[5px] border border-line bg-bg p-3 overflow-x-auto">
          <div className="flex items-center gap-2 border-b border-line pb-2 mb-2">
            <span className="rounded-[3px] bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">GET</span>
            <span className="text-[11px] text-muted">/v1/recommendations?student_id=S-7712</span>
          </div>
          <pre className="text-[11px] leading-relaxed">
            {JSON_LINES.map((l, i) => (
              <div key={i} className={l.c === "primary" ? "text-primary font-semibold" : l.c === "muted" ? "text-muted" : "text-ink"}>{l.t}</div>
            ))}
          </pre>
        </div>
        <p className="mt-4 rounded-[5px] bg-soft px-3 py-2 text-[11px] text-muted leading-relaxed">수락·거절·중단 사유는 별도 API로 이력 DB에 적재되어 고도화 학습에 쓰입니다.</p>
      </div>
    </div>
  );
}
