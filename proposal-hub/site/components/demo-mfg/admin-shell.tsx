"use client";

import { Sidebar } from "./sidebar";
import { Bell, ChevronDown, Search } from "lucide-react";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh bg-[#F5F5F5]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#D7D7D7] bg-white px-5">
          <div className="relative w-[300px]">
            <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              placeholder="자재코드 · 모델 · 공급업체 검색"
              className="h-[30px] w-full rounded-[5px] border border-[#D7D7D7] bg-[#F5F5F5] pr-3 pl-8 text-[12px] text-[#091413] outline-none placeholder:text-[#9CA3AF] focus:bg-white focus:ring-2 focus:ring-[#447D9B]"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-[5px] border border-[#D7D7D7] px-2 py-1 text-[11px] tabular-nums text-[#4B5563]">
              2026년 8월 마감 진행중
            </span>
            <button className="relative rounded-[5px] p-1.5 text-[#4B5563] hover:bg-[#F5F5F5]">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#FE7743]" />
            </button>
            <div className="flex items-center gap-2 border-l border-[#D7D7D7] pl-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D7D7D7] text-[10px] font-semibold text-[#273F4F]">
                김선
              </div>
              <div className="leading-tight">
                <p className="text-[12px] font-medium text-[#091413]">김선호 과장</p>
                <p className="text-[10px] text-[#9CA3AF]">구매팀</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-[#9CA3AF]" />
            </div>
          </div>
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
