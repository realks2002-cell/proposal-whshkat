"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Inbox, Filter, TrendingUp } from "lucide-react";
import { useStore, useMaps, TODAY } from "@/lib/store";
import { PageHead, Panel, Th, Td, Btn, Select, EmptyState, Tag, Bar } from "@/components/ui";
import { ownerTrail, openStats } from "@/lib/stats";
import { pct } from "@/lib/format";
import { dateToDay } from "@/lib/data";

export default function OpenDbPage() {
  const { db, me, picksToday, pickOpen, say } = useStore();
  const { repMap, mediaMap, campMap } = useMaps();
  const [reason, setReason] = useState("");

  const pool = useMemo(
    () =>
      db.leads
        .filter((l) => l.isOpen && (!reason || l.openReason === reason))
        .sort((a, b) => (a.openedAt! < b.openedAt! ? 1 : -1)),
    [db.leads, reason]
  );
  const os = openStats(db);
  const remain = me.dailyLimit - picksToday;
  const today = dateToDay(TODAY);

  const take = (id: string, name: string) => {
    if (remain <= 0) return;
    pickOpen(id);
    say(`${name} 고객을 가져왔습니다 — 오늘 획득 ${picksToday + 1}/${me.dailyLimit}`);
  };

  return (
    <>
      <PageHead
        title="오픈DB"
        sub={`${db.settings.openAbsentStage}차 부재 / ${db.settings.openIdleDays}일 무접촉 조건으로 매일 ${db.settings.openRunAt} 자동 전환`}
        right={
          <span
            className={
              "inline-flex items-center gap-1.5 rounded-[5px] border px-2.5 py-1.5 text-[12px] font-bold " +
              (remain > 0 ? "border-primary-line bg-primary-soft text-primary" : "border-[#F2C9C9] bg-danger-soft text-danger")
            }
          >
            오늘 획득 {picksToday} / {me.dailyLimit}건
            {remain <= 0 && " · 한도 소진"}
          </span>
        }
      />

      <div className="grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel
          title="가져갈 수 있는 고객"
          sub={`${pool.length}건 · 오픈 전환 최신순`}
          icon={<Inbox className="h-3.5 w-3.5" />}
          bodyClass="p-0"
          right={
            <Select value={reason} onChange={(e) => setReason(e.target.value)} className="h-[28px] w-[132px] text-[12px]">
              <option value="">전체 사유</option>
              <option value="3차부재">3차부재</option>
              <option value="7일 무접촉">7일 무접촉</option>
            </Select>
          }
        >
          {pool.length === 0 ? (
            <EmptyState text="현재 오픈된 DB가 없습니다" sub="자동전환 조건을 충족하면 이 목록에 표시됩니다" />
          ) : (
            <div className="max-h-[560px] overflow-auto">
              <table className="w-full border-collapse">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <Th>Lead ID</Th>
                    <Th>고객명</Th>
                    <Th>문의차량</Th>
                    <Th>유입매체</Th>
                    <Th>오픈 사유</Th>
                    <Th>경유 이력</Th>
                    <Th>대기</Th>
                    <Th className="text-right">액션</Th>
                  </tr>
                </thead>
                <tbody>
                  {pool.map((l) => {
                    const trail = ownerTrail(l);
                    const wait = today - dateToDay(l.openedAt!);
                    return (
                      <tr key={l.id} className="transition-colors hover:bg-soft">
                        <Td>
                          <Link href={`/leads/${l.id}`} className="font-semibold text-primary hover:underline">{l.id}</Link>
                        </Td>
                        <Td>
                          <span className="font-semibold">{l.name}</span>
                          <div className="text-[10.5px] text-muted">{campMap.get(l.campaignId)?.name}</div>
                        </Td>
                        <Td>{l.car}</Td>
                        <Td>{mediaMap.get(l.mediaId)?.name}</Td>
                        <Td><Tag tone="danger">{l.openReason}</Tag></Td>
                        <Td>
                          <span className="flex items-center gap-1">
                            <Tag tone="accent">{l.openCount}번째 오픈</Tag>
                            <Tag>{trail.length}인 경유</Tag>
                          </span>
                        </Td>
                        <Td className="tnum text-muted">{wait === 0 ? "오늘" : `${wait}일`}</Td>
                        <Td className="text-right">
                          <Btn
                            size="sm"
                            variant={remain > 0 ? "primary" : "outline"}
                            disabled={remain <= 0}
                            onClick={() => take(l.id, l.name)}
                            title={remain > 0 ? "내 담당으로 가져오기" : "일일 획득 한도를 모두 사용했습니다"}
                          >
                            가져가기
                          </Btn>
                        </Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <div className="space-y-4">
          <Panel title="사유별 발생 현황" sub="누적 오픈 전환 이력 기준" icon={<Filter className="h-3.5 w-3.5" />}>
            <div className="space-y-2.5">
              {os.byReason.map((r) => (
                <div key={r.reason}>
                  <div className="mb-1 flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-ink">{r.reason}</span>
                    <span className="tnum font-bold text-danger">{r.leads.length}건</span>
                  </div>
                  <Bar value={r.leads.length} max={os.opened.length || 1} tone="danger" />
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
              <Kv label="누적 오픈 고객" value={`${os.opened.length}건`} />
              <Kv label="재획득 완료" value={`${os.picked.length}건`} />
              <Kv label="오픈 후 계약" value={`${os.reContracted.length}건`} tone="success" />
              <Kv label="오픈DB 계약률" value={pct(os.picked.length ? (os.reContracted.length / os.picked.length) * 100 : 0)} tone="success" />
            </div>
          </Panel>

          <Panel title="직원별 획득 현황" sub="오픈DB 가져가기 누적" icon={<TrendingUp className="h-3.5 w-3.5" />} bodyClass="p-0">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <Th>담당자</Th>
                  <Th className="text-right">획득</Th>
                  <Th className="text-right">계약</Th>
                  <Th className="text-right">계약률</Th>
                  <Th className="text-right">오늘</Th>
                </tr>
              </thead>
              <tbody>
                {os.perRep.map(({ rep, picked, contracted, rate }) => (
                  <tr key={rep.id} className={rep.id === me.id ? "bg-primary-soft/50" : "transition-colors hover:bg-soft"}>
                    <Td>
                      <span className="font-semibold">{rep.name}</span>
                      <span className="ml-1 text-[10.5px] text-muted">{rep.team}</span>
                    </Td>
                    <Td className="tnum text-right">{picked.length}</Td>
                    <Td className="tnum text-right">{contracted.length}</Td>
                    <Td className="tnum text-right font-semibold text-success">{pct(rate)}</Td>
                    <Td className="tnum text-right text-muted">
                      {(db.picksToday[rep.id] ?? 0)}/{rep.dailyLimit}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </div>
    </>
  );
}

function Kv({ label, value, tone = "ink" }: { label: string; value: string; tone?: "ink" | "success" }) {
  return (
    <div>
      <div className="text-[10.5px] text-muted">{label}</div>
      <div className={`tnum text-[15px] font-bold ${tone === "success" ? "text-success" : "text-ink"}`}>{value}</div>
    </div>
  );
}
