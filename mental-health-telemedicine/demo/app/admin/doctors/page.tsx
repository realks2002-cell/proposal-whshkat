"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Check, X, BadgeCheck } from "lucide-react";
import { PageHead, Panel } from "@/components/demo/desk/shell";
import { Badge, Button } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { korDate } from "@/lib/demo/util";

type Tab = "전체" | "대기" | "승인" | "반려";

export default function AdminDoctors() {
  const { applicants, decideApplicant, notify } = useDemo();
  const [tab, setTab] = useState<Tab>("대기");

  const list = applicants.filter((a) => tab === "전체" || a.status === tab);
  const count = (s: Tab) => (s === "전체" ? applicants.length : applicants.filter((a) => a.status === s).length);

  return (
    <>
      <PageHead title="의사 회원 관리" desc={`가입 신청 ${count("대기")}건 대기 중`} />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {(["대기", "승인", "반려", "전체"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              "press rounded-full px-3.5 py-2 text-[13px] font-semibold",
              tab === t ? "bg-primary text-white" : "bg-surface text-muted hover:text-ink",
            )}
          >
            {t} {count(t)}
          </button>
        ))}
      </div>

      <Panel>
        <ul className="divide-y divide-line">
          {list.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-primary-soft text-[15px] font-bold text-primary">
                {a.name.slice(0, 1)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[15px] font-bold">{a.name}</span>
                  <span className="text-[13px] text-muted">전문의 {a.years}년</span>
                  <Badge
                    tone={a.status === "승인" ? "success" : a.status === "반려" ? "danger" : "warning"}
                  >
                    {a.status === "승인" && <BadgeCheck className="h-3 w-3" />}
                    {a.status}
                  </Badge>
                </span>
                <span className="mt-0.5 block text-[13px] text-muted">
                  {a.hospital} · {a.specialty} · 면허 {a.license}
                </span>
              </span>
              <span className="text-[13px] text-muted">신청 {korDate(a.appliedAt)}</span>
              {a.status === "대기" ? (
                <span className="flex gap-2">
                  <Button size="sm" onClick={() => { decideApplicant(a.id, "승인"); notify(`${a.name} 원장 가입을 승인했습니다`); }}>
                    <Check className="h-3.5 w-3.5" />승인
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => { decideApplicant(a.id, "반려"); notify(`${a.name} 원장 가입을 반려했습니다`); }}>
                    <X className="h-3.5 w-3.5" />반려
                  </Button>
                </span>
              ) : (
                <span className="w-[132px] text-right text-[13px] font-semibold text-muted">처리 완료</span>
              )}
            </li>
          ))}
          {list.length === 0 && <li className="px-5 py-14 text-center text-[14px] text-muted">해당 상태의 신청이 없습니다</li>}
        </ul>
      </Panel>
    </>
  );
}
