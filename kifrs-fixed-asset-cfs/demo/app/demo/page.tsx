"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CORPS, CLASS_LABEL, ASSETS, UNCLOSED, type AssetClass, type Currency,
} from "@/lib/demo/data";
import { byCorp, byClass, sumRolls, accumAt, corpOf, fmt } from "@/lib/demo/calc";
import { useDemo } from "@/lib/demo/store";
import { Panel, Stat, Badge, Donut, Tabs, StatusPill, Button, Th, Td } from "@/components/demo/ui";
import { clsx } from "clsx";
import {
  Landmark, TrendingUp, Hourglass, PackageMinus, CheckCircle2, AlertTriangle,
  RefreshCw, ArrowRight, ArrowUpRight, Upload, Send, FileCheck2, ShieldCheck,
  CircleDashed, PieChart, Bell, Globe2, Clock3,
} from "lucide-react";

const CCY_LABEL: Record<Currency, string> = {
  USD: "미국 달러", CNY: "중국 위안", JPY: "일본 엔",
  CZK: "체코 코루나", SGD: "싱가포르 달러", TWD: "대만 달러",
};
const CCY_COLORS = ["#0051D5", "#2B6FE3", "#5C90EC", "#8CB0F3", "#B6CCF8", "#D9E4FB"];

const eok = (n: number) => (n / 1e8).toLocaleString("ko-KR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const jo = (n: number) => (n / 1e12).toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Tab = "all" | "issue" | "done";

export default function Dashboard() {
  const { period, closeMap, notify, t } = useDemo();
  const [tab, setTab] = useState<Tab>("all");

  const corps = byCorp(period);
  const classes = byClass(period);
  const total = sumRolls(classes.map((c) => c.roll));

  const stateOf = (code: string) => closeMap[code]?.[period] ?? "open";
  const closedCnt = CORPS.filter((c) => stateOf(c.code) === "closed").length;
  const issueCnt = CORPS.length - closedCnt;
  const progress = closedCnt / CORPS.length;

  const assetCnt = ASSETS.filter((a) => a.acqDate.slice(0, 7) <= period).length;
  const cntOf = (code: string) =>
    ASSETS.filter((a) => a.corp === code && a.acqDate.slice(0, 7) <= period).length;

  /* 통화별 KRW 환산 비중 */
  const ccyRows = useMemo(() => {
    const m = new Map<Currency, number>();
    for (const c of corps) m.set(c.corp.ccy, (m.get(c.corp.ccy) ?? 0) + c.krw.close);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([ccy, v], i) => ({
      ccy, value: v, color: CCY_COLORS[i] ?? CCY_COLORS[CCY_COLORS.length - 1],
      pct: (v / total.close) * 100,
    }));
  }, [corps, total.close]);

  /* 이상 징후 ①: 내용연수 불일치 — 현지 세법 8년 vs K-IFRS 5년 적용 시 누계 상각 차액 */
  const lifeIssue = useMemo(() => {
    const code = UNCLOSED[0];
    const c = corpOf(code);
    const list = ASSETS.filter((a) => a.corp === code && a.cls === "machinery" && a.acqDate.slice(0, 7) < period).slice(0, 2);
    const diff = list.reduce((s, a) => s + (accumAt({ ...a, life: 5 }, period) - accumAt(a, period)), 0);
    return { corp: c, list, krw: Math.round(diff * c.rateEnd), localLife: c.usefulLife.machinery };
  }, [period]);

  /* 이상 징후 ②: 현지 ERP 보조원장 ↔ 본사 CFS 패키지 대사 차액 */
  const fxIssue = useMemo(() => {
    const code = UNCLOSED[1];
    const c = corpOf(code);
    const krw = 14_200_000;
    return { corp: c, krw, local: krw / c.rateEnd };
  }, []);

  const rows = corps
    .filter((c) => (tab === "all" ? true : tab === "issue" ? stateOf(c.corp.code) !== "closed" : stateOf(c.corp.code) === "closed"))
    .sort((a, b) => {
      const sa = stateOf(a.corp.code) === "closed" ? 1 : 0;
      const sb = stateOf(b.corp.code) === "closed" ? 1 : 0;
      return sa - sb || b.krw.close - a.krw.close;
    })
    .slice(0, 8);

  const issueNote: Record<string, string> = {
    [UNCLOSED[0]]: `내용연수 ${lifeIssue.localLife}년(현지) vs K-IFRS 5년 불일치 · 자산 ${lifeIssue.list.length}건`,
    [UNCLOSED[1]]: `현지 ERP 보조원장 대사 잔액 ₩${fmt(fxIssue.krw)} 미결`,
  };

  return (
    <div className="space-y-4">
      {/* ── 연결 범위 컨텍스트 바 ─────────────────────────── */}
      <section className="rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-dark text-white">
              <Landmark className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">CFS Consolidation Level</p>
              <p className="text-[17px] font-bold leading-tight tracking-tight">
                {t("scope")} <span className="text-muted">({CORPS.length} Entities)</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[11.5px] text-muted">
              결산 기준일 <strong className="ml-1 font-bold tabular-nums text-ink">{period}</strong>
            </span>
            <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              K-IFRS 제1016호 유형자산 기준 엔진 가동 중
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-soft/50 px-4 py-2">
          <span className="flex items-center gap-1.5 text-[11px] text-muted">
            <Clock3 className="h-3.5 w-3.5" />
            최종 데이터 집계 <strong className="font-semibold tabular-nums text-muted-strong">2026-07-03 09:24:11 KST</strong>
          </span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => notify("전 법인 ERP 원장을 재집계했습니다")}>
              <RefreshCw className="h-3.5 w-3.5" /> ERP 즉시 재집계
            </Button>
            <Button size="sm" className="bg-dark hover:bg-dark/90" onClick={() => notify("연결 보고서를 생성했습니다")}>
              <FileCheck2 className="h-3.5 w-3.5" /> Consolidation Report
            </Button>
          </div>
        </div>
      </section>

      {/* ── KPI 4종 ──────────────────────────────────────── */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="연결 고정자산 장부가액 (NBV)" labelEn="Net Book Value Total"
          icon={<Landmark className="h-4 w-4" />}
          value={`₩${eok(total.close)}억`}
          valueSub={`${fmt(total.close)}원`}
          delta={{ text: "4.2% YoY", dir: "up" }}
          sub={`${CORPS.length}개 법인 총 ${fmt(assetCnt)}건`}
          progress={0.82}
        />
        <Stat
          label="당월 신규 취득·대체 (CAPEX)" labelEn="Additions & Transfers"
          icon={<TrendingUp className="h-4 w-4" />} tone="dark"
          value={`₩${eok(total.acq)}억`}
          valueSub={`${fmt(total.acq)}원`}
          sub="생산설비 및 무형자산 포함"
          progress={0.44}
        />
        <Stat
          label="당월 감가상각비" labelEn="Depreciation Charge"
          icon={<Hourglass className="h-4 w-4" />} tone="warning"
          value={`₩${eok(total.dep)}억`}
          valueSub={`${fmt(total.dep)}원`}
          sub="정액법 · 월할 균등 배부"
          progress={0.66}
        />
        <Stat
          label="당월 처분·폐기 (DISPOSALS)" labelEn="Retirements & Impairment"
          icon={<PackageMinus className="h-4 w-4" />} tone="danger"
          value={`₩${eok(total.disp)}억`}
          valueSub={`${fmt(total.disp)}원`}
          sub="처분손익 손익계산서 반영 완료"
          progress={0.12}
        />
      </div>

      {/* ── 마감 매트릭스 · 통화별 비중 ────────────────────── */}
      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Panel
          title={`${period} 법인별 고정자산 마감 매트릭스`}
          desc={`${CORPS.length}개 해외법인 원장 대사 및 감가상각 마감 전송 현황`}
          icon={<Globe2 className="h-4 w-4" />}
          right={
            <div className="flex items-center gap-2">
              <span className="rounded-[5px] bg-primary px-2 py-1 text-[11px] font-bold text-white tabular-nums">
                {closedCnt}/{CORPS.length} 마감 ({(progress * 100).toFixed(1)}%)
              </span>
              <Tabs<Tab>
                value={tab} onChange={setTab}
                items={[
                  { key: "all", label: "전체 법인", count: CORPS.length },
                  { key: "issue", label: "이상·지연", count: issueCnt, tone: "danger" },
                  { key: "done", label: "완료", count: closedCnt, tone: "success" },
                ]}
              />
            </div>
          }
        >
          <div className="border-b border-line px-4 py-3">
            <div className="mb-1.5 flex items-baseline justify-between text-[11px]">
              <span className="text-muted">
                연결 결산 마감 목표일 <strong className="font-bold tabular-nums text-ink">2026-07-05</strong>
                <span className="ml-1.5 rounded-[4px] bg-danger-soft px-1 py-px font-bold text-danger">D-2</span>
              </span>
              <span className="font-bold tabular-nums text-primary">마감 진척도 {(progress * 100).toFixed(1)}%</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-danger-soft">
              <div className="bar-grow h-full rounded-l-full bg-primary" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px]">
              <span className="flex items-center gap-1 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />마감 완료 <strong className="tabular-nums text-ink">{closedCnt}</strong>개
              </span>
              <span className="flex items-center gap-1 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-danger" />검토·대사 필요 <strong className="tabular-nums text-danger">{issueCnt}</strong>개
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr>
                  <Th>법인코드</Th><Th>법인명 및 관할</Th><Th>통화</Th>
                  <Th align="right">자산수</Th><Th align="right">기말장부가액 (원화환산)</Th>
                  <Th>마감상태</Th><Th>검증 이슈 및 대사 내역</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const st = stateOf(c.corp.code);
                  const bad = st !== "closed";
                  return (
                    <tr key={c.corp.code} className={clsx("border-b border-line last:border-0", bad && "bg-danger-soft/50")}>
                      <Td className={clsx("font-bold", bad ? "text-danger" : "text-ink")}>{c.corp.code}</Td>
                      <Td className="whitespace-nowrap">
                        <span className="font-semibold text-ink">{c.corp.name}</span>
                        <span className="ml-1.5 text-[11px] text-muted">{c.corp.country}</span>
                      </Td>
                      <Td className="font-semibold text-muted-strong">{c.corp.ccy}</Td>
                      <Td align="right" className="text-muted-strong">{fmt(cntOf(c.corp.code))}건</Td>
                      <Td align="right" className="font-bold text-ink">₩ {eok(c.krw.close)}억</Td>
                      <Td>
                        {st === "closed" ? (
                          <StatusPill tone="closed"><CheckCircle2 className="h-3 w-3" />마감 완료</StatusPill>
                        ) : st === "pending" ? (
                          <StatusPill tone="wait"><RefreshCw className="h-3 w-3" />재계산 대기</StatusPill>
                        ) : (
                          <StatusPill tone="warn"><AlertTriangle className="h-3 w-3" />검증 필요</StatusPill>
                        )}
                      </Td>
                      <Td className={clsx("max-w-[260px] truncate", bad ? "font-semibold text-danger" : "text-muted")}>
                        {bad ? issueNote[c.corp.code] ?? "본사 검토 대기" : "검증 완료 · 롤포워드 등식 일치"}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5">
            <p className="text-[10.5px] text-muted">
              * 상위 8개 법인만 표시 · 나머지 {Math.max(0, CORPS.length - 8)}개 법인은 전체 마감 승인 완료
            </p>
            <Link href="/demo/close" className="flex items-center gap-1 text-[11.5px] font-bold text-primary hover:underline">
              {CORPS.length}개 전 법인 상세 내역 <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Panel>

        <Panel
          title="통화별 환산 자산 비중"
          desc="FX Exposure & Translation"
          icon={<PieChart className="h-4 w-4" />}
          bodyClass="p-4"
        >
          <div className="flex justify-center py-1">
            <Donut
              size={168} thickness={26}
              slices={ccyRows.map((r) => ({ label: r.ccy, value: r.value, color: r.color }))}
              center={
                <div className="text-center">
                  <p className="text-[9.5px] font-semibold text-muted">총 환산 잔액</p>
                  <p className="text-[20px] font-bold leading-tight tabular-nums">₩{jo(total.close)}조</p>
                  <p className="text-[9.5px] text-muted">{ccyRows.length}개 결산통화</p>
                </div>
              }
            />
          </div>
          <ul className="mt-3 space-y-1.5">
            {ccyRows.map((r) => (
              <li key={r.ccy} className="flex items-center gap-2 text-[11.5px]">
                <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: r.color }} />
                <span className="font-bold text-ink">{r.ccy}</span>
                <span className="truncate text-muted">({CCY_LABEL[r.ccy]})</span>
                <span className="ml-auto shrink-0 tabular-nums font-semibold text-muted-strong">₩ {eok(r.value)}억</span>
                <span className="w-9 shrink-0 text-right tabular-nums font-bold text-ink">{r.pct.toFixed(0)}%</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-[6px] border border-line bg-soft/60 p-2.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10.5px] font-bold text-muted-strong">당기말 평가환율</span>
              <Badge tone="primary">{period}-30 확정</Badge>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(["USD", "CNY", "CZK"] as Currency[]).map((cc) => {
                const c = CORPS.find((x) => x.ccy === cc)!;
                return (
                  <div key={cc} className="rounded-[5px] bg-surface px-2 py-1.5 text-center">
                    <p className="text-[9.5px] font-semibold text-muted">{cc}/KRW</p>
                    <p className="text-[12px] font-bold tabular-nums text-ink">{fmt(c.rateEnd, 2)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>
      </div>

      {/* ── 이상 징후 · 빠른 조치 ──────────────────────────── */}
      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Panel
          title="감사 위험 및 이상 징후 조기감지 센터"
          desc="K-IFRS 회계기준 위반 위험 및 원장 대사 불일치 자동 분석 결과"
          icon={<Bell className="h-4 w-4" />}
          right={
            <div className="flex items-center gap-2">
              <Badge tone="danger" dot>2건 조치 필요</Badge>
              <button onClick={() => notify("진단 규칙을 재실행했습니다")}
                className="press flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline">
                <RefreshCw className="h-3 w-3" /> 진단 규칙 재실행
              </button>
            </div>
          }
          bodyClass="grid gap-3 p-4 md:grid-cols-2"
        >
          <article className="rounded-[6px] border border-line bg-surface p-3">
            <div className="mb-2 flex items-start justify-between gap-2">
              <p className="text-[13px] font-bold text-ink">
                {lifeIssue.corp.name} <span className="text-muted">({lifeIssue.corp.code})</span>
              </p>
              <Badge tone="warning">내용연수 불일치</Badge>
            </div>
            <p className="text-[11.5px] leading-relaxed text-muted-strong">
              현지 세법상 내용연수 <strong className="text-ink">{lifeIssue.localLife}년</strong>과 본사 K-IFRS 통일 기준
              <strong className="text-ink"> 5년</strong>이 불일치하는 자산 {lifeIssue.list.length}건이 감지되었습니다.
              감가상각 누계 차액 <strong className="text-danger">₩{fmt(lifeIssue.krw)}</strong>이 발생합니다.
            </p>
            <div className="mt-2.5 space-y-1 rounded-[5px] bg-soft/70 p-2 text-[10.5px]">
              <p className="text-muted">식별 자산 <span className="font-semibold text-muted-strong">{lifeIssue.list.map((a) => a.no).join(", ") || "—"}</span></p>
              <p className="text-muted">권고 조치 <span className="font-semibold text-primary">연결조정분개 (감가상각비 가산) 자동 생성</span></p>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              <Link href="/demo/assets" className="flex-1">
                <Button size="sm" variant="outline" full>원장 확인</Button>
              </Link>
              <Button size="sm" full className="flex-1 bg-dark hover:bg-dark/90"
                onClick={() => notify("연결조정분개를 생성했습니다")}>
                조정분개 즉시 생성
              </Button>
            </div>
          </article>

          <article className="rounded-[6px] border border-line bg-surface p-3">
            <div className="mb-2 flex items-start justify-between gap-2">
              <p className="text-[13px] font-bold text-ink">
                {fxIssue.corp.name} <span className="text-muted">({fxIssue.corp.code})</span>
              </p>
              <Badge tone="warning">ERP 대사 차액</Badge>
            </div>
            <p className="text-[11.5px] leading-relaxed text-muted-strong">
              현지 ERP 고정자산 보조원장과 본사 연결전송 패키지(CFS Pack) 간
              <strong className="text-danger"> ₩{fmt(fxIssue.krw)}</strong>
              <span className="text-muted"> ({fxIssue.corp.ccy} {fmt(fxIssue.local, 0)} 상당)</span> 미대사가 발생했습니다.
            </p>
            <div className="mt-2.5 space-y-1 rounded-[5px] bg-soft/70 p-2 text-[10.5px]">
              <p className="text-muted">원인 추정 <span className="font-semibold text-muted-strong">기계장치 수선비 자본화 누락 건</span></p>
              <p className="text-muted">감사 영향 <span className="font-semibold text-danger">연결 재무제표 왜곡 위험 (수정 후 재마감 필요)</span></p>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              <Link href="/demo/migration" className="flex-1">
                <Button size="sm" variant="outline" full>대사 명세서</Button>
              </Link>
              <Button size="sm" full className="flex-1 bg-dark hover:bg-dark/90"
                onClick={() => notify("현지 법인에 재전송을 요청했습니다")}>
                재전송 긴급요청
              </Button>
            </div>
          </article>
        </Panel>

        <Panel
          title="연결 총괄 빠른 조치 툴바"
          desc="본결산 완료 및 감사 대응을 위한 원클릭 워크플로"
          icon={<CheckCircle2 className="h-4 w-4" />}
          bodyClass="p-4 space-y-2"
        >
          <Link href="/demo/upload"
            className="press flex items-center gap-3 rounded-[6px] border border-line bg-surface p-3 hover:border-primary-line hover:bg-primary-soft/40">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary">
              <Upload className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-ink">신규 자산 일괄 업로드</span>
              <span className="block truncate text-[10.5px] text-muted">K-IFRS 양식 엑셀 일괄 임포트 및 검증</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </Link>

          <button onClick={() => notify(`미마감 ${issueCnt}개 법인에 마감 독촉 공문을 발송했습니다`)}
            className="press flex w-full items-center gap-3 rounded-[6px] border border-line bg-surface p-3 text-left hover:border-primary-line hover:bg-primary-soft/40">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-accent-soft text-accent">
              <Send className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-ink">전 법인 마감 독촉 일괄 발송</span>
              <span className="block truncate text-[10.5px] text-muted">미마감 {issueCnt}개 법인 대상 D-2 긴급 마감 공문</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </button>

          <button onClick={() => notify("감사조서 패키지를 생성했습니다")}
            className="press flex w-full items-center gap-3 rounded-[6px] border border-primary-line bg-primary-soft p-3 text-left hover:brightness-[0.98]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-primary text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-primary">감사조서 패키지 다운로드</span>
              <span className="block truncate text-[10.5px] text-primary/70">유형자산 롤포워드 주석 및 감사조서 사전 생성</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" />
          </button>

          <div className="!mt-3 flex items-center justify-between rounded-[6px] border border-line bg-soft/60 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-strong">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              내부회계관리 (SOX/ICFR)
            </span>
            <span className="flex items-center gap-1.5">
              <Badge tone="success">적격 (Passed)</Badge>
              <span className="text-[10px] tabular-nums text-muted">FY{period.slice(0, 4)}-REV03</span>
            </span>
          </div>
        </Panel>
      </div>

      {/* ── 롤포워드 요약 ─────────────────────────────────── */}
      <Panel
        title="유·무형자산 롤포워드 요약"
        desc="기초 + 취득 − 처분 − 상각 + 환율변동효과 = 기말 (원 단위 자동 검산)"
        icon={<CircleDashed className="h-4 w-4" />}
        right={
          <Link href="/demo/cfs" className="flex items-center gap-1 text-[11.5px] font-bold text-primary hover:underline">
            연결결산 상세 <ArrowRight className="h-3 w-3" />
          </Link>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr>
                <Th>자산분류</Th><Th align="right">기초</Th><Th align="right">취득</Th>
                <Th align="right">처분</Th><Th align="right">상각</Th><Th align="right">환율변동효과</Th><Th align="right">기말</Th>
              </tr>
            </thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.cls} className="border-b border-line last:border-0">
                  <Td className="font-semibold">{CLASS_LABEL[c.cls as AssetClass]}</Td>
                  <Td align="right">{fmt(c.roll.open)}</Td>
                  <Td align="right">{c.roll.acq ? fmt(c.roll.acq) : "–"}</Td>
                  <Td align="right">{c.roll.disp ? `(${fmt(c.roll.disp)})` : "–"}</Td>
                  <Td align="right">({fmt(c.roll.dep)})</Td>
                  <Td align="right" className={c.roll.fx < 0 ? "text-danger" : ""}>{fmt(c.roll.fx)}</Td>
                  <Td align="right" className="font-bold text-ink">{fmt(c.roll.close)}</Td>
                </tr>
              ))}
              <tr className="bg-soft font-bold">
                <Td>합계</Td>
                <Td align="right">{fmt(total.open)}</Td>
                <Td align="right">{fmt(total.acq)}</Td>
                <Td align="right">({fmt(total.disp)})</Td>
                <Td align="right">({fmt(total.dep)})</Td>
                <Td align="right">{fmt(total.fx)}</Td>
                <Td align="right" className="text-ink">{fmt(total.close)}</Td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
