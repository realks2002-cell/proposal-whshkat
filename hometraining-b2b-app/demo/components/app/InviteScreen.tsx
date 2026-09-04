"use client";

import { useRef, useState } from "react";
import { BadgeCheck, Building2, KeyRound } from "lucide-react";

const LEN = 6;

export default function InviteScreen({ onJoin }: { onJoin: () => void }) {
  const [chars, setChars] = useState<string[]>(Array(LEN).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const code = chars.join("");

  const setAt = (i: number, v: string) => {
    const clean = v.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if (!clean) {
      setChars((p) => p.map((c, idx) => (idx === i ? "" : c)));
      return;
    }
    setError(null);
    setChars((prev) => {
      const next = [...prev];
      let cursor = i;
      for (const ch of clean) {
        if (cursor >= LEN) break;
        next[cursor] = ch;
        cursor += 1;
      }
      refs.current[Math.min(cursor, LEN - 1)]?.focus();
      return next;
    });
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !chars[i] && i > 0) {
      refs.current[i - 1]?.focus();
      setChars((p) => p.map((c, idx) => (idx === i - 1 ? "" : c)));
    }
  };

  const submit = () => {
    if (code.length < LEN) {
      setError("코드 6자리를 모두 입력해 주세요");
      refs.current[code.length]?.focus();
      return;
    }
    setJoined(true);
  };

  const fill = () => {
    setChars(Array.from({ length: LEN }, () => String(Math.floor(Math.random() * 10))));
    setError(null);
    refs.current[LEN - 1]?.focus();
  };

  if (joined) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 bg-bg px-8 text-center">
        <div className="anim-fade-up flex h-[84px] w-[84px] items-center justify-center rounded-full bg-accentsoft">
          <BadgeCheck size={40} strokeWidth={2} className="text-accent" />
        </div>
        <div className="anim-fade-up">
          <p className="text-[25px] font-bold tracking-tight text-ink">소속이 확인되었습니다</p>
          <p className="mt-3 text-[16px] text-muted">현대헬스케어 임직원 그룹</p>
        </div>
        <div className="anim-fade-up w-full rounded-token border border-line bg-surface p-4 text-left">
          <div className="flex items-center gap-3">
            <Building2 size={18} className="text-accent" />
            <div>
              <p className="text-[14px] font-semibold text-ink">현대헬스케어</p>
              <p className="text-[12px] text-muted">참여 기간 2026.09.01 ~ 2026.09.28</p>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onJoin}
          className="w-full rounded-token bg-accent py-4 text-[16px] font-semibold text-accentfg transition-transform duration-150 hover:bg-accenthover active:scale-[0.98]"
        >
          시작하기
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center gap-8 bg-bg px-6">
      <div className="flex flex-col gap-4">
        <div className="flex h-[52px] w-[52px] items-center justify-center rounded-token bg-accentsoft">
          <KeyRound size={24} className="text-accent" />
        </div>
        <div>
          <h1 className="text-[25px] font-bold leading-tight tracking-tight text-ink">
            초대코드를
            <br />
            입력해 주세요
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            회사에서 발급받은 6자리 코드로
            <br />
            임직원 전용 공간에 입장합니다
          </p>
        </div>
      </div>

      <div className={error ? "anim-shake" : undefined}>
        <div className="flex justify-between gap-2">
          {chars.map((c, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              value={c}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="text"
              autoComplete="off"
              maxLength={2}
              aria-label={`초대코드 ${i + 1}번째 자리`}
              className={`h-[60px] w-[46px] rounded-token border bg-surface text-center text-[25px] font-bold text-ink caret-transparent outline-none transition-colors duration-150 ${
                error ? "border-danger" : c ? "border-accent" : "border-line"
              }`}
            />
          ))}
        </div>
        {error && <p className="mt-3 text-[12px] font-medium text-danger">{error}</p>}
        <button
          type="button"
          onClick={fill}
          className="mt-3 w-full rounded-token border border-dashed border-line py-2.5 text-[12px] font-medium text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          숫자 6자리 아무거나 입력하세요
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={submit}
          className="w-full rounded-token bg-accent py-4 text-[16px] font-semibold text-accentfg transition-transform duration-150 hover:bg-accenthover active:scale-[0.98]"
        >
          입장하기
        </button>
        <p className="text-center text-[12px] text-muted">
          코드는 회사 담당자에게 문의해 주세요
        </p>
      </div>
    </div>
  );
}
