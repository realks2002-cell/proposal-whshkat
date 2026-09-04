"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoTopBar({ active }: { active?: "home" | "submit" | "admin" }) {
  const items: { href: string; label: string; key: "home" | "submit" | "admin" }[] = [
    { href: "/franchise-data-2867a7/demo", label: "데모 홈", key: "home" },
    { href: "/franchise-data-2867a7/demo/submit", label: "정보 입력", key: "submit" },
    { href: "/franchise-data-2867a7/demo/admin", label: "관리자", key: "admin" },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/franchise-data-2867a7"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          제안서로 돌아가기
        </Link>
        <nav className="flex items-center gap-1">
          {items.map((it) => (
            <Link
              key={it.key}
              href={it.href}
              className={cn(
                "rounded-[5px] px-3 py-1.5 text-sm transition-colors",
                active === it.key
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-soft hover:text-ink",
              )}
            >
              {it.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-1 block text-xs font-medium text-muted">
      {children}
      {required && <span className="ml-0.5 text-primary">*</span>}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-9 w-full rounded-[5px] border border-line bg-surface px-3 text-sm text-ink outline-none transition-colors",
        "placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20",
        props.className,
      )}
    />
  );
}

export function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "h-9 w-full rounded-[5px] border border-line bg-surface px-2.5 text-sm text-ink outline-none transition-colors",
        "focus:border-primary focus:ring-2 focus:ring-primary/20",
        props.className,
      )}
    />
  );
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-[5px] border border-line bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors",
        "placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20",
        props.className,
      )}
    />
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "primary" | "accent" | "success" | "warning";
}) {
  const tones: Record<string, string> = {
    neutral: "bg-soft text-muted",
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[5px] px-2 py-0.5 text-xs font-medium",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
