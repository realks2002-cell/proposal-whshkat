"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { avatarFallback } from "@/lib/data";

export default function Avatar({
  name,
  src,
  size = 32,
}: {
  name: string;
  src: string;
  size?: number;
}) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const style = { width: size, height: size };

  if (stage === 2) {
    return (
      <span
        style={style}
        className="flex shrink-0 items-center justify-center rounded-full bg-[linear-gradient(155deg,var(--c-accent)_0%,#ffffff_100%)]"
      >
        <User size={size * 0.5} strokeWidth={2} className="text-accentfg" />
      </span>
    );
  }

  return (
    <img
      src={stage === 0 ? src : avatarFallback(name)}
      alt={name}
      style={style}
      onError={() => setStage((s) => (s === 0 ? 1 : 2))}
      className="shrink-0 rounded-full object-cover"
    />
  );
}
