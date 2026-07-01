import { Star } from "lucide-react";
import { MatchStatus } from "@/lib/demo/data";

const SOFT_SHADOW = "shadow-[0_1px_3px_rgba(26,23,38,0.04),0_8px_24px_-12px_rgba(26,23,38,0.12)]";

const STATUS_STYLE: Record<MatchStatus, string> = {
  매칭완료: "bg-[#F4F2FF] text-[#1D4ED8]",
  거래완료: "bg-emerald-50 text-emerald-700",
};

export function StatusPill({ status }: { status: MatchStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[status]}`}>
      {status}
    </span>
  );
}

export function Pill({ tone = "muted", children }: { tone?: "muted" | "amber" | "emerald" | "primary"; children: React.ReactNode }) {
  const map = {
    muted: "bg-[#F4F2FF] text-[#6A6680]",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    primary: "bg-[#F4F2FF] text-[#1D4ED8]",
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${map[tone]}`}>{children}</span>;
}

export function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p className={`text-[11px] font-bold uppercase tracking-[0.22em] ${muted ? "text-[#9A96AE]" : "text-[#1D4ED8]"}`}>
      {children}
    </p>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-[#E8E5F3] bg-white ${SOFT_SHADOW} ${className}`}>{children}</div>;
}

export function PageHeader({ eyebrow, title, desc, right }: { eyebrow: string; title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-8 border-b border-[#E8E5F3] pb-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#1A1726]">{title}</h1>
          {desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6A6680]">{desc}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </div>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "success" | "error"; children: React.ReactNode }) {
  const map = {
    info: "border-[#E8E5F3] bg-[#F4F2FF] text-[#1A1726]",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-700",
  };
  return <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${map[tone]}`}>{children}</div>;
}

export function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          style={{ width: size, height: size }}
          className={n <= rating ? "fill-amber-400 text-amber-400" : "fill-[#E8E5F3] text-[#E8E5F3]"}
        />
      ))}
    </span>
  );
}

export function StarInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="rounded-md p-0.5 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          aria-label={`${n}점`}
        >
          <Star className={`h-8 w-8 ${n <= value ? "fill-amber-400 text-amber-400" : "fill-[#F4F2FF] text-[#D9D4EC]"}`} />
        </button>
      ))}
    </div>
  );
}
