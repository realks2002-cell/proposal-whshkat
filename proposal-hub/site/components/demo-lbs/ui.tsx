"use client";

import { cn } from "@/lib/utils";
import {
  Scissors,
  Dumbbell,
  Hammer,
  BookOpen,
  PawPrint,
  Coffee,
  Star,
  type LucideIcon,
} from "lucide-react";
import { CATEGORY_META, type Category } from "@/lib/demo-lbs/data";

const ICONS: Record<string, LucideIcon> = {
  Scissors,
  Dumbbell,
  Hammer,
  BookOpen,
  PawPrint,
  Coffee,
};

export function CategoryIcon({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  const Icon = ICONS[CATEGORY_META[category].icon] ?? Coffee;
  return <Icon className={className} />;
}

// 브랜드톤 그라데이션 + 카테고리 아이콘 placeholder (실제 이미지 대체)
export function StorePlaceholder({
  category,
  className,
  iconClassName,
}: {
  category: Category;
  className?: string;
  iconClassName?: string;
}) {
  const meta = CATEGORY_META[category];
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${meta.from} 0%, ${meta.to} 100%)`,
      }}
    >
      <CategoryIcon
        category={category}
        className={cn("text-white/90", iconClassName)}
      />
      <div className="absolute inset-0 bg-black/5" />
    </div>
  );
}

export function CategoryBadge({ category }: { category: Category }) {
  const meta = CATEGORY_META[category];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-xs font-medium"
      style={{ backgroundColor: `${meta.solid}14`, color: meta.solid }}
    >
      <CategoryIcon category={category} className="h-3 w-3" />
      {category}
    </span>
  );
}

export function OpenBadge({ open }: { open: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-xs font-medium",
        open
          ? "bg-emerald-50 text-emerald-700"
          : "bg-neutral-100 text-neutral-500",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          open ? "bg-emerald-500" : "bg-neutral-400",
        )}
      />
      {open ? "영업중" : "영업종료"}
    </span>
  );
}

export function StarRating({
  rating,
  reviews,
  className,
}: {
  rating: number;
  reviews?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm", className)}>
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {reviews != null && (
        <span className="text-muted">({reviews})</span>
      )}
    </span>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "soft";
  size?: "sm" | "md";
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-8 px-3 text-sm" : "h-10 px-4 text-sm",
        variant === "primary" &&
          "bg-primary text-white hover:bg-primary-hover active:scale-[0.98] shadow-sm",
        variant === "outline" &&
          "border border-line bg-surface text-ink hover:bg-soft active:scale-[0.98]",
        variant === "ghost" && "text-muted hover:bg-soft hover:text-ink",
        variant === "soft" &&
          "bg-soft text-primary hover:bg-primary/10 active:scale-[0.98]",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1.5 text-sm font-medium text-ink">
        {label}
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const inputBase =
  "w-full rounded-[5px] border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted transition-colors focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputBase, props.className)} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea {...props} className={cn(inputBase, "resize-none", props.className)} />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={cn(inputBase, "appearance-none", props.className)} />
  );
}

export function EmptyState({
  icon: Icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[5px] border border-dashed border-line bg-soft/40 px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-muted">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-ink">{title}</p>
      {desc && <p className="text-xs text-muted">{desc}</p>}
    </div>
  );
}
