"use client";

import { BadgeCheck, ChevronRight, RotateCcw, ScanFace, Smartphone } from "lucide-react";
import { USER, avatarUrl } from "@/lib/data";
import Avatar from "@/components/Avatar";

export default function MyScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="no-scrollbar flex-1 overflow-y-auto bg-bg pb-6">
      <header className="px-6 pb-4 pt-2">
        <h1 className="text-[20px] font-bold tracking-tight text-ink">마이</h1>
      </header>

      <section className="mx-6 flex items-center gap-4 rounded-token border border-line bg-surface p-5">
        <Avatar name={USER.name} src={avatarUrl(USER.name, "men")} size={56} />
        <div className="min-w-0">
          <p className="text-[16px] font-semibold text-ink">{USER.name}</p>
          <p className="mt-0.5 text-[12px] text-muted">{USER.dept}</p>
          <p className="mt-2 inline-block rounded-token bg-accentsoft px-2 py-1 text-[12px] font-semibold text-accent">
            {USER.group}
          </p>
        </div>
      </section>

      <p className="mx-6 mb-2 mt-6 text-[12px] font-semibold tracking-wider text-muted">보안</p>
      <ul className="mx-6 overflow-hidden rounded-token border border-line bg-surface">
        <li className="flex items-center justify-between border-b border-line px-4 py-4">
          <span className="flex items-center gap-3 text-[14px] text-ink">
            <ScanFace size={17} className="text-muted" />
            생체 잠금
          </span>
          <span className="flex h-[24px] w-[42px] items-center rounded-full bg-accent px-[3px]">
            <span className="ml-auto h-[18px] w-[18px] rounded-full bg-accentfg" />
          </span>
        </li>
        <li className="flex items-center justify-between border-b border-line px-4 py-4">
          <span className="flex items-center gap-3 text-[14px] text-ink">
            <Smartphone size={17} className="text-muted" />
            등록 기기
          </span>
          <span className="flex items-center gap-1 text-[12px] text-muted">
            iPhone 15 · 이 기기
            <ChevronRight size={14} />
          </span>
        </li>
        <li className="flex items-center justify-between px-4 py-4">
          <span className="flex items-center gap-3 text-[14px] text-ink">
            <BadgeCheck size={17} className="text-muted" />
            본인인증
          </span>
          <span className="text-[12px] font-semibold text-accent">완료 · 2026.09.01</span>
        </li>
      </ul>

      <p className="mx-6 mb-2 mt-6 text-[12px] font-semibold tracking-wider text-muted">데이터</p>
      <ul className="mx-6 overflow-hidden rounded-token border border-line bg-surface">
        <li>
          <button
            type="button"
            onClick={onReset}
            className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors duration-150 hover:bg-surface2"
          >
            <span className="flex items-center gap-3 text-[14px] text-ink">
              <RotateCcw size={17} className="text-muted" />
              이번 주 기록 초기화
            </span>
            <ChevronRight size={14} className="text-muted" />
          </button>
        </li>
      </ul>
    </div>
  );
}
