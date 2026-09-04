"use client";

import { Signal, Wifi, BatteryFull } from "lucide-react";
import { TabBar } from "./tabbar";

// 데스크톱: 실제 폰 목업(베젤·다이나믹 아일랜드·측면버튼·홈 인디케이터, 화면 안 스크롤)
// 모바일: 프레임 없이 전체화면 (실제 기기 자체가 프레임)
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] w-full justify-center sm:items-center sm:bg-[radial-gradient(120%_120%_at_50%_0%,#f3f1fb_0%,#e7e4f2_55%,#dcd9ec_100%)] sm:p-6">
      {/* 디바이스 베젤 */}
      <div className="relative h-[100dvh] w-full overflow-hidden bg-bg sm:h-[min(880px,calc(100dvh-3rem))] sm:w-[402px] sm:rounded-[54px] sm:border-[13px] sm:border-[#0a0a0f] sm:bg-[#0a0a0f] sm:shadow-[0_40px_90px_-25px_rgba(24,20,48,0.55)]">
        {/* 측면 버튼 (데스크톱 장식) */}
        <span className="pointer-events-none absolute -left-[13px] top-[116px] hidden h-8 w-[3px] rounded-l-sm bg-[#0a0a0f] sm:block" />
        <span className="pointer-events-none absolute -left-[13px] top-[168px] hidden h-14 w-[3px] rounded-l-sm bg-[#0a0a0f] sm:block" />
        <span className="pointer-events-none absolute -left-[13px] top-[236px] hidden h-14 w-[3px] rounded-l-sm bg-[#0a0a0f] sm:block" />
        <span className="pointer-events-none absolute -right-[13px] top-[188px] hidden h-20 w-[3px] rounded-r-sm bg-[#0a0a0f] sm:block" />

        {/* 스크린 */}
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-bg sm:rounded-[42px]">
          {/* 상태바 (데스크톱) */}
          <div className="relative z-40 hidden h-11 shrink-0 items-center justify-between px-7 text-ink sm:flex">
            <span className="text-[13px] font-semibold tracking-tight">9:41</span>
            <span className="absolute left-1/2 top-2 h-[26px] w-[86px] -translate-x-1/2 rounded-full bg-[#0a0a0f]" />
            <span className="flex items-center gap-1.5">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <BatteryFull className="h-[18px] w-[18px]" />
            </span>
          </div>

          {/* 스크롤 영역 — 뷰어 IntersectionObserver root */}
          <div
            id="phone-screen"
            data-phone-screen
            className="relative flex flex-1 flex-col overflow-y-auto bg-bg"
          >
            <div className="flex flex-1 flex-col pb-24">{children}</div>
            <TabBar />
          </div>

          {/* 홈 인디케이터 (데스크톱) */}
          <div className="hidden h-5 shrink-0 items-center justify-center sm:flex">
            <span className="h-[5px] w-[130px] rounded-full bg-ink/75" />
          </div>
        </div>
      </div>
    </div>
  );
}
