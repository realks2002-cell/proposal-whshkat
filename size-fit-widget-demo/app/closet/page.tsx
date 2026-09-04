"use client";

import { Shirt, Trash2, User, LogOut, Lock } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { FIT_PREFS, scoreColor } from "@/lib/demo/data";
import { GradientArt } from "@/components/demo/ui";

export default function ClosetPage() {
  const { state, hydrated, login, logout, removeCloset } = useDemo();

  if (hydrated && !state.member) {
    return (
      <div className="flex flex-1 flex-col bg-page">
        <header className="border-b border-line bg-surface px-4 pb-3 pt-4">
          <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <Shirt className="h-5 w-5 text-primary" /> 내 옷장
          </h1>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-soft">
            <Lock className="h-6 w-6 text-muted" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">로그인하고 내 옷장을 만들어요</p>
            <p className="mt-1 text-xs text-muted">추천받은 사이즈와 신체정보를 저장해 다음 쇼핑에 재사용해요.</p>
          </div>
          <button
            type="button"
            onClick={login}
            className="mt-1 flex w-full max-w-[240px] items-center justify-center gap-2 rounded-md bg-[#FEE500] py-3 text-sm font-bold text-[#191600] transition-opacity card-press hover:opacity-90"
          >
            <span className="text-base">💬</span> 카카오로 시작하기
          </button>
        </div>
      </div>
    );
  }

  const prefLabel = state.body ? FIT_PREFS.find((f) => f.key === state.body!.pref)?.label : null;

  return (
    <div className="flex flex-1 flex-col bg-page">
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 pb-3 pt-4">
        <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Shirt className="h-5 w-5 text-primary" /> 내 옷장
        </h1>
        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold text-muted transition-colors card-press hover:bg-soft"
        >
          <LogOut className="h-3.5 w-3.5" /> 로그아웃
        </button>
      </header>

      {/* 신체 프로필 */}
      <section className="px-4 pt-4">
        <div className="flex items-center gap-3 rounded-md border border-line bg-surface p-3.5 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
            <User className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-ink">내 신체 프로필</p>
            {hydrated && state.body ? (
              <p className="mt-0.5 text-xs text-muted">
                키 {state.body.height}cm · 몸무게 {state.body.weight}kg · 선호핏 <b className="text-ink">{prefLabel}</b>
              </p>
            ) : (
              <p className="mt-0.5 text-xs text-muted">스토어의 핏 위젯에서 신체정보를 입력하면 저장돼요.</p>
            )}
          </div>
        </div>
      </section>

      {/* 옷장 목록 */}
      <section className="flex-1 px-4 pt-5">
        <p className="mb-2 px-1 text-xs font-semibold text-muted">담은 옷 {hydrated ? state.closet.length : 0}벌</p>
        {hydrated && state.closet.length === 0 ? (
          <div className="rounded-md border border-dashed border-line bg-surface px-4 py-10 text-center text-sm text-muted">
            아직 담은 옷이 없어요. 스토어에서 핏 추천을 받아보세요.
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {hydrated &&
              state.closet.map((item) => (
                <li key={item.id} className="flex items-center gap-3 rounded-md border border-line bg-surface p-2.5 shadow-sm">
                  <GradientArt emoji={item.emoji} from={item.from} to={item.to} className="h-12 w-12 shrink-0 rounded-[10px]" emojiClass="text-2xl" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-muted">{item.brand}</p>
                    <p className="truncate text-sm font-bold text-ink">{item.name}</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <span className="rounded bg-primary-soft px-1.5 py-0.5 text-[10px] font-bold text-primary">사이즈 {item.size}</span>
                      <span className="text-[11px] font-bold" style={{ color: scoreColor(item.score) }}>핏 {item.score}점</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCloset(item.id)}
                    aria-label="삭제"
                    className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors card-press hover:bg-soft hover:text-low"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
