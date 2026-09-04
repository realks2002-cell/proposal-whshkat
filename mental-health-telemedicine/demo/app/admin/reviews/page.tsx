"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge, Stars, Toggle } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { DOCTORS } from "@/lib/demo/data";
import { korDate } from "@/lib/demo/util";

type Filter = "전체" | "노출" | "비노출" | "낮은 평점";

export default function AdminReviews() {
  const { reviews, toggleReview, notify } = useDemo();
  const [filter, setFilter] = useState<Filter>("전체");

  const list = reviews.filter((r) =>
    filter === "전체" ? true : filter === "노출" ? r.visible : filter === "비노출" ? !r.visible : r.rating <= 3,
  );
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1);

  return (
    <>
      <PageHead title="후기 관리" desc={`등록 후기 ${reviews.length}건`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="전체 후기" value={`${reviews.length}건`} />
        <Stat label="노출 중" value={`${reviews.filter((r) => r.visible).length}건`} tone="success" />
        <Stat label="비노출" value={`${reviews.filter((r) => !r.visible).length}건`} tone="danger" />
        <Stat label="평균 평점" value={avg.toFixed(2)} tone="warning" />
      </div>

      <div className="my-4 flex flex-wrap gap-1.5">
        {(["전체", "노출", "비노출", "낮은 평점"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(
              "press rounded-full px-3.5 py-2 text-[13px] font-semibold",
              filter === f ? "bg-primary text-white" : "bg-surface text-muted hover:text-ink",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <Panel>
        <ul className="divide-y divide-line">
          {list.map((r) => {
            const d = DOCTORS.find((x) => x.id === r.doctorId);
            return (
              <li key={r.id} className={clsx("flex flex-wrap items-start gap-x-5 gap-y-3 px-5 py-4", !r.visible && "bg-page")}>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <Stars value={r.rating} size={14} />
                    <span className="text-[14px] font-bold">{r.rating}.0</span>
                    <span className="text-[13px] text-muted">{r.author}</span>
                    <Badge tone="neutral">{d?.name ?? "-"}</Badge>
                    <span className="text-[13px] text-muted">{korDate(r.date)}</span>
                    {!r.visible && <Badge tone="danger"><EyeOff className="h-3 w-3" />비노출</Badge>}
                  </span>
                  <span className={clsx("mt-1.5 block whitespace-pre-line text-[14px] leading-relaxed", !r.visible && "text-muted line-through")}>
                    {r.text}
                  </span>
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="flex items-center gap-1 text-[13px] font-semibold text-muted">
                    {r.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    {r.visible ? "노출" : "비노출"}
                  </span>
                  <Toggle
                    on={r.visible}
                    label={`${r.author} 후기 노출`}
                    onChange={() => { toggleReview(r.id); notify(r.visible ? "후기를 비노출 처리했습니다" : "후기를 다시 노출합니다"); }}
                  />
                </span>
              </li>
            );
          })}
          {list.length === 0 && <li className="px-5 py-14 text-center text-[14px] text-muted">조건에 맞는 후기가 없습니다</li>}
        </ul>
      </Panel>
    </>
  );
}
