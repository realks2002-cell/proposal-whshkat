import { OrderStatus, SettleStatus } from "@/lib/demo/data";

// Steel & Amber: light steel #F4F5F7 + amber-orange accent #EA580C + ink #1A1F26.
const ORDER_STYLE: Record<OrderStatus, string> = {
  요청접수: "bg-[#EEF0F3] text-[#5B6470]",
  발주완료: "bg-amber-50 text-amber-700",
  배송중: "bg-[#EA580C]/10 text-[#EA580C]",
  입고완료: "bg-emerald-50 text-emerald-700",
};

export function StatusPill({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${ORDER_STYLE[status]}`}>
      {status}
    </span>
  );
}

export function SettlePill({ status }: { status: SettleStatus }) {
  const cls = status === "정산완료" ? "bg-emerald-50 text-emerald-700" : "bg-[#EEF0F3] text-[#5B6470]";
  return <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{status}</span>;
}

export function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p className={`text-[11px] font-bold uppercase tracking-[0.22em] ${muted ? "text-[#8B93A0]" : "text-[#EA580C]"}`}>
      {children}
    </p>
  );
}

const SOFT_SHADOW = "shadow-[0_1px_2px_rgba(26,31,38,0.04),0_8px_24px_-14px_rgba(26,31,38,0.16)]";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-[#E3E6EA] bg-white ${SOFT_SHADOW} ${className}`}>{children}</div>;
}

export function PageHeader({ eyebrow, title, desc, right }: { eyebrow: string; title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-8 border-b border-[#E3E6EA] pb-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#1A1F26]">{title}</h1>
          {desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6470]">{desc}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </div>
  );
}
