"use client";

import { useState } from "react";
import { PlusCircle, LayoutList, Store, CalendarClock, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-lbs/store";
import AdminRegister from "./admin-register";
import AdminManage from "./admin-manage";

type Tab = "register" | "manage";

export default function AdminApp() {
  const { state } = useDemo();
  const [tab, setTab] = useState<Tab>("register");

  const pending = state.reservations.filter((r) => r.status === "대기").length;

  const stats = [
    { icon: Store, label: "등록 매장", value: state.stores.length },
    { icon: CalendarClock, label: "총 예약", value: state.reservations.length },
    { icon: Clock, label: "승인 대기", value: pending, accent: true },
  ];

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-ink">관리자 콘솔 (CMS)</h2>
        <p className="text-sm text-muted">
          매장을 등록하면 사용자 앱의 지도·리스트에 실시간으로 반영됩니다.
        </p>
      </div>

      {/* KPI */}
      <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={cn(
                "rounded-[5px] border bg-surface p-3",
                s.accent && s.value > 0
                  ? "border-amber-300 bg-amber-50/50"
                  : "border-line",
              )}
            >
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Icon className="h-3.5 w-3.5" />
                {s.label}
              </div>
              <p
                className={cn(
                  "mt-1 text-2xl font-bold",
                  s.accent && s.value > 0 ? "text-amber-600" : "text-ink",
                )}
              >
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* 탭 */}
      <div className="mb-5 inline-flex rounded-[5px] border border-line bg-soft p-0.5">
        <TabBtn
          active={tab === "register"}
          onClick={() => setTab("register")}
          icon={PlusCircle}
          label="매장 등록"
        />
        <TabBtn
          active={tab === "manage"}
          onClick={() => setTab("manage")}
          icon={LayoutList}
          label="매장·예약 관리"
          badge={pending || undefined}
        />
      </div>

      {tab === "register" ? (
        <AdminRegister onRegistered={() => setTab("manage")} />
      ) : (
        <AdminManage />
      )}
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  icon: Icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Store;
  label: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 rounded-[3px] px-3 py-1.5 text-sm font-medium transition-all duration-150",
        active ? "bg-surface text-primary shadow-sm" : "text-muted hover:text-ink",
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
      {badge != null && (
        <span className="rounded-full bg-amber-500 px-1.5 text-xs text-white">
          {badge}
        </span>
      )}
    </button>
  );
}
