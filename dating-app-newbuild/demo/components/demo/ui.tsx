"use client";

import {
  CakeSlice,
  Camera,
  Coffee,
  Dog,
  Flower2,
  Footprints,
  Image as ImageIco,
  Mountain,
  Palette,
  Utensils,
  Wine,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { gradFor, faceUrl, sceneUrl, sceneFallbackUrl } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export type Tone = "wait" | "prog" | "done" | "alert" | "soft";

const TONE_CLS: Record<Tone, string> = {
  wait: "bg-soft text-muted border-line",
  prog: "bg-[#FDE7EF] text-accent border-[#F6C7DA]",
  done: "bg-[#E6F6EF] text-[#047857] border-[#BFE7D6]",
  alert: "bg-[#FDEAEA] text-[#B91C1C] border-[#F6C9C9]",
  soft: "bg-[#F7EFF3] text-[#8E4A6B] border-[#EBDCE4]",
};

export function Badge({
  tone = "wait",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] border px-2 py-[3px] text-[11px] font-semibold leading-none whitespace-nowrap",
        TONE_CLS[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[5px] bg-[#F7EFF3] px-2 py-[3px] text-[11px] font-medium leading-none text-accent">
      {children}
    </span>
  );
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export const inputCls = cn(
  "w-full rounded-[5px] border border-line bg-white px-3 py-2.5 text-[13px] text-ink outline-none transition-colors placeholder:text-[#9E9BA4] focus:border-primary",
  focusRing
);

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline" | "accent" | "danger";
  size?: "sm" | "md" | "lg";
}) {
  const base = cn(
    "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-40",
    focusRing
  );
  const sizes = {
    sm: "px-2.5 py-1.5 text-[12px]",
    md: "px-4 py-2.5 text-[13px]",
    lg: "min-h-[48px] px-5 py-3 text-[14px]",
  };
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-hover active:scale-[0.99] disabled:hover:bg-primary",
    accent: "bg-accent text-white hover:brightness-110 active:scale-[0.99]",
    outline: "border border-line bg-white text-ink hover:bg-soft active:scale-[0.99]",
    ghost: "text-muted hover:bg-soft hover:text-ink",
    danger: "border border-[#F6C9C9] bg-white text-[#B91C1C] hover:bg-[#FDEAEA]",
  };
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props} />
  );
}

function ImgLayer({ src, fallback, alt = "" }: { src: string; fallback?: string; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
      onError={(e) => {
        const el = e.currentTarget;
        if (fallback && el.dataset.fb !== "1") {
          el.dataset.fb = "1";
          el.src = fallback;
        } else {
          el.style.display = "none";
        }
      }}
    />
  );
}

export function Avatar({
  name,
  size = 40,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-black text-white/90 select-none",
        className
      )}
      style={{
        width: size,
        height: size,
        background: gradFor(),
        fontSize: Math.max(11, Math.round(size * 0.4)),
      }}
    >
      {name.slice(0, 1)}
      <ImgLayer src={faceUrl(name)} />
    </span>
  );
}

export function PersonPhoto({
  name,
  variant = 0,
  className,
  initialSize = 56,
  round,
}: {
  name: string;
  variant?: number;
  className?: string;
  initialSize?: number;
  round?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex select-none items-center justify-center overflow-hidden",
        round && "rounded-full",
        className
      )}
      style={{ background: gradFor() }}
    >
      <span
        className="font-black leading-none text-white/35"
        style={{ fontSize: initialSize }}
      >
        {name.slice(0, 1)}
      </span>
      <ImgLayer src={faceUrl(name)} />
    </div>
  );
}

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  camera: Camera,
  coffee: Coffee,
  mountain: Mountain,
  run: Footprints,
  cake: CakeSlice,
  wine: Wine,
  pet: Dog,
  art: Palette,
  food: Utensils,
  flower: Flower2,
  sport: Footprints,
  photo: ImageIco,
};

export function Photo({
  seed,
  icon = "camera",
  className,
  iconSize = 40,
  person,
}: {
  seed: string;
  icon?: string;
  className?: string;
  iconSize?: number;
  person?: string;
}) {
  const Ico = ICONS[icon] ?? Camera;
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ background: gradFor() }}
    >
      <span className="text-white/45">
        <Ico size={iconSize} strokeWidth={1.3} />
      </span>
      {person ? (
        <ImgLayer src={faceUrl(person)} />
      ) : (
        <ImgLayer src={sceneUrl(seed, icon)} fallback={sceneFallbackUrl(seed)} />
      )}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#1A1523]/50" onClick={onClose} />
      <div
        className={cn(
          "pop-in relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-[5px] border border-line bg-white shadow-2xl",
          wide ? "max-w-3xl" : "max-w-md"
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h3 className="text-[15px] font-bold text-ink">{title}</h3>
          <button
            onClick={onClose}
            className={cn(
              "rounded-[5px] p-1.5 text-muted transition-colors hover:bg-soft hover:text-ink",
              focusRing
            )}
            aria-label="닫기"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer ? (
          <div className="border-t border-line bg-surface px-5 py-4">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="fade-in absolute inset-0 bg-[#1A1523]/50" onClick={onClose} />
      <div className="sheet-in no-scrollbar relative z-10 max-h-[88%] overflow-y-auto rounded-t-[16px] bg-white">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-5 py-4">
          <h3 className="text-[15px] font-bold text-ink">{title}</h3>
          <button
            onClick={onClose}
            className={cn(
              "-mr-1.5 rounded-[5px] p-1.5 text-muted transition-colors hover:bg-soft hover:text-ink",
              focusRing
            )}
            aria-label="닫기"
          >
            <X size={16} />
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  );
}

export function Toast({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <div className="pointer-events-none absolute bottom-[86px] left-1/2 z-50 -translate-x-1/2">
      <div className="toast-in whitespace-nowrap rounded-[5px] bg-ink/95 px-4 py-2.5 text-[12px] font-medium text-white shadow-lg">
        {text}
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  desc,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex h-[320px] flex-col items-center justify-center px-8 text-center">
      <span className="mb-4 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-soft text-muted">
        {icon}
      </span>
      <p className="text-[14px] font-bold text-ink">{title}</p>
      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{desc}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function Stat({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-[5px] border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-muted">{label}</span>
        {icon ? <span className="text-accent">{icon}</span> : null}
      </div>
      <div className="mt-3 text-[30px] font-bold leading-none tracking-tight text-accent">
        {value}
      </div>
      {sub ? <div className="mt-3 text-[11px] text-muted">{sub}</div> : null}
    </div>
  );
}

export function BarChart({
  data,
  format,
}: {
  data: { d: string; v: number }[];
  format: (n: number) => string;
}) {
  const max = Math.max(...data.map((x) => x.v), 1);
  return (
    <div className="flex h-[160px] items-end gap-2">
      {data.map((x) => (
        <div key={x.d} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-[10px] font-semibold text-muted">{format(x.v)}</span>
          <div
            className="w-full rounded-t-[3px] bg-primary/70 transition-all duration-200"
            style={{ height: `${Math.max(6, (x.v / max) * 108)}px` }}
          />
          <span className="text-[10px] text-muted">{x.d}</span>
        </div>
      ))}
    </div>
  );
}
