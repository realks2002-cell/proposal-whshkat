"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  CircleCheck, CircleAlert, CircleDashed, Upload, ScanLine, ArrowRight, ArrowUpRight,
  FileSpreadsheet, ShieldCheck, PieChart, Layers, Coins, Wallet, TrendingUp,
  RefreshCw, Clock3, Send, Bell,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import {
  QUARTER_RANGE, SEED_FX, FX_SOURCE, CHANNELS, DEVELOPERS, type Collection,
} from "@/lib/demo/data";
import { buildLines, won, num, quarterLabel, rateLabel } from "@/lib/demo/calc";
import { Badge, Donut, Panel, Stat, StatusPill, Empty, Button, Th, Td } from "@/components/demo/ui";

const eok = (n: number) => `₩${(n / 1e8).toLocaleString("ko-KR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}억`;
const full = (n: number) => `${Math.round(n).toLocaleString("ko-KR")}원`;

const EMPTY: Collection = { status: "미수집", rows: 0, amountKRW: 0, updatedAt: "", by: "", file: "", missing: 0 };
type Tab = "all" | "issue" | "done";

export default function DashboardPage() {
  const { quarter, channels, collections, games, adjustments, settle, notify } = useDemo();
  const [tab, setTab] = useState<Tab>("all");
  const cur = collections[quarter] ?? {};

  const lines = useMemo(
    () => buildLines(games, quarter, cur, adjustments),
    [games, quarter, cur, adjustments],
  );

  const totalGross = channels.reduce((s, c) => s + (cur[c.id]?.amountKRW ?? 0), 0);
  const totalRevenue = lines.reduce((s, l) => s + l.revenueKRW, 0);
  const totalRoyalty = lines.reduce((s, l) => s + l.royaltyKRW, 0);
  const totalUnits = lines.reduce((s, l) => s + l.units, 0);
  const effRate = totalRevenue > 0 ? (totalRoyalty / totalRevenue) * 100 : 0;

  const doneCh = channels.filter((c) => (cur[c.id]?.status ?? "미수집") === "완료");
  const pendingCh = channels.filter((c) => (cur[c.id]?.status ?? "미수집") !== "완료");
  const progress = channels.length ? doneCh.length / channels.length : 0;

  const rows = channels.filter((c) => {
    const st = cur[c.id]?.status ?? "미수집";
    return tab === "all" ? true : tab === "issue" ? st !== "완료" : st === "완료";
  });

  const slices = channels
    .map((c) => ({ label: c.name, value: cur[c.id]?.amountKRW ?? 0, color: c.color }))
    .filter((s) => s.value > 0);
  const sliceTotal = slices.reduce((s, x) => s + x.value, 0) || 1;

  const topGames = [...lines].sort((a, b) => b.royaltyKRW - a.royaltyKRW).slice(0, 10);
  const issues = pendingCh.slice(0, 2);
  const fx = SEED_FX[quarter];
  const st = settle[quarter];

  return (
    <div className="space-y-4">
      {/* ── 정산 범위 컨텍스트 바 ─────────────────────── */}
      <section className="rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-dark text-white">
              <Layers className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">Royalty Settlement Scope</p>
              <p className="text-[17px] font-bold leading-tight tracking-tight">
                {quarterLabel(quarter)} 정산{" "}
                <span className="text-muted">
                  ({channels.length}채널 · {games.length}종 · 개발사 {DEVELOPERS.length})
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[11.5px] text-muted">
              정산 기간 <strong className="ml-1 font-bold tabular-nums text-ink">{QUARTER_RANGE[quarter]}</strong>
            </span>
            <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              분기 고시환율 자동 적용 중
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-soft/50 px-4 py-2">
          <span className="flex items-center gap-1.5 text-[11px] text-muted">
            <Clock3 className="h-3.5 w-3.5" />
            최종 집계 <strong className="font-semibold tabular-nums text-muted-strong">2026-07-09 14:15 KST</strong>
            <span className="ml-2">환율 출처 <strong className="font-semibold text-muted-strong">{FX_SOURCE[quarter]}</strong></span>
          </span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => notify("전 채널 정산서를 재수집했습니다")}>
              <RefreshCw className="h-3.5 w-3.5" /> 채널 재수집
            </Button>
            <Link href="/demo/settlement">
              <Button size="sm" className="bg-dark hover:bg-dark/90">
                <FileSpreadsheet className="h-3.5 w-3.5" /> 정산 보고서 발행
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── KPI 4종 ───────────────────────────────────── */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="채널 통합 총매출" labelEn="Gross Revenue (KRW)"
          icon={<Coins className="h-4 w-4" />}
          value={eok(totalGross)}
          valueSub={full(totalGross)}
          delta={{ text: "8.4% QoQ", dir: "up" }}
          sub={`${num(totalUnits)}개 판매`}
          progress={progress}
        />
        <Stat
          label="플랫폼 수수료 차감 순매출" labelEn="Net Revenue after Platform Fee"
          icon={<Wallet className="h-4 w-4" />} tone="dark"
          value={eok(totalRevenue)}
          valueSub={full(totalRevenue)}
          sub={`플랫폼 수수료 ${eok(totalGross - totalRevenue)} 차감 후`}
          progress={totalGross > 0 ? totalRevenue / totalGross : 0}
        />
        <Stat
          label="산정 로열티 합계" labelEn="Royalty Payable"
          icon={<TrendingUp className="h-4 w-4" />}
          value={eok(totalRoyalty)}
          valueSub={full(totalRoyalty)}
          sub={`평균 유효 요율 ${effRate.toFixed(1)}%`}
          progress={effRate / 100}
        />
        <Stat
          label="미수집 · 검토 필요 채널" labelEn="Pending Channels"
          icon={<CircleAlert className="h-4 w-4" />}
          tone={pendingCh.length > 0 ? "danger" : "success"}
          value={`${pendingCh.length}건`}
          valueSub={`전체 ${channels.length}개 채널 중`}
          sub={pendingCh.length > 0 ? pendingCh.map((c) => c.short).join(" · ") : "모든 채널 수집 완료"}
          progress={channels.length ? pendingCh.length / channels.length : 0}
        />
      </div>

      {/* ── 채널 수집 매트릭스 · 매출 비중 ──────────────── */}
      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Panel
          title={`${quarter} 채널별 정산서 수집 매트릭스`}
          desc="채널 원본 통화를 분기 고시환율로 원화 환산 · 수수료 차감 전 총매출 기준"
          icon={<Layers className="h-4 w-4" />}
          right={
            <div className="flex items-center gap-2">
              <span className="rounded-[5px] bg-primary px-2 py-1 text-[11px] font-bold text-white tabular-nums">
                {doneCh.length}/{channels.length} 수집 ({(progress * 100).toFixed(1)}%)
              </span>
              <div className="flex items-center gap-1 rounded-[6px] border border-line bg-soft p-0.5">
                {([["all", "전체", channels.length], ["issue", "이슈", pendingCh.length], ["done", "완료", doneCh.length]] as const).map(
                  ([k, label, n]) => (
                    <button key={k} onClick={() => setTab(k as Tab)} aria-pressed={tab === k}
                      className={clsx("press rounded-[5px] px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
                        tab === k ? "bg-surface text-ink shadow-[0_1px_2px_rgba(11,28,48,0.08)]" : "text-muted hover:text-ink")}>
                      {label} <span className={clsx("tabular-nums", k === "issue" && n > 0 ? "text-danger" : "text-muted/70")}>({n})</span>
                    </button>
                  ),
                )}
              </div>
            </div>
          }
          bodyClass="p-0"
        >
          <div className="border-b border-line px-4 py-3">
            <div className="mb-1.5 flex items-baseline justify-between text-[11px]">
              <span className="text-muted">
                정산 마감 목표일 <strong className="font-bold tabular-nums text-ink">2026-07-15</strong>
                <span className="ml-1.5 rounded-[4px] bg-accent-soft px-1 py-px font-bold text-accent">D-6</span>
              </span>
              <span className="font-bold tabular-nums text-primary">수집 진척도 {(progress * 100).toFixed(1)}%</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-danger-soft">
              <div className="bar-grow h-full rounded-l-full bg-primary" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px]">
              <span className="flex items-center gap-1 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />수집 완료 <strong className="tabular-nums text-ink">{doneCh.length}</strong>개
              </span>
              <span className="flex items-center gap-1 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-danger" />미수집·검토 <strong className="tabular-nums text-danger">{pendingCh.length}</strong>개
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr>
                  <Th>채널</Th><Th>통화 / 양식</Th><Th align="right">수집 행수</Th>
                  <Th align="right">원화 환산 총매출</Th><Th align="center">수집 상태</Th><Th>처리 내역 및 이슈</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const col = cur[c.id] ?? EMPTY;
                  const bad = col.status !== "완료";
                  return (
                    <tr key={c.id} className={clsx("border-b border-line last:border-0", bad && "bg-danger-soft/40")}>
                      <Td className="whitespace-nowrap">
                        <span className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: c.color }} />
                          <span className="font-bold text-ink">{c.name}</span>
                        </span>
                      </Td>
                      <Td className="whitespace-nowrap text-muted-strong">
                        {c.currency} <span className="text-muted">/ {c.format}</span>
                      </Td>
                      <Td align="right" className="text-muted-strong">{col.rows ? `${num(col.rows)}행` : "–"}</Td>
                      <Td align="right" className="font-bold text-ink">{col.amountKRW ? won(col.amountKRW) : "–"}</Td>
                      <Td align="center">
                        {col.status === "완료" ? <StatusPill tone="closed"><CircleCheck className="h-3 w-3" />수집 완료</StatusPill>
                          : col.status === "검토필요" ? <StatusPill tone="warn"><CircleAlert className="h-3 w-3" />검토 필요</StatusPill>
                          : <StatusPill tone="wait"><CircleDashed className="h-3 w-3" />미수집</StatusPill>}
                      </Td>
                      <Td className={clsx("max-w-[240px] truncate", bad ? "font-semibold text-danger" : "text-muted")}>
                        {col.missing > 0
                          ? `필수 항목 누락 ${col.missing}행 — 보완 입력 필요`
                          : col.status === "미수집"
                            ? c.auto === "ocr" ? "이미지 정산서 — OCR 처리 대기" : "정산서 파일 미수신"
                            : `${col.updatedAt} · ${col.by} · ${col.file}`}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5">
            <p className="text-[10.5px] text-muted">
              * 채널 원본 통화 기준 금액을 분기 고시환율로 환산해 합산합니다
            </p>
            <Link href="/demo/upload" className="flex items-center gap-1 text-[11.5px] font-bold text-primary hover:underline">
              로우 데이터 업로드 <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Panel>

        <Panel title="채널별 매출 비중" desc="Channel Revenue Mix" icon={<PieChart className="h-4 w-4" />} bodyClass="p-4">
          {slices.length === 0 ? (
            <Empty icon={<PieChart className="h-5 w-5" />} title="수집된 채널이 없습니다" />
          ) : (
            <>
              <div className="flex justify-center py-1">
                <Donut
                  size={168} thickness={26} slices={slices}
                  center={
                    <div className="text-center">
                      <p className="text-[9.5px] font-semibold text-muted">채널 총매출</p>
                      <p className="text-[19px] font-bold leading-tight tabular-nums">{eok(sliceTotal)}</p>
                      <p className="text-[9.5px] text-muted">{slices.length}개 채널</p>
                    </div>
                  }
                />
              </div>
              <ul className="mt-3 space-y-1.5">
                {slices.map((s) => (
                  <li key={s.label} className="flex items-center gap-2 text-[11.5px]">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: s.color }} />
                    <span className="truncate font-semibold text-ink">{s.label}</span>
                    <span className="ml-auto shrink-0 tabular-nums text-muted-strong">{won(s.value)}</span>
                    <span className="w-9 shrink-0 text-right tabular-nums font-bold text-ink">
                      {((s.value / sliceTotal) * 100).toFixed(0)}%
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-3 rounded-[6px] border border-line bg-soft/60 p-2.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10.5px] font-bold text-muted-strong">분기 적용 환율</span>
              <Badge tone="primary">{quarter} 고시</Badge>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {([["USD", fx.USD], ["100JPY", fx.JPY * 100], ["EUR", fx.EUR]] as const).map(([k, v]) => (
                <div key={k} className="rounded-[5px] bg-surface px-2 py-1.5 text-center">
                  <p className="text-[9.5px] font-semibold text-muted">{k}/KRW</p>
                  <p className="text-[12px] font-bold tabular-nums text-ink">
                    {v.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      {/* ── 이상 징후 · 빠른 조치 ──────────────────────── */}
      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Panel
          title="수집 이상 징후 및 검증 알림"
          desc="채널 양식 변경 · 필수 항목 누락 · 이미지 정산서 판독 결과 자동 점검"
          icon={<Bell className="h-4 w-4" />}
          right={
            <div className="flex items-center gap-2">
              <Badge tone={issues.length ? "danger" : "success"} dot>
                {issues.length ? `${issues.length}건 조치 필요` : "이상 없음"}
              </Badge>
              <button onClick={() => notify("검증 규칙을 재실행했습니다")}
                className="press flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline">
                <RefreshCw className="h-3 w-3" /> 검증 재실행
              </button>
            </div>
          }
          bodyClass="grid gap-3 p-4 md:grid-cols-2"
        >
          {issues.length === 0 ? (
            <div className="md:col-span-2">
              <Empty icon={<ShieldCheck className="h-5 w-5" />} title="모든 채널이 정상 수집되었습니다"
                desc="정산 확정 및 보고서 발행을 진행할 수 있습니다." />
            </div>
          ) : (
            issues.map((c) => {
              const col = cur[c.id] ?? EMPTY;
              const isOcr = c.auto === "ocr";
              return (
                <article key={c.id} className="rounded-[6px] border border-line bg-surface p-3">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <p className="text-[13px] font-bold text-ink">
                      {c.name} <span className="text-muted">({c.short})</span>
                    </p>
                    <Badge tone="warning">{col.missing > 0 ? "필수항목 누락" : isOcr ? "OCR 판독 대기" : "정산서 미수신"}</Badge>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-muted-strong">
                    {col.missing > 0 ? (
                      <>업로드된 {num(col.rows)}행 중 <strong className="text-danger">{col.missing}행</strong>에서 필수 항목이 비어 있습니다. 해당 행은 집계에서 제외되므로 보완 입력 후 재검증이 필요합니다.</>
                    ) : isOcr ? (
                      <>{c.name}는 <strong className="text-ink">{c.format}</strong> 형태로 수신되어 자동 파싱이 불가합니다. 이미지 판독 후 금액·수량을 확인해야 합니다.</>
                    ) : (
                      <>{c.name} 정산서가 아직 수신되지 않았습니다. 미수집 상태로 정산을 확정하면 매출이 누락됩니다.</>
                    )}
                  </p>
                  <div className="mt-2.5 space-y-1 rounded-[5px] bg-soft/70 p-2 text-[10.5px]">
                    <p className="text-muted">수신 계정 <span className="font-semibold text-muted-strong">{c.account}</span></p>
                    <p className="text-muted">권고 조치 <span className="font-semibold text-primary">
                      {col.missing > 0 ? "누락 행 보완 입력 후 재검증" : isOcr ? "이미지 판독 화면에서 항목 확인" : "채널 담당자에게 정산서 재요청"}
                    </span></p>
                  </div>
                  <div className="mt-2.5 flex gap-1.5">
                    <Link href="/demo/mapping" className="flex-1">
                      <Button size="sm" variant="outline" full>매핑 규칙 확인</Button>
                    </Link>
                    <Link href={isOcr ? "/demo/image" : "/demo/upload"} className="flex-1">
                      <Button size="sm" full className="bg-dark hover:bg-dark/90">
                        {isOcr ? <ScanLine className="h-3 w-3" /> : <Upload className="h-3 w-3" />}
                        {isOcr ? "이미지 판독" : "업로드 처리"}
                      </Button>
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </Panel>

        <Panel
          title="정산 총괄 빠른 조치"
          desc="분기 마감 및 개발사 보고서 발행 워크플로"
          icon={<CircleCheck className="h-4 w-4" />}
          bodyClass="p-4 space-y-2"
        >
          <Link href="/demo/upload"
            className="press flex items-center gap-3 rounded-[6px] border border-line bg-surface p-3 hover:border-primary-line hover:bg-primary-soft/40">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary">
              <Upload className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-ink">채널 로우 데이터 업로드</span>
              <span className="block truncate text-[10.5px] text-muted">엑셀·CSV 자동 파싱 및 매핑 검증</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </Link>

          <Link href="/demo/image"
            className="press flex items-center gap-3 rounded-[6px] border border-line bg-surface p-3 hover:border-primary-line hover:bg-primary-soft/40">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-accent-soft text-accent">
              <ScanLine className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-ink">이미지 정산서 판독</span>
              <span className="block truncate text-[10.5px] text-muted">DMM GAMES 이미지 정산서 항목 추출</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </Link>

          <Link href="/demo/settlement"
            className="press flex items-center gap-3 rounded-[6px] border border-primary-line bg-primary-soft p-3 hover:brightness-[0.98]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-primary text-white">
              <Send className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-primary">개발사 보고서 일괄 발행</span>
              <span className="block truncate text-[10.5px] text-primary/70">양식별 자동 생성 · {DEVELOPERS.length}개 개발사 발송</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" />
          </Link>

          <div className="!mt-3 flex items-center justify-between rounded-[6px] border border-line bg-soft/60 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-strong">
              <ShieldCheck className={clsx("h-3.5 w-3.5", st === "확정" ? "text-success" : "text-accent")} />
              분기 정산 확정 상태
            </span>
            <span className="flex items-center gap-1.5">
              <Badge tone={st === "확정" ? "success" : st === "검토중" ? "warning" : "neutral"}>{st}</Badge>
              <span className="text-[10px] tabular-nums text-muted">{quarter}</span>
            </span>
          </div>
        </Panel>
      </div>

      {/* ── 게임별 로열티 산정 결과 ────────────────────── */}
      <Panel
        title="게임별 로열티 산정 결과 TOP 10"
        desc="순매출 × 계약 조건(비율·수량·단계·선급금 차감) = 로열티 산정액"
        icon={<FileSpreadsheet className="h-4 w-4" />}
        right={
          <Link href="/demo/settlement" className="flex items-center gap-1 text-[11.5px] font-bold text-primary hover:underline">
            정산 상세 <ArrowRight className="h-3 w-3" />
          </Link>
        }
        bodyClass="p-0"
      >
        {topGames.length === 0 || totalRevenue === 0 ? (
          <Empty icon={<FileSpreadsheet className="h-5 w-5" />} title="집계할 매출이 없습니다"
            desc="로우 데이터를 업로드하면 게임별 로열티가 산정됩니다." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse">
              <thead>
                <tr>
                  <Th>게임</Th><Th>개발사</Th><Th>정산 조건</Th>
                  <Th align="right">판매수량</Th><Th align="right">순매출 (KRW)</Th>
                  <Th align="right">유효요율</Th><Th align="right">로열티 산정액</Th>
                </tr>
              </thead>
              <tbody>
                {topGames.map((l) => (
                  <tr key={l.gameId} className="border-b border-line last:border-0">
                    <Td className="max-w-[200px] truncate font-semibold text-ink">{l.title}</Td>
                    <Td className="max-w-[150px] truncate text-muted-strong">{l.devName}</Td>
                    <Td>
                      <span className="rounded-[4px] bg-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-muted-strong">
                        {rateLabel(l.cond)}
                      </span>
                      {l.adjusted && <span className="ml-1 text-[10px] font-bold text-accent">조정</span>}
                    </Td>
                    <Td align="right" className="text-muted-strong">{num(l.units)}</Td>
                    <Td align="right">{won(l.revenueKRW)}</Td>
                    <Td align="right" className="text-muted-strong">
                      {l.revenueKRW > 0 ? `${((l.royaltyKRW / l.revenueKRW) * 100).toFixed(1)}%` : "–"}
                    </Td>
                    <Td align="right" className="font-bold text-ink">{won(l.royaltyKRW)}</Td>
                  </tr>
                ))}
                <tr className="bg-soft font-bold">
                  <Td colSpan={3}>합계 (전체 {lines.length}종)</Td>
                  <Td align="right">{num(totalUnits)}</Td>
                  <Td align="right">{won(totalRevenue)}</Td>
                  <Td align="right">{effRate.toFixed(1)}%</Td>
                  <Td align="right" className="text-ink">{won(totalRoyalty)}</Td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
