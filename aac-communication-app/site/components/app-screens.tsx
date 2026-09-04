import { Volume2, Delete, ChevronLeft } from "lucide-react";

// AAC 앱 화면 예시 — 폰 프레임 목업 3종 (소통 보드 · 문장 완성/발화 · 보호자 프리셋)
// 디자인 토큰만 사용(border-line·bg-soft·text-muted 등). 실제 아이콘 심볼은 개발 단계에서 오픈심볼셋으로 대체.

const CATS = ["감정", "음식", "활동", "장소", "사람"];

const BOARD = [
  { e: "😀", l: "좋아요" },
  { e: "😢", l: "슬퍼요" },
  { e: "🍚", l: "밥" },
  { e: "💧", l: "물" },
  { e: "🚻", l: "화장실" },
  { e: "🤕", l: "아파요" },
  { e: "🏠", l: "집" },
  { e: "🙏", l: "고마워요" },
  { e: "❓", l: "질문" },
];

const PRESETS = [
  { e: "💧", t: "물 마시고 싶어요" },
  { e: "🚻", t: "화장실 가고 싶어요" },
  { e: "🤕", t: "몸이 아파요" },
];

function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[240px] rounded-[28px] border-[6px] border-ink/85 bg-surface shadow-lg overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-24 rounded-b-2xl bg-ink/85 z-10" />
        <div className="h-[440px] overflow-hidden">{children}</div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

function StatusBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-soft px-4 pt-6 pb-3">
      <ChevronLeft className="h-4 w-4 text-muted" />
      <span className="text-base font-bold text-ink">{title}</span>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      {/* 1. 소통 보드 (카테고리 + 아이콘 그리드) */}
      <PhoneFrame label="① 그림 아이콘 소통 보드">
        <StatusBar title="오늘 하고 싶은 말" />
        <div className="flex gap-1.5 overflow-hidden px-3 py-2.5 border-b border-line">
          {CATS.map((c, i) => (
            <span
              key={c}
              className={`shrink-0 rounded-[5px] px-2.5 py-1 text-[11px] font-bold ${
                i === 0 ? "bg-primary text-white" : "bg-soft text-muted"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {BOARD.map((b) => (
            <div
              key={b.l}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-[8px] border-2 border-line bg-bg"
            >
              <span className="text-2xl leading-none">{b.e}</span>
              <span className="text-[11px] font-bold text-ink">{b.l}</span>
            </div>
          ))}
        </div>
      </PhoneFrame>

      {/* 2. 문장 완성 + TTS 발화 */}
      <PhoneFrame label="② 문장 완성 → 소리내어 말하기">
        <StatusBar title="문장 만들기" />
        <div className="p-3">
          <div className="flex items-center gap-1.5 rounded-[8px] border-2 border-primary/40 bg-soft p-2">
            {[
              { e: "🙋", l: "저는" },
              { e: "💧", l: "물" },
              { e: "🙏", l: "주세요" },
            ].map((w) => (
              <span key={w.l} className="flex flex-col items-center rounded-[5px] bg-bg px-2 py-1">
                <span className="text-lg leading-none">{w.e}</span>
                <span className="text-[10px] font-bold text-ink">{w.l}</span>
              </span>
            ))}
            <Delete className="ml-auto h-4 w-4 text-muted" />
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-[8px] bg-primary py-3 text-sm font-bold text-white">
            <Volume2 className="h-5 w-5" /> 말하기
          </button>
          <p className="mt-2 text-center text-[11px] text-muted">기기 내장 한국어 음성으로 발화</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { e: "😀", l: "좋아요" },
              { e: "🍚", l: "밥" },
              { e: "🏠", l: "집" },
            ].map((b) => (
              <div
                key={b.l}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-[8px] border-2 border-line bg-bg"
              >
                <span className="text-2xl leading-none">{b.e}</span>
                <span className="text-[11px] font-bold text-ink">{b.l}</span>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>

      {/* 3. 보호자 프리셋 · 힌트 */}
      <PhoneFrame label="③ 보호자 프리셋 · 자주 쓰는 문장">
        <StatusBar title="자주 쓰는 문장" />
        <div className="space-y-2.5 p-3">
          {PRESETS.map((p) => (
            <div
              key={p.t}
              className="flex items-center gap-2.5 rounded-[8px] border-2 border-line bg-bg p-2.5"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[5px] bg-soft text-xl">
                {p.e}
              </span>
              <span className="text-[13px] font-bold text-ink">{p.t}</span>
              <Volume2 className="ml-auto h-4 w-4 text-accent" />
            </div>
          ))}
          <div className="mt-1 rounded-[8px] border-2 border-dashed border-line bg-soft/60 p-3 text-center">
            <p className="text-[12px] font-semibold text-muted">＋ 보호자가 새 문장 등록</p>
            <p className="mt-1 text-[11px] text-muted">등록한 문장은 보드에 힌트로 노출됩니다</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
