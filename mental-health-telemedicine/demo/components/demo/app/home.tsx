"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin, ChevronRight } from "lucide-react";
import { clsx } from "clsx";
import { DOCTORS, SPECIALTIES, type Specialty } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { Avatar, Badge, Stars } from "@/components/demo/ui";
import { won } from "@/lib/demo/util";
import { PATIENT } from "@/lib/demo/nav";

type Sort = "평점순" | "후기순" | "상담료순";

export function HomeScreen({ onPick }: { onPick: (id: string) => void }) {
  const { reviews } = useDemo();
  const [filter, setFilter] = useState<Specialty | null>(null);
  const [sort, setSort] = useState<Sort>("평점순");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const d of DOCTORS) m[d.id] = reviews.filter((r) => r.doctorId === d.id && r.visible).length + d.reviewCount;
    return m;
  }, [reviews]);

  const list = useMemo(() => {
    let arr = DOCTORS.filter((d) => (!filter || d.specialties.includes(filter)));
    if (q.trim()) {
      const k = q.trim();
      arr = arr.filter((d) => d.name.includes(k) || d.hospital.includes(k) || d.specialties.some((s) => s.includes(k)));
    }
    return [...arr].sort((a, b) =>
      sort === "평점순" ? b.rating - a.rating : sort === "후기순" ? counts[b.id] - counts[a.id] : a.firstFee - b.firstFee,
    );
  }, [filter, sort, q, counts]);

  return (
    <div>
      <div className="bg-primary px-4 pb-6 pt-4 text-white">
        <p className="text-[13px] font-medium text-white/70">{PATIENT.name}님</p>
        <h1 className="mt-1 text-[20px] font-bold leading-tight tracking-tight">
          오늘은 어떤 이야기를
          <br />
          나눠볼까요
        </h1>
        <div className="mt-4 flex items-center gap-2 rounded-[12px] bg-white px-3 py-2.5">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="의사·병원·증상 검색"
            className="w-full bg-transparent text-[14px] text-ink placeholder:text-muted/70 focus:outline-none"
          />
        </div>
      </div>

      <div className="no-scrollbar -mt-3 flex gap-1.5 overflow-x-auto rounded-t-[16px] bg-bg px-4 pb-3 pt-4">
        <FilterChip active={filter === null} onClick={() => setFilter(null)}>전체</FilterChip>
        {SPECIALTIES.map((s) => (
          <FilterChip key={s} active={filter === s} onClick={() => setFilter(filter === s ? null : s)}>
            {s}
          </FilterChip>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 pb-2">
        <span className="text-[13px] font-semibold text-muted">의사 {list.length}명</span>
        <div className="flex items-center gap-1">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted" />
          {(["평점순", "후기순", "상담료순"] as Sort[]).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={clsx("press rounded-full px-2 py-1 text-[12px] font-semibold", sort === s ? "bg-soft text-ink" : "text-muted hover:text-ink")}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <ul className="space-y-2 px-4 pb-6">
        {list.map((d, i) => (
          <li key={d.id} className="rise" style={{ animationDelay: `${i * 40}ms` }}>
            <button
              onClick={() => onPick(d.id)}
              className="press w-full rounded-[16px] border border-line bg-surface p-3 text-left hover:border-primary"
            >
              <div className="flex gap-3">
                <Avatar initial={d.initial} tone={d.tone} size={52} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-bold">{d.name}</span>
                    <span className="text-[12px] text-muted">전문의 {d.years}년</span>
                  </div>
                  <p className="truncate text-[12px] text-muted">{d.hospital}</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Stars value={d.rating} size={12} />
                    <span className="text-[12px] font-bold">{d.rating.toFixed(1)}</span>
                    <span className="text-[12px] text-muted">후기 {counts[d.id]}</span>
                  </div>
                </div>
                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted" />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-1">
                {d.specialties.map((s) => (
                  <Badge key={s} tone="primary">{s}</Badge>
                ))}
                <span className="ml-auto flex items-center gap-1 text-[11px] text-muted">
                  <MapPin className="h-3 w-3" />{d.region}
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-2 rounded-[10px] bg-page px-2.5 py-1.5 text-[12px]">
                <span className="text-muted">초진 30분</span>
                <span className="font-bold">{won(d.firstFee)}</span>
                <span className="ml-auto text-muted">재진 15분</span>
                <span className="font-bold">{won(d.followFee)}</span>
              </div>
            </button>
          </li>
        ))}
        {list.length === 0 && (
          <li className="rounded-[16px] border border-dashed border-line px-4 py-10 text-center text-[13px] text-muted">
            조건에 맞는 의사가 없습니다
          </li>
        )}
      </ul>
    </div>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "press shrink-0 rounded-full border px-3 py-1.5 text-[13px] font-semibold",
        active ? "border-primary bg-primary text-white" : "border-line bg-surface text-muted hover:border-primary hover:text-primary",
      )}
    >
      {children}
    </button>
  );
}
