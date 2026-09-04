"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Phone, Navigation, Clock, Crosshair } from "lucide-react";
import { AppBar } from "./phone";
import { PHARMACIES } from "@/lib/demo/data";
import { Badge } from "@/components/demo/ui";

export function PharmacyScreen() {
  const [sel, setSel] = useState(PHARMACIES[0].id);

  return (
    <div>
      <AppBar title="주변 약국" />

      <div className="relative h-[236px] overflow-hidden border-b border-line bg-[#DCE7EA]">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgba(255,255,255,.65) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.65) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <span className="absolute left-0 top-[38%] h-6 w-full bg-white/70" />
        <span className="absolute left-[46%] top-0 h-full w-5 bg-white/70" />
        <span className="absolute left-[8%] top-[72%] h-3 w-[70%] rotate-[-8deg] bg-white/55" />
        <span className="absolute left-[62%] top-[8%] h-[36%] w-[26%] rounded-[6px] bg-[#CBDCDF]" />
        <span className="absolute left-[10%] top-[52%] h-[24%] w-[22%] rounded-[6px] bg-[#CBDCDF]" />

        {PHARMACIES.map((p) => {
          const active = sel === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSel(p.id)}
              aria-label={p.name}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={clsx(
                "press absolute -translate-x-1/2 -translate-y-full",
                active ? "z-20" : "z-10",
              )}
            >
              <span
                className={clsx(
                  "flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold shadow-sm",
                  active ? "bg-primary text-white" : "bg-white text-ink",
                )}
              >
                {p.name.slice(0, 4)}
              </span>
              <span className={clsx("mx-auto block h-2 w-2 rotate-45", active ? "bg-primary" : "bg-white")} style={{ marginTop: -3 }} />
            </button>
          );
        })}

        <span className="absolute left-[46%] top-[46%] z-20 -translate-x-1/2 -translate-y-1/2">
          <span className="pulse-ring absolute inset-0 -m-2.5 rounded-full bg-primary/25" />
          <span className="relative block h-3.5 w-3.5 rounded-full border-[3px] border-white bg-primary shadow" />
        </span>

        <button
          aria-label="현재 위치"
          className="press absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-md hover:text-primary"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      <ul className="divide-y divide-line">
        {PHARMACIES.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => setSel(p.id)}
              className={clsx("press w-full px-4 py-3 text-left", sel === p.id ? "bg-primary-soft" : "hover:bg-page")}
            >
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold">{p.name}</span>
                {p.open ? <Badge tone="success">영업 중</Badge> : <Badge tone="neutral">영업 종료</Badge>}
                <span className="ml-auto text-[13px] font-semibold text-primary">
                  {p.distance < 1000 ? `${p.distance}m` : `${(p.distance / 1000).toFixed(1)}km`}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3 text-[12px] text-muted">
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.hours}</span>
                <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{p.phone}</span>
              </div>
              {sel === p.id && (
                <div className="mt-2.5 flex gap-2">
                  <span className="press flex flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-primary py-2 text-[13px] font-semibold text-white">
                    <Phone className="h-3.5 w-3.5" />전화하기
                  </span>
                  <span className="press flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-surface py-2 text-[13px] font-semibold">
                    <Navigation className="h-3.5 w-3.5" />길찾기
                  </span>
                </div>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
