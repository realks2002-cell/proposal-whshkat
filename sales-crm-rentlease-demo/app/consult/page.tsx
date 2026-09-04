"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { PhoneCall, Clock, CheckCircle2, PhoneOff } from "lucide-react";
import { useStore, useMaps, TODAY } from "@/lib/store";
import { PageHead, Panel, Th, Td, Pill, Btn, Input, Select, EmptyState, Tag } from "@/components/ui";
import { todayCalls } from "@/lib/stats";
import type { CallResult } from "@/lib/types";

const RESULTS: { r: CallResult; tone: string }[] = [
  { r: "통화성공", tone: "border-primary bg-primary text-white hover:bg-primary-hover" },
  { r: "1차부재", tone: "border-line bg-surface text-muted-strong hover:bg-soft" },
  { r: "2차부재", tone: "border-line bg-surface text-muted-strong hover:bg-soft" },
  { r: "3차부재", tone: "border-[#F2C9C9] bg-danger-soft text-danger hover:bg-[#FBE5E5]" },
  { r: "상담중", tone: "border-[#C6D2E6] bg-dark-soft text-dark hover:bg-[#DDE5F1]" },
  { r: "진행의사없음", tone: "border-line bg-surface text-muted hover:bg-soft" },
];

export default function ConsultPage() {
  const { db, me, logCall, say } = useStore();
  const { repMap, mediaMap } = useMaps();
  const [scope, setScope] = useState<"me" | "all">("me");
  const [active, setActive] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [next, setNext] = useState("");

  const all = todayCalls(db, TODAY);
  const list = useMemo(() => (scope === "me" ? all.filter((l) => l.repId === me.id) : all), [all, scope, me.id]);

  const mine = db.leads.filter((l) => l.repId === me.id);
  const 진행중 = mine.filter((l) => ["신규", "상담중", "부재", "견적발송"].includes(l.status));

  const run = (leadId: string, r: CallResult) => {
    logCall(leadId, r, note.trim(), next ? `${TODAY} ${next}` : null);
    say(`${r} 처리 — 이력에 기록되었습니다`);
    setNote("");
    setNext("");
    setActive(null);
  };

  return (
    <>
      <PageHead
        title="상담 관리"
        sub={`${TODAY.replace(/-/g, ".")} 재통화 예약 ${list.length}건 · 내 진행중 ${진행중.length}건`}
        right={
          <Select value={scope} onChange={(e) => setScope(e.target.value as "me" | "all")} className="h-[30px] w-[128px] text-[12px]">
            <option value="me">내 담당만</option>
            <option value="all">전체 담당자</option>
          </Select>
        }
      />

      <div className="grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel
          title="오늘 할 일"
          sub="재통화 예약 시각순 · 결과 버튼을 누르면 부재 차수가 자동 증가합니다"
          icon={<PhoneCall className="h-3.5 w-3.5" />}
          bodyClass="p-0"
        >
          {list.length === 0 ? (
            <EmptyState text="오늘 예약된 재통화가 없습니다" sub="상담 기록 저장 시 재통화 시각을 지정하면 여기에 표시됩니다" />
          ) : (
            <ul className="divide-y divide-line">
              {list.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id} className={clsx("px-4 py-3 transition-colors", on ? "bg-soft" : "hover:bg-soft/60")}>
                    <div className="flex items-center gap-3">
                      <div className="flex w-[52px] shrink-0 flex-col items-center rounded-[5px] border border-line bg-surface py-1">
                        <Clock className="h-3 w-3 text-muted" />
                        <span className="tnum text-[12px] font-bold text-ink">{l.nextCallAt?.slice(11)}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Link href={`/leads/${l.id}`} className="text-[13px] font-bold text-ink hover:text-primary hover:underline">
                            {l.name}
                          </Link>
                          <Pill kind={l.status} />
                          {l.absent > 0 && <Tag tone="accent">{l.absent}차 부재</Tag>}
                          {l.openCount > 0 && <Tag tone="danger">오픈 {l.openCount}회 경유</Tag>}
                        </div>
                        <div className="mt-0.5 truncate text-[11.5px] text-muted">
                          <span className="tnum">{l.phone}</span> · {l.car} · {mediaMap.get(l.mediaId)?.name} · 담당 {repMap.get(l.repId!)?.name}
                        </div>
                      </div>
                      <Btn size="sm" variant={on ? "dark" : "outline"} onClick={() => setActive(on ? null : l.id)}>
                        {on ? "닫기" : "통화 결과 입력"}
                      </Btn>
                    </div>

                    {on && (
                      <div className="anim-in mt-3 rounded-[6px] border border-line bg-surface p-3">
                        <div className="mb-2.5 grid grid-cols-6 gap-1.5">
                          {RESULTS.map(({ r, tone }) => (
                            <button
                              key={r}
                              onClick={() => run(l.id, r)}
                              className={clsx(
                                "rounded-[5px] border px-1.5 py-2 text-[11.5px] font-semibold transition-colors duration-150",
                                tone
                              )}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="상담 메모 (선택)" className="flex-1" />
                          <Input type="time" value={next} onChange={(e) => setNext(e.target.value)} className="w-[118px]" />
                          <span className="whitespace-nowrap text-[11px] text-muted">재통화 예약</span>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <div className="space-y-4">
          <Panel title="내 진행중 고객" sub={`${me.name} · ${me.team}`} icon={<CheckCircle2 className="h-3.5 w-3.5" />} bodyClass="p-0">
            {진행중.length === 0 ? (
              <EmptyState text="진행중인 고객이 없습니다" sub="DB 배분 또는 오픈DB에서 고객을 배정받으세요" />
            ) : (
              <div className="max-h-[300px] overflow-auto">
                <table className="w-full border-collapse">
                  <thead className="sticky top-0 z-10">
                    <tr>
                      <Th>고객명</Th>
                      <Th>문의차량</Th>
                      <Th>상태</Th>
                      <Th>재통화</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {진행중.map((l) => (
                      <tr key={l.id} className="transition-colors hover:bg-soft">
                        <Td>
                          <Link href={`/leads/${l.id}`} className="font-semibold text-ink hover:text-primary hover:underline">{l.name}</Link>
                        </Td>
                        <Td className="text-muted-strong">{l.car}</Td>
                        <Td><Pill kind={l.status} /></Td>
                        <Td className="tnum text-muted">{l.nextCallAt?.slice(11) ?? "-"}</Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>

          <Panel title="부재 단계 현황" sub={`${db.settings.openAbsentStage}차 부재 시 오픈DB로 자동 전환`} icon={<PhoneOff className="h-3.5 w-3.5" />}>
            <div className="space-y-2">
              {[1, 2, 3].map((n) => {
                const rows = db.leads.filter((l) => l.absent === n && l.repId);
                return (
                  <div key={n} className="flex items-center gap-2.5 rounded-[5px] border border-line px-3 py-2">
                    <Tag tone={n === 3 ? "danger" : "accent"}>{n}차 부재</Tag>
                    <span className="text-[11.5px] text-muted">
                      {n === 3 ? "다음 자동전환 대상" : `${3 - n}회 남음`}
                    </span>
                    <span className="tnum ml-auto text-[15px] font-bold text-ink">{rows.length}</span>
                    <span className="text-[11px] text-muted">건</span>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
