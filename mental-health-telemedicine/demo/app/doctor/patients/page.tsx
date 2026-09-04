"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { FileText, Search } from "lucide-react";
import { PageHead, Panel } from "@/components/demo/desk/shell";
import { Badge } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { korDate, won } from "@/lib/demo/util";

const ME = "d1";

export default function PatientsPage() {
  const { bookings, prescriptions } = useDemo();
  const [q, setQ] = useState("");

  const patients = useMemo(() => {
    const map = new Map<string, { name: string; age: number; visits: number; first: number; last: string }>();
    for (const b of bookings.filter((x) => x.doctorId === ME && x.status !== "거절")) {
      const cur = map.get(b.patientName) ?? { name: b.patientName, age: b.patientAge, visits: 0, first: 0, last: b.date };
      cur.visits += 1;
      if (b.type === "초진") cur.first += 1;
      if (b.date > cur.last) cur.last = b.date;
      map.set(b.patientName, cur);
    }
    return [...map.values()].sort((a, b) => b.last.localeCompare(a.last));
  }, [bookings]);

  const filtered = patients.filter((p) => !q.trim() || p.name.includes(q.trim()));
  const [sel, setSel] = useState(patients[0]?.name ?? "");
  const active = filtered.find((p) => p.name === sel) ?? filtered[0];

  const history = bookings
    .filter((b) => b.doctorId === ME && b.patientName === active?.name && b.status !== "거절")
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHead title="환자 상담 이력" desc={`내가 진행한 상담 건만 조회됩니다 · 환자 ${patients.length}명`} />

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Panel>
          <div className="border-b border-line px-4 py-3">
            <div className="flex items-center gap-2 rounded-[12px] border border-line px-3 py-2 focus-within:border-primary">
              <Search className="h-4 w-4 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="환자 이름"
                className="w-full bg-transparent text-[14px] focus:outline-none"
              />
            </div>
          </div>
          <ul className="divide-y divide-line">
            {filtered.map((p) => (
              <li key={p.name}>
                <button
                  onClick={() => setSel(p.name)}
                  className={clsx(
                    "press w-full px-4 py-3 text-left",
                    active?.name === p.name ? "bg-primary-soft" : "hover:bg-page",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold">{p.name}</span>
                    <span className="text-[13px] text-muted">{p.age}세</span>
                    <span className="ml-auto text-[12px] text-muted">{korDate(p.last)}</span>
                  </div>
                  <div className="mt-1 flex gap-1.5">
                    <Badge tone="primary">상담 {p.visits}회</Badge>
                    {p.visits > p.first && <Badge tone="success">재진 {p.visits - p.first}</Badge>}
                  </div>
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="px-4 py-10 text-center text-[13px] text-muted">검색 결과가 없습니다</li>}
          </ul>
        </Panel>

        <Panel title={active ? `${active.name}님 상담 기록` : "상담 기록"}>
          <ul className="divide-y divide-line">
            {history.map((b) => {
              const rx = prescriptions.filter((p) => p.bookingId === b.id);
              return (
                <li key={b.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={b.type === "초진" ? "primary" : "neutral"}>{b.type}</Badge>
                    <span className="text-[14px] font-bold">{korDate(b.date)} {b.time}</span>
                    <span className="text-[13px] text-muted">{b.minutes}분{b.extendedMin ? ` (+${b.extendedMin}분)` : ""}</span>
                    <Badge tone={b.status === "완료" ? "success" : b.status === "확정" ? "primary" : "warning"} className="ml-auto">{b.status}</Badge>
                    <span className="w-[84px] text-right text-[13px] font-semibold tabular-nums">{won(b.fee)}</span>
                  </div>

                  {b.intake && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {b.intake.symptoms.map((s) => (
                        <span key={s} className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold text-muted">{s}</span>
                      ))}
                      <span className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold text-muted">{b.intake.meds}</span>
                    </div>
                  )}

                  {b.summary && <p className="mt-2.5 rounded-[12px] bg-page px-4 py-3 text-[14px] leading-relaxed">{b.summary}</p>}

                  {rx.map((p) => (
                    <p key={p.id} className="mt-2 flex items-start gap-2 text-[13px] text-primary">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0" />
                      {p.items.map((i) => `${i.product} ${i.days}일분`).join(" · ")}
                    </p>
                  ))}
                </li>
              );
            })}
            {history.length === 0 && <li className="px-5 py-12 text-center text-[14px] text-muted">상담 기록이 없습니다</li>}
          </ul>
        </Panel>
      </div>
    </>
  );
}
