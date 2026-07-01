import { OrderStatus, SettleStatus } from "@/lib/demo/data";

// Stripe-premium: white + indigo #2563EB + slate ink #0A2540. soft shadow, rounded-2xl.
const ORDER_STYLE: Record<OrderStatus, string> = {
  발주완료: "bg-[#EEF3F8] text-[#697386]",
  출고완료: "bg-blue-50 text-blue-700",
  배송중: "bg-[#2563EB]/10 text-[#2563EB]",
  배송완료: "bg-emerald-50 text-emerald-700",
};

export function StatusPill({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${ORDER_STYLE[status]}`}>
      {status}
    </span>
  );
}

export function SettlePill({ status }: { status: SettleStatus }) {
  const cls = status === "정산완료" ? "bg-emerald-50 text-emerald-700" : "bg-[#EEF3F8] text-[#697386]";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{status}</span>;
}

export function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p className={`text-[11px] font-bold uppercase tracking-[0.22em] ${muted ? "text-[#8792A2]" : "text-[#2563EB]"}`}>
      {children}
    </p>
  );
}

const SOFT_SHADOW = "shadow-[0_1px_3px_rgba(10,37,64,0.04),0_8px_24px_-12px_rgba(10,37,64,0.12)]";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-[#EBEEF3] bg-white ${SOFT_SHADOW} ${className}`}>{children}</div>;
}

export function PageHeader({ eyebrow, title, desc, right }: { eyebrow: string; title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-8 border-b border-[#EBEEF3] pb-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#0A2540]">{title}</h1>
          {desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#697386]">{desc}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </div>
  );
}
