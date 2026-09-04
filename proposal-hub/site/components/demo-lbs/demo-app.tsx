"use client";

import { useState } from "react";
import { MapPin, RotateCcw, User, Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoProvider, useDemo } from "@/lib/demo-lbs/store";
import { ToastProvider, useToast } from "./toast";
import UserApp from "./user-app";
import AdminApp from "./admin-app";

type Mode = "user" | "admin";

function Header({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  const { reset } = useDemo();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <header className="sticky top-0 z-[1000] border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-primary text-white">
            <MapPin className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">동네링크</p>
            <p className="hidden text-[11px] text-muted sm:block">
              위치기반 제휴매장 중개 · 데모
            </p>
          </div>
          <span className="ml-1 rounded-[5px] bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
            DEMO
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="flex rounded-[5px] border border-line bg-soft p-0.5">
            {(["user", "admin"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={cn(
                  "flex items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 text-sm font-medium transition-all duration-150 sm:px-3",
                  mode === m
                    ? "bg-surface text-primary shadow-sm"
                    : "text-muted hover:text-ink",
                )}
              >
                {m === "user" ? (
                  <User className="h-3.5 w-3.5" />
                ) : (
                  <Settings className="h-3.5 w-3.5" />
                )}
                {m === "user" ? "사용자" : "관리자"}
              </button>
            ))}
          </div>

          <button
            onClick={() => setConfirming(true)}
            className="flex items-center gap-1.5 rounded-[5px] border border-line px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-soft hover:text-ink"
            title="샘플 데이터 초기화"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">초기화</span>
          </button>
        </div>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-sm rounded-[5px] border border-line bg-surface p-5 shadow-xl">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-base font-semibold text-ink">초기화할까요?</h3>
              <button
                onClick={() => setConfirming(false)}
                className="text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-sm text-muted">
              등록·예약·게시글 등 이 브라우저에 저장된 변경 내용이 모두 초기
              샘플 데이터로 되돌아갑니다.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="rounded-[5px] px-3 py-2 text-sm text-muted hover:bg-soft"
              >
                취소
              </button>
              <button
                onClick={() => {
                  reset();
                  setConfirming(false);
                  toast("샘플 데이터로 초기화했습니다.");
                }}
                className="rounded-[5px] bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary-hover"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Shell() {
  const [mode, setMode] = useState<Mode>("user");
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Header mode={mode} setMode={setMode} />
      <main className="flex-1">
        {mode === "user" ? <UserApp /> : <AdminApp />}
      </main>
    </div>
  );
}

export default function DemoApp() {
  return (
    <DemoProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </DemoProvider>
  );
}
