"use client";

import Link from "next/link";
import { Sparkles, MessageSquare, FileText, BadgeCheck, Inbox, Trophy, Megaphone, ArrowRight } from "lucide-react";
import { useStore, useMaps, TODAY } from "@/lib/store";
import { funnel, mediaRows, repRows, openStats, statusCount, todayCalls } from "@/lib/stats";
import { PageHead, Panel, Stat, Th, Td, Pill, Bar, Tag, Btn, EmptyState } from "@/components/ui";
import { DrillNum, useDrill } from "@/lib/drill";
import { manwon, pct, won } from "@/lib/format";

export default function Dashboard() {
  const { db, me, picksToday } = useStore();
  const { repMap } = useMaps();
  const { open } = useDrill();

  const f = funnel(db);
  const mrows = mediaRows(db).sort((a, b) => b.contracted.length - a.contracted.length);
  const rrows = repRows(db).sort((a, b) => b.revenue - a.revenue);
  const os = openStats(db);
  const calls = todayCalls(db, TODAY);

  const 신규 = statusCount(db, "신규");
  const 상담중 = statusCount(db, "상담중");
  const 견적발송 = statusCount(db, "견적발송");
  const 계약완료 = statusCount(db, "계약완료");

  const steps = [
    { label: "광고비 집행", en: "Ad Spend", value: manwon(f.spend), n: 0, leads: [] as typeof f.leads, tone: "dark" as const, ratio: 100 },
    { label: "인입 DB", en: "Leads", value: `${f.leads.length}건`, n: f.leads.length, leads: f.leads, tone: "primary" as const, ratio: 100 },
    { label: "유효 DB", en: "Valid", value: `${f.valid.length}건`, n: f.valid.length, leads: f.valid, tone: "primary" as const, ratio: (f.valid.length / f.leads.length) * 100 },
    { label: "통화 연결", en: "Connected", value: `${f.called.length}건`, n: f.called.length, leads: f.called, tone: "primary" as const, ratio: (f.called.length / f.leads.length) * 100 },
    { label: "견적 발송", en: "Quoted", value: `${f.quoted.length}건`, n: f.quoted.length, leads: f.quoted, tone: "accent" as const, ratio: (f.quoted.length / f.leads.length) * 100 },
    { label: "계약 체결", en: "Contracted", value: `${f.contracted.length}건`, n: f.contracted.length, leads: f.contracted, tone: "success" as const, ratio: (f.contracted.length / f.leads.length) * 100 },
  ];

  const maxRevenue = Math.max(...rrows.map((r) => r.revenue), 1);
  const maxMedia = Math.max(...mrows.map((m) => m.contracted.length), 1);

  return (
    <>
      <PageHead
        title="영업 대시보드"
        sub={`${TODAY.replace(/-/g, ".")} 기준 · 최근 60일 인입 ${db.leads.length}건`}
        right={
          <>
            <Btn variant="outline" size="sm">
              <Link href="/stats" className="flex items-center gap-1.5">
                통계 상세 <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Btn>
            <Btn variant="dark" size="sm">
              <Link href="/consult">오늘 상담 {calls.length}건</Link>
            </Btn>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-4 gap-3">
        <button onClick={() => open("신규 DB", "아직 상담이 시작되지 않은 건", 신규)} className="text-left">
          <Stat label="신규 DB" en="New Leads" value={String(신규.length)} unit="건" icon={<Sparkles className="h-4 w-4" />} hint="미접촉·미배정 포함" gauge={(신규.length / db.leads.length) * 100} />
        </button>
        <button onClick={() => open("상담중", "통화 연결 후 진행 중인 건", 상담중)} className="text-left">
          <Stat label="상담중" en="In Progress" value={String(상담중.length)} unit="건" icon={<MessageSquare className="h-4 w-4" />} tone="primary" hint="재통화 예약 포함" gauge={(상담중.length / db.leads.length) * 100} />
        </button>
        <button onClick={() => open("견적 발송", "견적서 발송 후 회신 대기", 견적발송)} className="text-left">
          <Stat label="견적 발송" en="Quoted" value={String(견적발송.length)} unit="건" icon={<FileText className="h-4 w-4" />} tone="warning" hint="회신 대기" gauge={(견적발송.length / db.leads.length) * 100} />
        </button>
        <button onClick={() => open("계약 완료", "계약 체결 완료 건", 계약완료)} className="text-left">
          <Stat
            label="계약 완료"
            en="Contracted"
            value={String(계약완료.length)}
            unit="건"
            icon={<BadgeCheck className="h-4 w-4" />}
            tone="success"
            delta={{ dir: "up", text: pct((계약완료.length / db.leads.length) * 100) }}
            hint={`수수료 ${manwon(계약완료.reduce((s, l) => s + (l.contract?.commission ?? 0), 0))}`}
            gauge={(계약완료.length / db.leads.length) * 100}
          />
        </button>
      </div>

      <div className="mb-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel title="영업 퍼널" sub="광고비 → 인입 → 유효 → 통화 → 견적 → 계약" icon={<Megaphone className="h-3.5 w-3.5" />}>
          <div className="space-y-2.5">
            {steps.map((s, i) => (
              <div key={s.label} className="grid grid-cols-[112px_1fr_88px] items-center gap-3">
                <div className="leading-tight">
                  <div className="text-[12.5px] font-semibold text-ink">{s.label}</div>
                  <div className="text-[10px] text-muted">{s.en}</div>
                </div>
                <div className="relative">
                  <div className="h-[26px] w-full overflow-hidden rounded-[5px] bg-soft-2">
                    <div
                      className={
                        "h-full rounded-[5px] transition-[width] duration-500 " +
                        { dark: "bg-dark", primary: "bg-primary", accent: "bg-accent", success: "bg-success" }[s.tone]
                      }
                      style={{ width: `${Math.max(4, s.ratio)}%` }}
                    />
                  </div>
                  {i > 0 && (
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10.5px] font-bold text-muted">
                      {pct(s.ratio)}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  {s.leads.length ? (
                    <DrillNum value={s.value} leads={s.leads} title={`퍼널 · ${s.label}`} sub={`${s.label} 단계 고객 ${s.leads.length}건`} />
                  ) : (
                    <span className="tnum text-[12.5px] font-semibold text-ink">{s.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3">
            <MiniKpi label="계약당 획득비용 (CPA)" value={f.contracted.length ? manwon(f.spend / f.contracted.length) : "-"} />
            <MiniKpi label="중개수수료 매출" value={manwon(f.contracted.reduce((s, l) => s + (l.contract?.commission ?? 0), 0))} />
            <MiniKpi
              label="기여이익"
              value={manwon(f.contracted.reduce((s, l) => s + (l.contract?.commission ?? 0), 0) - f.spend)}
              tone={f.contracted.reduce((s, l) => s + (l.contract?.commission ?? 0), 0) - f.spend < 0 ? "danger" : "success"}
            />
          </div>
        </Panel>

        <Panel
          title="오픈DB 현황"
          sub={`자동전환 ${db.settings.openRunAt} · ${db.settings.openAbsentStage}차 부재 / ${db.settings.openIdleDays}일 무접촉`}
          icon={<Inbox className="h-3.5 w-3.5" />}
          right={
            <Btn variant="primary" size="sm">
              <Link href="/opendb">가져가기</Link>
            </Btn>
          }
        >
          <div className="flex items-end gap-4 rounded-[6px] border border-[#F2C9C9] bg-danger-soft px-3 py-2.5">
            <div>
              <div className="text-[11px] font-semibold text-danger">현재 오픈 풀</div>
              <div className="tnum text-[30px] font-bold leading-none text-danger">{os.pool.length}</div>
            </div>
            <div className="ml-auto text-right leading-tight">
              <div className="text-[11px] text-muted-strong">내 오늘 획득</div>
              <div className="tnum text-[15px] font-bold text-ink">
                {picksToday} <span className="text-[11px] font-medium text-muted">/ {me.dailyLimit}건</span>
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {os.byReason.map((r) => (
              <div key={r.reason} className="flex items-center gap-2">
                <Tag tone="danger">{r.reason}</Tag>
                <div className="flex-1">
                  <Bar value={r.leads.length} max={os.opened.length || 1} tone="danger" />
                </div>
                <DrillNum
                  value={r.leads.length}
                  leads={r.leads}
                  suffix="건"
                  title={`오픈DB · ${r.reason}`}
                  sub={`${r.reason} 사유로 오픈 전환된 이력이 있는 고객`}
                  className="tnum w-[46px] text-right text-[12px] font-bold text-ink underline decoration-dotted decoration-[#F2C9C9] underline-offset-[3px] hover:text-danger"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
            <MiniKpi label="오픈DB 재계약 성사" value={`${os.reContracted.length}건`} />
            <MiniKpi label="오픈DB 계약률" value={pct(os.picked.length ? (os.reContracted.length / os.picked.length) * 100 : 0)} tone="success" />
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Panel title="직원별 실적" sub="중개수수료 매출 기준 순위" icon={<Trophy className="h-3.5 w-3.5" />}>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <Th className="w-8">#</Th>
                <Th>담당자</Th>
                <Th className="text-right">배정</Th>
                <Th className="text-right">견적</Th>
                <Th className="text-right">계약</Th>
                <Th className="w-[100px]">매출</Th>
              </tr>
            </thead>
            <tbody>
              {rrows.map((r, i) => (
                <tr key={r.id} className="transition-colors hover:bg-soft">
                  <Td className="text-muted">{i + 1}</Td>
                  <Td>
                    <span className="font-semibold">{r.name}</span>
                    <span className="ml-1 text-[10.5px] text-muted">{r.team}</span>
                  </Td>
                  <Td className="text-right">
                    <DrillNum value={r.assigned.length} leads={r.assigned} title={`${r.name} · 배정 고객`} sub="배정 또는 오픈DB 획득으로 담당한 이력" />
                  </Td>
                  <Td className="text-right">
                    <DrillNum value={r.quoted.length} leads={r.quoted} title={`${r.name} · 견적 발송`} sub="본인이 견적서를 발송한 고객" />
                  </Td>
                  <Td className="text-right">
                    <DrillNum value={r.contracted.length} leads={r.contracted} title={`${r.name} · 계약 체결`} sub="계약 담당자로 확정된 고객" />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-1.5">
                      <Bar value={r.revenue} max={maxRevenue} tone="dark" />
                      <span className="tnum w-[52px] shrink-0 text-right text-[11px] font-semibold">{manwon(r.revenue)}</span>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="매체별 실적" sub="계약 건수 기준 순위" icon={<Megaphone className="h-3.5 w-3.5" />}>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <Th className="w-8">#</Th>
                <Th>매체</Th>
                <Th className="text-right">DB</Th>
                <Th className="text-right">계약</Th>
                <Th className="text-right">CPA</Th>
                <Th className="w-[86px]">기여이익</Th>
              </tr>
            </thead>
            <tbody>
              {mrows.map((m, i) => (
                <tr key={m.id} className="transition-colors hover:bg-soft">
                  <Td className="text-muted">{i + 1}</Td>
                  <Td>
                    <span className="font-semibold">{m.name}</span>
                    <span className="ml-1 text-[10.5px] text-muted">{m.channel}</span>
                  </Td>
                  <Td className="text-right">
                    <DrillNum value={m.leads.length} leads={m.leads} title={`${m.name} · 인입 DB`} sub={`${m.name} 매체로 인입된 전체 고객`} />
                  </Td>
                  <Td className="text-right">
                    <DrillNum value={m.contracted.length} leads={m.contracted} title={`${m.name} · 계약`} sub={`${m.name} 매체 인입 중 계약 체결 고객`} />
                  </Td>
                  <Td className="tnum text-right">{m.cpa ? manwon(m.cpa) : "-"}</Td>
                  <Td>
                    <div className="flex items-center gap-1.5">
                      <Bar value={Math.max(0, m.profit)} max={Math.max(...mrows.map((x) => Math.abs(x.profit)), 1)} tone={m.profit >= 0 ? "success" : "danger"} />
                      <span className={"tnum w-[52px] shrink-0 text-right text-[11px] font-semibold " + (m.profit >= 0 ? "text-success" : "text-danger")}>
                        {manwon(m.profit)}
                      </span>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </>
  );
}

function MiniKpi({ label, value, tone = "ink" }: { label: string; value: string; tone?: "ink" | "success" | "danger" }) {
  const c = { ink: "text-ink", success: "text-success", danger: "text-danger" }[tone];
  return (
    <div>
      <div className="text-[10.5px] text-muted">{label}</div>
      <div className={`tnum text-[15px] font-bold ${c}`}>{value}</div>
    </div>
  );
}
