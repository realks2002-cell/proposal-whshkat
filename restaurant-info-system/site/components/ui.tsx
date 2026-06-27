import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  const variants = {
    default:
      "bg-[#447d9b] text-white hover:bg-[#366379] disabled:bg-[#d7d7d7] disabled:text-white",
    outline:
      "border border-[#d7d7d7] bg-white hover:bg-[#f5f5f5] text-[#091413]",
    ghost: "hover:bg-[#f5f5f5] text-[#091413]",
    destructive: "bg-red-600 text-white hover:bg-red-500",
  };
  const sizes = {
    sm: "h-[27px] px-2.5 text-xs",
    md: "h-[34px] px-3.5 text-[13px]",
    lg: "h-[37px] px-5 text-sm",
    icon: "h-[31px] w-[31px]",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[5px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#447d9b] focus-visible:ring-offset-1 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[5px] border border-[#d7d7d7] bg-white shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-[5px] border border-[#d7d7d7] bg-white px-3 text-sm text-[#091413] outline-none transition-colors placeholder:text-[#9ca3af] focus-visible:ring-2 focus-visible:ring-[#447d9b] focus-visible:border-[#447d9b]",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 rounded-[5px] border border-[#d7d7d7] bg-white px-3 text-sm text-[#091413] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#447d9b]",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
