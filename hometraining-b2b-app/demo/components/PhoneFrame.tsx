import { BatteryFull, Signal, Wifi } from "lucide-react";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[40px] bg-[var(--c-bezel)] p-[10px] shadow-[0_30px_70px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
      <div className="scope-app relative h-[688px] w-[344px] overflow-hidden rounded-[30px]">
        <div className="pointer-events-none absolute left-1/2 top-[10px] z-50 h-[26px] w-[104px] -translate-x-1/2 rounded-full bg-[var(--c-bezel)]" />
        {children}
      </div>
    </div>
  );
}

export function StatusBar({ tone = "ink" }: { tone?: "ink" | "invert" }) {
  const color = tone === "ink" ? "text-ink" : "text-ink";
  return (
    <div className={`flex h-[44px] shrink-0 items-end justify-between px-6 pb-1 text-[12px] font-semibold ${color}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <Signal size={13} strokeWidth={2.4} />
        <Wifi size={13} strokeWidth={2.4} />
        <BatteryFull size={15} strokeWidth={2.2} />
      </span>
    </div>
  );
}
