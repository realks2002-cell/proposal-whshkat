"use client";

import { useState } from "react";
import { CORPS, CLASS_LABEL, ASSETS, INTANGIBLE, CCY_DECIMALS, type AssetClass } from "@/lib/demo/data";
import { byClass, classByCorp, sumRolls, fmt, bookValueAt, accumAt, corpOf } from "@/lib/demo/calc";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Th, Td, Button } from "@/components/demo/ui";
import { clsx } from "clsx";
import { ChevronRight, ChevronDown, CheckCircle2, AlertTriangle } from "lucide-react";

export default function CFS() {
  const { period, closeMap, t } = useDemo();
  const [openCls, setOpenCls] = useState<AssetClass | null>(null);
  const [openCorp, setOpenCorp] = useState<string | null>(null);

  const unclosed = CORPS.filter((c) => closeMap[c.code]?.[period] !== "closed");
  const closedCodes = CORPS.filter((c) => closeMap[c.code]?.[period] === "closed").map((c) => c.code);

  const classes = byClass(period, closedCodes);
  const tangible = classes.filter((c) => !INTANGIBLE.includes(c.cls));
  const intangible = classes.filter((c) => INTANGIBLE.includes(c.cls));
  const total = sumRolls(classes.map((c) => c.roll));
  const diff = total.open + total.acq - total.disp - total.dep + total.fx - total.close;

  const Row = ({ c }: { c: { cls: AssetClass; roll: ReturnType<typeof sumRolls> } }) => {
    const open = openCls === c.cls;
    return (
      <>
        <tr onClick={() => { setOpenCls(open ? null : c.cls); setOpenCorp(null); }}
          className={clsx("cursor-pointer border-b border-line transition-colors hover:bg-page", open && "bg-primary-soft")}>
          <Td>
            <span className="flex items-center gap-1.5 font-medium text-ink">
              {open ? <ChevronDown className="h-3.5 w-3.5 text-primary" /> : <ChevronRight className="h-3.5 w-3.5 text-muted" />}
              {CLASS_LABEL[c.cls]}
            </span>
          </Td>
          <Td align="right">{fmt(c.roll.open)}</Td>
          <Td align="right">{c.roll.acq ? fmt(c.roll.acq) : "–"}</Td>
          <Td align="right">{c.roll.disp ? `(${fmt(c.roll.disp)})` : "–"}</Td>
          <Td align="right">({fmt(c.roll.dep)})</Td>
          <Td align="right" className={c.roll.fx < 0 ? "text-danger" : "text-success"}>{fmt(c.roll.fx)}</Td>
          <Td align="right" className="font-semibold text-ink">{fmt(c.roll.close)}</Td>
        </tr>
        {open && classByCorp(period, c.cls).filter((x) => closedCodes.includes(x.corp.code)).map((x) => {
          const co = openCorp === `${c.cls}-${x.corp.code}`;
          const dec = CCY_DECIMALS[x.corp.ccy];
          return (
            <>
              <tr key={x.corp.code} onClick={() => setOpenCorp(co ? null : `${c.cls}-${x.corp.code}`)}
                className={clsx("cursor-pointer border-b border-line bg-page/60 transition-colors hover:bg-page", co && "bg-primary-soft/60")}>
                <Td>
                  <span className="flex items-center gap-1.5 pl-5 text-[11px] text-muted-strong">
                    {co ? <ChevronDown className="h-3 w-3 text-primary" /> : <ChevronRight className="h-3 w-3 text-muted" />}
                    {x.corp.code} {x.corp.name}
                    <span className="rounded-[3px] border border-line px-1 text-[9px] font-semibold text-muted">{x.corp.ccy}</span>
                  </span>
                </Td>
                <Td align="right" className="text-[11px]">{fmt(x.krw.open)}</Td>
                <Td align="right" className="text-[11px]">{x.krw.acq ? fmt(x.krw.acq) : "–"}</Td>
                <Td align="right" className="text-[11px]">{x.krw.disp ? `(${fmt(x.krw.disp)})` : "–"}</Td>
                <Td align="right" className="text-[11px]">({fmt(x.krw.dep)})</Td>
                <Td align="right" className="text-[11px]">{fmt(x.krw.fx)}</Td>
                <Td align="right" className="text-[11px] font-semibold">{fmt(x.krw.close)}</Td>
              </tr>
              {co && (
                <tr key={`${x.corp.code}-d`} className="border-b border-line bg-surface">
                  <td colSpan={7} className="px-4 py-3">
                    <p className="mb-2 pl-10 text-[11px] font-semibold text-muted">
                      개별 자산 내역 · 현지통화 {x.corp.ccy} (기말환율 {x.corp.rateEnd} · 평균환율 {x.corp.rateAvg})
                    </p>
                    <div className="ml-10 overflow-x-auto rounded-[5px] border border-line">
                      <table className="w-full min-w-[620px] border-collapse">
                        <thead><tr><Th>자산번호</Th><Th>자산명</Th><Th align="right">취득가액</Th><Th align="right">상각누계</Th><Th align="right">기말장부가액</Th></tr></thead>
                        <tbody>
                          {ASSETS.filter((a) => a.corp === x.corp.code && a.cls === c.cls && a.acqDate.slice(0, 7) <= period && (!a.disposed || a.disposed.date.slice(0, 7) > period))
                            .slice(0, 6).map((a) => (
                            <tr key={a.id} className="border-b border-line last:border-0">
                              <Td className="font-mono text-[10px]">{a.no}</Td>
                              <Td>{a.name}</Td>
                              <Td align="right">{fmt(a.cost, dec)}</Td>
                              <Td align="right">({fmt(accumAt(a, period), dec)})</Td>
                              <Td align="right" className="font-semibold">{fmt(bookValueAt(a, period), dec)}</Td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
            </>
          );
        })}
      </>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight">{t("cfs")}</h1>
          <p className="mt-0.5 text-[12px] text-muted">{period} · 마감된 법인의 확정 스냅샷만 반영합니다</p>
        </div>
        <Button variant="ghost">엑셀 다운로드</Button>
      </div>

      {unclosed.length > 0 ? (
        <div className="flex items-start gap-2.5 rounded-[5px] border border-warning/40 bg-warning-soft px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <div>
            <p className="text-[13px] font-semibold text-ink">14개 법인 중 {CORPS.length - unclosed.length}개 마감 완료</p>
            <p className="mt-0.5 text-[12px] text-muted-strong">
              미마감 {unclosed.length}개 법인 — {unclosed.map((c) => `${c.code} ${c.name}`).join(" · ")} · 아래 합계에서 제외되어 있습니다.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 rounded-[5px] border border-success/40 bg-success-soft px-4 py-3">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
          <p className="text-[13px] font-semibold text-ink">14개 법인 전체 마감 완료 — 연결결산에 전액 반영됩니다.</p>
        </div>
      )}

      <Panel title="유·무형자산 BS 롤포워드" bodyClass="p-0"
        desc="기초 + 취득 − 처분 − 상각 + 환율변동효과 = 기말 · 행을 클릭하면 법인별 → 개별 자산까지 내려갑니다"
        right={<Badge tone={Math.abs(diff) < 1 ? "success" : "danger"}>{Math.abs(diff) < 1 ? "✓ 검산 일치" : `검산 차이 ${fmt(diff)}`}</Badge>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse">
            <thead><tr>
              <Th>구분</Th><Th align="right">기초</Th><Th align="right">취득</Th><Th align="right">처분</Th>
              <Th align="right">상각</Th><Th align="right">환율변동효과</Th><Th align="right">기말</Th>
            </tr></thead>
            <tbody>
              <tr className="bg-page"><Td colSpan={7} className="text-[11px] font-bold uppercase tracking-wider text-muted">유형자산</Td></tr>
              {tangible.map((c) => <Row key={c.cls} c={c} />)}
              <tr className="bg-page"><Td colSpan={7} className="text-[11px] font-bold uppercase tracking-wider text-muted">무형자산</Td></tr>
              {intangible.map((c) => <Row key={c.cls} c={c} />)}
              <tr className="bg-dark text-white">
                <Td className="font-bold text-white">합계 (KRW)</Td>
                <Td align="right" className="font-semibold text-white">{fmt(total.open)}</Td>
                <Td align="right" className="font-semibold text-white">{fmt(total.acq)}</Td>
                <Td align="right" className="font-semibold text-white">({fmt(total.disp)})</Td>
                <Td align="right" className="font-semibold text-white">({fmt(total.dep)})</Td>
                <Td align="right" className="font-semibold text-white">{fmt(total.fx)}</Td>
                <Td align="right" className="font-bold text-white">{fmt(total.close)}</Td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="적용 환율" desc="BS 항목은 기말환율, 손익·거래 항목은 평균환율. 그 차이는 환율변동효과로 표시됩니다." bodyClass="p-4">
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from(new Set(CORPS.map((c) => c.ccy))).map((ccy) => {
            const c = CORPS.find((x) => x.ccy === ccy)!;
            return (
              <div key={ccy} className="rounded-[5px] border border-line bg-page p-3">
                <p className="text-[11px] font-bold text-ink">{ccy} <span className="font-normal text-muted">/ KRW</span></p>
                <p className="mt-1.5 text-[12px] tabular-nums text-muted-strong">기말 <b className="text-ink">{c.rateEnd}</b></p>
                <p className="text-[12px] tabular-nums text-muted-strong">평균 <b className="text-ink">{c.rateAvg}</b></p>
                <p className="mt-1 text-[10px] text-muted">소수 {CCY_DECIMALS[ccy]}자리</p>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
