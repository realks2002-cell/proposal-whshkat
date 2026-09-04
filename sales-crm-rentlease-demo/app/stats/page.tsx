"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Megaphone, Users, Inbox, Download } from "lucide-react";
import { useStore } from "@/lib/store";
import { mediaRows, repRows, openStats } from "@/lib/stats";
import { PageHead, Panel, Th, Td, Bar, Tag, Btn } from "@/components/ui";
import { DrillNum } from "@/lib/drill";
import { manwon, pct, mins, downloadCSV } from "@/lib/format";

const TABS = [
  { key: "media", label: "광고매체 통계", icon: Megaphone },
  { key: "rep", label: "직원별 통계", icon: Users },
  { key: "open", label: "오픈DB 통계", icon: Inbox },
] as const;

export default function StatsPage() {
  const { db } = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("media");

  const m = mediaRows(db);
  const r = repRows(db);
  const o = openStats(db);

  return (
    <>
      <PageHead
        title="통계"
        sub="모든 숫자는 클릭하면 그 숫자를 만든 고객 목록이 열립니다"
        right={
          <Btn
            variant="outline"
            size="sm"
            onClick={() => {
              if (tab === "media")
                downloadCSV("광고매체통계.csv", [
                  ["매체", "광고비", "DB수", "유효DB", "통화", "견적", "계약", "계약률", "CPA", "매출", "기여이익"],
                  ...m.map((x) => [x.name, x.spend, x.leads.length, x.valid.length, x.called.length, x.quoted.length, x.contracted.length, x.rate.toFixed(1), Math.round(x.cpa), x.revenue, x.profit]),
                ]);
              else if (tab === "rep")
                downloadCSV("직원별통계.csv", [
                  ["담당자", "팀", "배정", "통화율", "견적률", "계약률", "최초연락(분)", "재컨택률", "오픈획득", "오픈계약률", "계약", "매출"],
                  ...r.map((x) => [x.name, x.team, x.assigned.length, x.callRate.toFixed(1), x.quoteRate.toFixed(1), x.contractRate.toFixed(1), x.firstContact ?? "", x.recontactRate.toFixed(1), x.picked.length, x.pickContractRate.toFixed(1), x.contracted.length, x.revenue]),
                ]);
              else
                downloadCSV("오픈DB통계.csv", [
                  ["담당자", "획득", "계약", "계약률"],
                  ...o.perRep.map((x) => [x.rep.name, x.picked.length, x.contracted.length, x.rate.toFixed(1)]),
                ]);
            }}
          >
            <Download className="h-3.5 w-3.5" /> CSV 내보내기
          </Btn>
        }
      />

      <div className="mb-4 inline-flex rounded-[6px] border border-line bg-soft p-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          const on = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={clsx(
                "flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12.5px] font-semibold transition-colors duration-150",
                on ? "bg-surface text-ink shadow-[0_1px_2px_rgba(11,28,48,0.10)]" : "text-muted hover:text-ink"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              <span className="text-[11px] font-bold text-muted">
                ({t.key === "media" ? m.length : t.key === "rep" ? r.length : o.perRep.length})
              </span>
            </button>
          );
        })}
      </div>

      {tab === "media" && <MediaTab rows={m} />}
      {tab === "rep" && <RepTab rows={r} />}
      {tab === "open" && <OpenTab o={o} />}
    </>
  );
}

function MediaTab({ rows }: { rows: ReturnType<typeof mediaRows> }) {
  const total = rows.reduce(
    (a, x) => ({
      spend: a.spend + x.spend,
      leads: a.leads + x.leads.length,
      valid: a.valid + x.valid.length,
      called: a.called + x.called.length,
      quoted: a.quoted + x.quoted.length,
      contracted: a.contracted + x.contracted.length,
      revenue: a.revenue + x.revenue,
      profit: a.profit + x.profit,
    }),
    { spend: 0, leads: 0, valid: 0, called: 0, quoted: 0, contracted: 0, revenue: 0, profit: 0 }
  );
  const maxProfit = Math.max(...rows.map((x) => Math.abs(x.profit)), 1);

  return (
    <Panel title="광고매체별 성과" sub="광고비 대비 DB 품질과 계약 전환을 매체 단위로 비교" icon={<Megaphone className="h-3.5 w-3.5" />} bodyClass="p-0">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>매체</Th>
              <Th className="text-right">광고비</Th>
              <Th className="text-right">DB수</Th>
              <Th className="text-right">유효DB</Th>
              <Th className="text-right">통화</Th>
              <Th className="text-right">견적</Th>
              <Th className="text-right">계약</Th>
              <Th className="text-right">계약률</Th>
              <Th className="text-right">CPA</Th>
              <Th className="text-right">매출</Th>
              <Th className="w-[150px]">기여이익</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.id} className="transition-colors hover:bg-soft">
                <Td>
                  <span className="font-semibold">{x.name}</span>
                  <div className="text-[10.5px] text-muted">{x.channel}</div>
                </Td>
                <Td className="tnum text-right text-muted-strong">{manwon(x.spend)}</Td>
                <Td className="text-right"><DrillNum value={x.leads.length} leads={x.leads} title={`${x.name} · DB수`} sub="해당 매체로 인입된 전체 고객" /></Td>
                <Td className="text-right"><DrillNum value={x.valid.length} leads={x.valid} title={`${x.name} · 유효DB`} sub="결번·중복을 제외한 정상 DB" /></Td>
                <Td className="text-right"><DrillNum value={x.called.length} leads={x.called} title={`${x.name} · 통화 연결`} sub="통화 성공 이력이 있는 고객" /></Td>
                <Td className="text-right"><DrillNum value={x.quoted.length} leads={x.quoted} title={`${x.name} · 견적 발송`} sub="견적서가 발송된 고객" /></Td>
                <Td className="text-right"><DrillNum value={x.contracted.length} leads={x.contracted} title={`${x.name} · 계약`} sub="계약이 체결된 고객" /></Td>
                <Td className="tnum text-right font-semibold">{pct(x.rate)}</Td>
                <Td className="tnum text-right">{x.cpa ? manwon(x.cpa) : "-"}</Td>
                <Td className="tnum text-right font-semibold">{manwon(x.revenue)}</Td>
                <Td>
                  <div className="flex items-center gap-1.5">
                    <Bar value={Math.abs(x.profit)} max={maxProfit} tone={x.profit >= 0 ? "success" : "danger"} />
                    <span className={clsx("tnum w-[62px] shrink-0 text-right text-[11.5px] font-bold", x.profit >= 0 ? "text-success" : "text-danger")}>
                      {manwon(x.profit)}
                    </span>
                  </div>
                </Td>
              </tr>
            ))}
            <tr className="bg-soft font-bold">
              <Td className="font-bold">합계</Td>
              <Td className="tnum text-right">{manwon(total.spend)}</Td>
              <Td className="tnum text-right">{total.leads}</Td>
              <Td className="tnum text-right">{total.valid}</Td>
              <Td className="tnum text-right">{total.called}</Td>
              <Td className="tnum text-right">{total.quoted}</Td>
              <Td className="tnum text-right">{total.contracted}</Td>
              <Td className="tnum text-right">{pct((total.contracted / total.leads) * 100)}</Td>
              <Td className="tnum text-right">{manwon(total.spend / Math.max(total.contracted, 1))}</Td>
              <Td className="tnum text-right">{manwon(total.revenue)}</Td>
              <Td className={clsx("tnum text-right", total.profit >= 0 ? "text-success" : "text-danger")}>{manwon(total.profit)}</Td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function RepTab({ rows }: { rows: ReturnType<typeof repRows> }) {
  const maxRev = Math.max(...rows.map((x) => x.revenue), 1);
  return (
    <Panel title="직원별 성과" sub="배정부터 계약까지의 단계별 전환과 응답 속도" icon={<Users className="h-3.5 w-3.5" />} bodyClass="p-0">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>담당자</Th>
              <Th>팀</Th>
              <Th className="text-right">배정수</Th>
              <Th className="text-right">통화율</Th>
              <Th className="text-right">견적률</Th>
              <Th className="text-right">계약률</Th>
              <Th className="text-right">최초연락</Th>
              <Th className="text-right">재컨택률</Th>
              <Th className="text-right">오픈DB 획득</Th>
              <Th className="text-right">오픈DB 계약률</Th>
              <Th className="text-right">계약건수</Th>
              <Th className="w-[140px]">매출</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.id} className="transition-colors hover:bg-soft">
                <Td>
                  <span className="font-semibold">{x.name}</span>
                  {x.role === "팀장" && <Tag tone="primary">팀장</Tag>}
                </Td>
                <Td className="text-muted">{x.team}</Td>
                <Td className="text-right"><DrillNum value={x.assigned.length} leads={x.assigned} title={`${x.name} · 배정 고객`} sub="배정 또는 오픈DB 획득으로 담당한 전체" /></Td>
                <Td className="text-right"><DrillNum value={pct(x.callRate)} leads={x.called} title={`${x.name} · 통화 연결`} sub={`배정 ${x.assigned.length}건 중 통화 성공 ${x.called.length}건`} /></Td>
                <Td className="text-right"><DrillNum value={pct(x.quoteRate)} leads={x.quoted} title={`${x.name} · 견적 발송`} sub={`통화 ${x.called.length}건 중 견적 ${x.quoted.length}건`} /></Td>
                <Td className="text-right"><DrillNum value={pct(x.contractRate)} leads={x.contracted} title={`${x.name} · 계약`} sub={`배정 ${x.assigned.length}건 중 계약 ${x.contracted.length}건`} /></Td>
                <Td className="tnum text-right text-muted-strong">{mins(x.firstContact)}</Td>
                <Td className="text-right"><DrillNum value={pct(x.recontactRate)} leads={x.recontacted} title={`${x.name} · 재컨택`} sub="2회 이상 접촉 기록이 있는 고객" /></Td>
                <Td className="text-right"><DrillNum value={x.picked.length} leads={x.picked} title={`${x.name} · 오픈DB 획득`} sub="오픈DB에서 직접 가져간 고객" /></Td>
                <Td className="text-right"><DrillNum value={pct(x.pickContractRate)} leads={x.pickedContracted} title={`${x.name} · 오픈DB 계약`} sub={`획득 ${x.picked.length}건 중 계약 ${x.pickedContracted.length}건`} /></Td>
                <Td className="text-right"><DrillNum value={x.contracted.length} leads={x.contracted} title={`${x.name} · 계약 건수`} sub="계약 담당자로 확정된 고객" /></Td>
                <Td>
                  <div className="flex items-center gap-1.5">
                    <Bar value={x.revenue} max={maxRev} tone="dark" />
                    <span className="tnum w-[56px] shrink-0 text-right text-[11.5px] font-bold">{manwon(x.revenue)}</span>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function OpenTab({ o }: { o: ReturnType<typeof openStats> }) {
  const maxPick = Math.max(...o.perRep.map((x) => x.picked.length), 1);
  const distMax = Math.max(...o.dist.map((d) => d.leads.length), 1);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-3">
        <Card label="오픈 발생 건수" value={o.opened.length} leads={o.opened} title="오픈DB 발생" sub="오픈 전환 이력이 있는 전체 고객" />
        <Card label="재획득 완료" value={o.picked.length} leads={o.picked} title="오픈DB 재획득" sub="다른 담당자가 가져간 고객" />
        <Card label="오픈 후 견적" value={o.reQuoted.length} leads={o.reQuoted} title="오픈DB 견적" sub="재획득 이후 견적서가 발송된 고객" />
        <Card label="오픈 후 계약" value={o.reContracted.length} leads={o.reContracted} title="오픈DB 계약" sub="재획득 이후 계약이 체결된 고객" tone="success" />
      </div>

      <div className="grid grid-cols-[1fr_1fr] gap-4">
        <Panel title="사유별 발생" sub="오픈 전환을 유발한 조건" icon={<Inbox className="h-3.5 w-3.5" />}>
          <div className="space-y-3">
            {o.byReason.map((r) => (
              <div key={r.reason}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-ink">{r.reason}</span>
                  <DrillNum
                    value={r.leads.length}
                    leads={r.leads}
                    suffix="건"
                    title={`오픈DB · ${r.reason}`}
                    sub={`${r.reason} 조건으로 오픈된 고객`}
                    className="tnum text-[12.5px] font-bold text-danger underline decoration-dotted decoration-[#F2C9C9] underline-offset-[3px] hover:text-ink"
                  />
                </div>
                <Bar value={r.leads.length} max={o.opened.length || 1} tone="danger" />
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3">
            <Kv label="재상담 진입" value={`${o.reConsult.length}건`} />
            <Kv label="오픈DB 계약률" value={pct(o.picked.length ? (o.reContracted.length / o.picked.length) * 100 : 0)} tone="success" />
            <Kv label="등록일→계약 평균" value={`${o.avgDays.toFixed(1)}일`} />
          </div>
        </Panel>

        <Panel title="몇 번째 재배정에서 계약됐나" sub="오픈DB 계약 건의 오픈 회차 분포" icon={<Inbox className="h-3.5 w-3.5" />}>
          <div className="space-y-3">
            {o.dist.map((d) => (
              <div key={d.n}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-ink">{d.n}회차 오픈 후 계약</span>
                  <DrillNum
                    value={d.leads.length}
                    leads={d.leads}
                    suffix="건"
                    title={`${d.n}회차 오픈 후 계약`}
                    sub={`오픈DB를 ${d.n}번 거친 뒤 계약된 고객`}
                    className="tnum text-[12.5px] font-bold text-success underline decoration-dotted decoration-[#BFE6D4] underline-offset-[3px] hover:text-ink"
                  />
                </div>
                <Bar value={d.leads.length} max={distMax} tone="success" />
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-line pt-3 text-[12px] text-muted-strong">
            오픈DB 계약 {o.reContracted.length}건 중{" "}
            <span className="font-bold text-ink">
              {o.dist[0].leads.length}건은 1회차, {o.dist[1].leads.length}건은 2회차
            </span>{" "}
            재배정에서 성사
          </div>
        </Panel>
      </div>

      <Panel title="직원별 오픈DB 성과" sub="획득 수 대비 재상담·견적·계약 전환" icon={<Users className="h-3.5 w-3.5" />} bodyClass="p-0">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>담당자</Th>
              <Th>팀</Th>
              <Th className="text-right">획득수</Th>
              <Th className="text-right">재상담</Th>
              <Th className="text-right">견적</Th>
              <Th className="text-right">계약</Th>
              <Th className="text-right">오픈DB 계약률</Th>
              <Th className="w-[150px]">획득 비중</Th>
            </tr>
          </thead>
          <tbody>
            {o.perRep.map(({ rep, picked, contracted, rate }) => {
              const consulted = picked.filter((l) => l.events.some((e) => e.type === "상담" && e.repId === rep.id));
              const quoted = picked.filter((l) => l.events.some((e) => e.type === "견적" && e.repId === rep.id));
              return (
                <tr key={rep.id} className="transition-colors hover:bg-soft">
                  <Td className="font-semibold">{rep.name}</Td>
                  <Td className="text-muted">{rep.team}</Td>
                  <Td className="text-right"><DrillNum value={picked.length} leads={picked} title={`${rep.name} · 오픈DB 획득`} sub="오픈DB에서 가져간 고객" /></Td>
                  <Td className="text-right"><DrillNum value={consulted.length} leads={consulted} title={`${rep.name} · 오픈DB 재상담`} sub="획득 후 상담이 진행된 고객" /></Td>
                  <Td className="text-right"><DrillNum value={quoted.length} leads={quoted} title={`${rep.name} · 오픈DB 견적`} sub="획득 후 견적이 발송된 고객" /></Td>
                  <Td className="text-right"><DrillNum value={contracted.length} leads={contracted} title={`${rep.name} · 오픈DB 계약`} sub="획득 후 계약된 고객" /></Td>
                  <Td className="tnum text-right font-semibold text-success">{pct(rate)}</Td>
                  <Td><Bar value={picked.length} max={maxPick} tone="primary" /></Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function Card({
  label, value, leads, title, sub, tone = "ink",
}: {
  label: string; value: number; leads: ReturnType<typeof openStats>["opened"]; title: string; sub: string; tone?: "ink" | "success";
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
      <div className="text-[12.5px] font-semibold text-ink">{label}</div>
      <div className="mt-2">
        <DrillNum
          value={value}
          leads={leads}
          suffix="건"
          title={title}
          sub={sub}
          className={clsx(
            "tnum text-[30px] font-bold leading-none tracking-tight underline decoration-primary-line decoration-dotted underline-offset-[5px] transition-colors hover:text-primary",
            tone === "success" ? "text-success" : "text-ink"
          )}
        />
      </div>
    </div>
  );
}

function Kv({ label, value, tone = "ink" }: { label: string; value: string; tone?: "ink" | "success" }) {
  return (
    <div>
      <div className="text-[10.5px] text-muted">{label}</div>
      <div className={clsx("tnum text-[15px] font-bold", tone === "success" ? "text-success" : "text-ink")}>{value}</div>
    </div>
  );
}
