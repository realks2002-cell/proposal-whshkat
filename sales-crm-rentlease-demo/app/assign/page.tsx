"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Shuffle, UserPlus, History } from "lucide-react";
import { useStore, useMaps } from "@/lib/store";
import { PageHead, Panel, Th, Td, Pill, Select, Btn, EmptyState, Tag, Bar } from "@/components/ui";

export default function AssignPage() {
  const { db, assign, say } = useStore();
  const { repMap, mediaMap, campMap } = useMaps();
  const [sel, setSel] = useState<string[]>([]);
  const [target, setTarget] = useState("");

  const pool = useMemo(() => db.leads.filter((l) => !l.repId && !l.isOpen), [db.leads]);
  const reps = db.reps.filter((r) => r.role !== "관리자" && r.active);
  const allChecked = pool.length > 0 && sel.length === pool.length;

  const load = reps.map((r) => ({
    rep: r,
    n: db.leads.filter((l) => l.repId === r.id && !["계약완료", "계약취소", "진행의사없음", "결번·중복"].includes(l.status)).length,
  }));
  const maxLoad = Math.max(...load.map((l) => l.n), 1);

  const history = db.leads
    .flatMap((l) => l.events.filter((e) => e.type === "배정" || e.type === "획득").map((e) => ({ lead: l, e })))
    .sort((a, b) => b.e.ts - a.e.ts)
    .slice(0, 14);

  const autoAssign = () => {
    if (!sel.length) return;
    const order = [...reps].sort((a, b) => {
      const la = load.find((x) => x.rep.id === a.id)!.n;
      const lb = load.find((x) => x.rep.id === b.id)!.n;
      return la - lb;
    });
    sel.forEach((id, i) => assign([id], order[i % order.length].id, "자동배정"));
    say(`${sel.length}건을 순번제로 자동 배분했습니다`);
    setSel([]);
  };

  const manualAssign = () => {
    if (!sel.length || !target) return;
    assign(sel, target, "수동배정");
    say(`${sel.length}건을 ${repMap.get(target)?.name} 담당으로 배정했습니다`);
    setSel([]);
    setTarget("");
  };

  return (
    <>
      <PageHead title="DB 배분" sub={`미배정 ${pool.length}건 · 선택 ${sel.length}건`} />

      <div className="mb-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel
          title="미배정 DB"
          sub="체크 후 자동배정(순번제) 또는 담당자를 지정해 수동배정"
          icon={<Shuffle className="h-3.5 w-3.5" />}
          bodyClass="p-0"
          right={
            <>
              <Btn size="sm" variant="outline" onClick={autoAssign} disabled={!sel.length}>
                자동배정 (순번제)
              </Btn>
              <Select value={target} onChange={(e) => setTarget(e.target.value)} className="h-[28px] w-[124px] text-[12px]">
                <option value="">담당자 선택</option>
                {reps.map((r) => (
                  <option key={r.id} value={r.id}>{r.name} · {r.team}</option>
                ))}
              </Select>
              <Btn size="sm" variant="primary" onClick={manualAssign} disabled={!sel.length || !target}>
                수동배정
              </Btn>
            </>
          }
        >
          {pool.length === 0 ? (
            <EmptyState text="미배정 DB가 없습니다" sub="새로 인입되는 광고 DB가 이 목록에 쌓입니다" />
          ) : (
            <div className="max-h-[440px] overflow-auto">
              <table className="w-full border-collapse">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <Th className="w-9">
                      <input
                        type="checkbox"
                        checked={allChecked}
                        onChange={(e) => setSel(e.target.checked ? pool.map((l) => l.id) : [])}
                        className="h-3.5 w-3.5 cursor-pointer accent-[#0051D5]"
                        aria-label="전체 선택"
                      />
                    </Th>
                    <Th>Lead ID</Th>
                    <Th>고객명</Th>
                    <Th>연락처</Th>
                    <Th>문의차량</Th>
                    <Th>유입매체</Th>
                    <Th>캠페인</Th>
                    <Th>등록일</Th>
                  </tr>
                </thead>
                <tbody>
                  {pool.map((l) => {
                    const on = sel.includes(l.id);
                    return (
                      <tr key={l.id} className={on ? "bg-primary-soft/60" : "transition-colors hover:bg-soft"}>
                        <Td>
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={(e) => setSel((s) => (e.target.checked ? [...s, l.id] : s.filter((x) => x !== l.id)))}
                            className="h-3.5 w-3.5 cursor-pointer accent-[#0051D5]"
                            aria-label={`${l.name} 선택`}
                          />
                        </Td>
                        <Td>
                          <Link href={`/leads/${l.id}`} className="font-semibold text-primary hover:underline">{l.id}</Link>
                        </Td>
                        <Td className="font-semibold">{l.name}</Td>
                        <Td className="tnum text-muted-strong">{l.phone}</Td>
                        <Td>{l.car}</Td>
                        <Td>{mediaMap.get(l.mediaId)?.name}</Td>
                        <Td className="text-muted">{campMap.get(l.campaignId)?.name}</Td>
                        <Td className="tnum text-muted">{l.createdAt}</Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="담당자별 진행중 보유량" sub="자동배정은 보유량이 적은 순으로 순환합니다" icon={<UserPlus className="h-3.5 w-3.5" />}>
          <div className="space-y-2.5">
            {load
              .sort((a, b) => a.n - b.n)
              .map(({ rep, n }) => (
                <div key={rep.id} className="grid grid-cols-[92px_1fr_38px] items-center gap-2.5">
                  <div className="leading-tight">
                    <div className="text-[12.5px] font-semibold text-ink">{rep.name}</div>
                    <div className="text-[10px] text-muted">{rep.team} · {rep.role}</div>
                  </div>
                  <Bar value={n} max={maxLoad} tone={n >= maxLoad ? "accent" : "primary"} />
                  <span className="tnum text-right text-[12px] font-bold">{n}건</span>
                </div>
              ))}
          </div>
        </Panel>
      </div>

      <Panel title="배정 이력" sub="자동·수동 배정과 오픈DB 획득이 모두 기록됩니다" icon={<History className="h-3.5 w-3.5" />} bodyClass="p-0">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>일시</Th>
              <Th>Lead ID</Th>
              <Th>고객명</Th>
              <Th>유형</Th>
              <Th>담당자</Th>
              <Th>내용</Th>
              <Th>현재 상태</Th>
            </tr>
          </thead>
          <tbody>
            {history.map(({ lead, e }) => (
              <tr key={lead.id + e.id} className="transition-colors hover:bg-soft">
                <Td className="tnum text-muted">{e.at}</Td>
                <Td>
                  <Link href={`/leads/${lead.id}`} className="font-semibold text-primary hover:underline">{lead.id}</Link>
                </Td>
                <Td className="font-semibold">{lead.name}</Td>
                <Td><Tag tone={e.mode === "오픈DB 획득" ? "danger" : e.mode === "자동배정" ? "primary" : "soft"}>{e.mode ?? e.type}</Tag></Td>
                <Td className="font-semibold">{repMap.get(e.repId ?? "")?.name}</Td>
                <Td className="text-muted">{e.text}</Td>
                <Td><Pill kind={lead.status} /></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
