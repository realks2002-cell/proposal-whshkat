"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { ALL_CONSULTS } from "@/lib/demo/data";
import { korDate, won } from "@/lib/demo/util";

type State = "전체" | "예정" | "완료" | "취소" | "미연결";

export default function AdminConsults() {
  const { bookings } = useDemo();
  const [state, setState] = useState<State>("전체");

  const rows = useMemo(() => {
    const fromBookings = bookings.map((b) => ({
      id: b.id,
      at: `${b.date} ${b.time}`,
      patient: b.patientName,
      doctor: b.doctorName,
      type: b.type,
      minutes: b.status === "완료" ? b.minutes + (b.extendedMin ?? 0) : 0,
      state: b.status === "완료" ? "완료" : b.status === "거절" ? "취소" : "예정",
      fee: b.fee,
    }));
    const legacy = ALL_CONSULTS.map((c) => ({ ...c, fee: 0 }));
    return [...fromBookings, ...legacy].sort((a, b) => b.at.localeCompare(a.at));
  }, [bookings]);

  const list = rows.filter((r) => state === "전체" || r.state === state);
  const count = (s: State) => (s === "전체" ? rows.length : rows.filter((r) => r.state === s).length);

  return (
    <>
      <PageHead title="상담 관리" desc={`전체 ${rows.length}건`} />

      <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="예정" value={`${count("예정")}건`} />
        <Stat label="완료" value={`${count("완료")}건`} tone="success" />
        <Stat label="취소" value={`${count("취소")}건`} tone="warning" />
        <Stat label="미연결" value={`${count("미연결")}건`} tone="danger" />
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {(["전체", "예정", "완료", "취소", "미연결"] as State[]).map((s) => (
          <button
            key={s}
            onClick={() => setState(s)}
            className={clsx(
              "press rounded-full px-3.5 py-2 text-[13px] font-semibold",
              state === s ? "bg-primary text-white" : "bg-surface text-muted hover:text-ink",
            )}
          >
            {s} {count(s)}
          </button>
        ))}
      </div>

      <Panel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="px-5 py-3 font-semibold">일시</th>
                <th className="px-5 py-3 font-semibold">환자</th>
                <th className="px-5 py-3 font-semibold">담당 의사</th>
                <th className="px-5 py-3 font-semibold">유형</th>
                <th className="px-5 py-3 font-semibold">상담 시간</th>
                <th className="px-5 py-3 font-semibold">상담료</th>
                <th className="px-5 py-3 font-semibold">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((r) => (
                <tr key={r.id} className="hover:bg-page">
                  <td className="px-5 py-3 tabular-nums">{`${korDate(r.at.slice(0, 10))} ${r.at.slice(11)}`}</td>
                  <td className="px-5 py-3 font-semibold">{r.patient}</td>
                  <td className="px-5 py-3">{r.doctor}</td>
                  <td className="px-5 py-3">{r.type}</td>
                  <td className="px-5 py-3 tabular-nums">{r.minutes > 0 ? `${r.minutes}분` : "-"}</td>
                  <td className="px-5 py-3 tabular-nums">{r.fee > 0 ? won(r.fee) : "-"}</td>
                  <td className="px-5 py-3">
                    <Badge tone={r.state === "완료" ? "success" : r.state === "예정" ? "primary" : r.state === "취소" ? "neutral" : "danger"}>
                      {r.state}
                    </Badge>
                  </td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-14 text-center text-[14px] text-muted">해당 상태의 상담이 없습니다</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
