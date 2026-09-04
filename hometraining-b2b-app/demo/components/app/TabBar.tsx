"use client";

import { BarChart3, House, Target, User } from "lucide-react";

export type TabId = "home" | "mission" | "records" | "my";

const TABS: { id: TabId; label: string; Icon: typeof House }[] = [
  { id: "home", label: "홈", Icon: House },
  { id: "mission", label: "미션", Icon: Target },
  { id: "records", label: "기록", Icon: BarChart3 },
  { id: "my", label: "마이", Icon: User },
];

export default function TabBar({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  return (
    <nav className="flex h-[64px] shrink-0 items-stretch border-t border-line bg-surface">
      {TABS.map(({ id, label, Icon }) => {
        const on = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className="flex flex-1 flex-col items-center justify-center gap-1 transition-opacity duration-150"
          >
            <Icon size={20} strokeWidth={on ? 2.4 : 1.8} className={on ? "text-accent" : "text-muted"} />
            <span className={`text-[12px] ${on ? "font-semibold text-accent" : "text-muted"}`}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
