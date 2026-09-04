"use client";

import { useState } from "react";
import { Compass, CalendarCheck, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import ExploreView from "./explore-view";
import StoreDetail from "./store-detail";
import MyReservations from "./my-reservations";
import CommunityView from "./community-view";

type Tab = "explore" | "reservations" | "community";

const TABS: { id: Tab; label: string; icon: typeof Compass }[] = [
  { id: "explore", label: "주변 탐색", icon: Compass },
  { id: "reservations", label: "내 예약", icon: CalendarCheck },
  { id: "community", label: "커뮤니티", icon: MessagesSquare },
];

export default function UserApp() {
  const [tab, setTab] = useState<Tab>("explore");
  const [detailId, setDetailId] = useState<string | null>(null);

  if (detailId) {
    return (
      <StoreDetail
        storeId={detailId}
        onBack={() => setDetailId(null)}
      />
    );
  }

  return (
    <div className="flex flex-col">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1400px] gap-1 px-4">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors",
                  active ? "text-primary" : "text-muted hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
                {active && (
                  <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "explore" && <ExploreView onOpenStore={setDetailId} />}
      {tab === "reservations" && <MyReservations onOpenStore={setDetailId} />}
      {tab === "community" && <CommunityView />}
    </div>
  );
}
