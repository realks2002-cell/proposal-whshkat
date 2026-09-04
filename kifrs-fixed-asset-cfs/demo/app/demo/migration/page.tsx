"use client";

import { CORPS, ASSETS, CCY_DECIMALS } from "@/lib/demo/data";
import { accumAt, bookValueAt, fmt } from "@/lib/demo/calc";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Button, Th, Td } from "@/components/demo/ui";
import { clsx } from "clsx";
import { CheckCircle2, AlertTriangle } from "lucide-react";

const BASE = "2025-12";
// 이관 과정에서 차이가 발생한 2개 법인 (실제로 잡아내는 화면임을 보여준다)
const GAP: Record<string, { cnt: number; cost: number; acc: number }> = {
  "TW-02": { cnt: -2, cost: -184_500, acc: -41_320 },
  "JP-01": { cnt: 0, cost: 0, acc: 336_000 },
};

export default function Migration() {
  const { t, notify, migApproved, approveMig } = useDemo();

  const rows = CORPS.map((c) => {
    const list = ASSETS.filter((a) => a.corp === c.code && a.acqDate.slice(0, 7) <= BASE);
    const src = {
      cnt: list.length,
      cost: list.reduce((s, a) => s + a.cost, 0),
      acc: list.reduce((s, a) => s + accumAt(a, BASE), 0),
      bv: list.reduce((s, a) => s + bookValueAt(a, BASE), 0),
    };
    const g = GAP[c.code];
    const dst = g
      ? { cnt: src.cnt + g.cnt, cost: src.cost + g.cost, acc: src.acc + g.acc, bv: src.bv + g.cost - g.acc }
      : src;
    const okAll = dst.cnt === src.cnt && dst.cost === src.cost && dst.acc === src.acc;
    return { c, src, dst, ok: okAll };
  });

  const bad = rows.filter((r) => !r.ok);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight">{t("migration")}</h1>
          <p className="mt-0.5 text-[12px] text-muted">기준 시점 {BASE} 잔액 · 각 법인 원본 자산 리스트와 이관 결과를 원 단위까지 대조합니다.</p>
        </div>
        <Button disabled={bad.length > 0 || migApproved}
          title={bad.length > 0 ? "차이가 있는 법인이 있어 승인할 수 없습니다" : undefined}
          onClick={() => { approveMig(); notify("이관 대사 승인 완료 — 기초 잔액이 확정되었습니다"); }}>
          {migApproved ? "승인 완료" : bad.length > 0 ? `${bad.length}개 법인 차이 · 승인 불가` : "대사 승인"}
        </Button>
      </div>

      {bad.length > 0 ? (
        <div className="flex items-start gap-2.5 rounded-[5px] border border-danger/40 bg-danger-soft px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
          <div>
            <p className="text-[13px] font-semibold text-ink">{CORPS.length - bad.length}개 법인 일치 · {bad.length}개 법인 차이 발생</p>
            <p className="mt-0.5 text-[12px] text-muted-strong">
              {bad.map((r) => `${r.c.code} ${r.c.name}`).join(" · ")} — 차이를 해소하기 전에는 승인할 수 없습니다.
              기초 잔액이 어긋난 채 확정되면 이후 모든 기간의 상각 값이 틀어집니다.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 rounded-[5px] border border-success/40 bg-success-soft px-4 py-3">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
          <p className="text-[13px] font-semibold text-ink">14개 법인 전체 일치 — 승인 후 기초 잔액으로 확정됩니다.</p>
        </div>
      )}

      <Panel title="이관 전후 대사표" bodyClass="p-0"
        desc="자산 건수 · 취득가액 합계 · 감가상각누계액 합계 · 기말 장부가액이 원본과 원 단위까지 일치해야 합니다.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1020px] border-collapse">
            <thead>
              <tr>
                <Th className="sticky left-0 bg-surface">법인</Th>
                <Th align="center" colSpan={2}>자산 건수</Th>
                <Th align="center" colSpan={2}>취득가액 합계</Th>
                <Th align="center" colSpan={2}>감가상각누계액</Th>
                <Th align="center">차이</Th>
                <Th align="center">판정</Th>
              </tr>
              <tr>
                <Th className="sticky left-0 bg-surface" />
                <Th align="right">원본</Th><Th align="right">이관후</Th>
                <Th align="right">원본</Th><Th align="right">이관후</Th>
                <Th align="right">원본</Th><Th align="right">이관후</Th>
                <Th align="center" /><Th align="center" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const dec = CCY_DECIMALS[r.c.ccy];
                const dCnt = r.dst.cnt - r.src.cnt, dCost = r.dst.cost - r.src.cost, dAcc = r.dst.acc - r.src.acc;
                return (
                  <tr key={r.c.code} className={clsx("border-b border-line last:border-0", !r.ok && "bg-danger-soft")}>
                    <Td className={clsx("sticky left-0", r.ok ? "bg-surface" : "bg-danger-soft")}>
                      <span className="font-semibold text-ink">{r.c.code}</span>
                      <span className="ml-1.5 text-muted">{r.c.name}</span>
                      <span className="ml-1.5 rounded-[3px] border border-line px-1 text-[9px] font-semibold text-muted">{r.c.ccy}</span>
                    </Td>
                    <Td align="right">{fmt(r.src.cnt)}</Td>
                    <Td align="right" className={dCnt ? "font-semibold text-danger" : ""}>{fmt(r.dst.cnt)}</Td>
                    <Td align="right">{fmt(r.src.cost, dec)}</Td>
                    <Td align="right" className={dCost ? "font-semibold text-danger" : ""}>{fmt(r.dst.cost, dec)}</Td>
                    <Td align="right">{fmt(r.src.acc, dec)}</Td>
                    <Td align="right" className={dAcc ? "font-semibold text-danger" : ""}>{fmt(r.dst.acc, dec)}</Td>
                    <Td align="center" className="text-[11px]">
                      {r.ok ? <span className="text-muted">0</span> : (
                        <span className="text-danger">
                          {dCnt ? `건수 ${dCnt}` : ""}{dCnt && (dCost || dAcc) ? " · " : ""}
                          {dCost ? `취득 ${fmt(dCost, dec)}` : ""}{dCost && dAcc ? " · " : ""}
                          {dAcc ? `누계 ${fmt(dAcc, dec)}` : ""}
                        </span>
                      )}
                    </Td>
                    <Td align="center">{r.ok ? <Badge tone="success">일치</Badge> : <Badge tone="danger">차이</Badge>}</Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="차이 원인 확인" desc="시스템이 자동으로 좁힌 후보입니다." bodyClass="p-4">
        <ul className="space-y-2.5">
          <li className="rounded-[5px] border border-line bg-page px-3 py-2.5">
            <p className="text-[12px] font-semibold text-ink">TW-02 대만생산법인 — 자산 2건 누락</p>
            <p className="mt-0.5 text-[12px] text-muted-strong">원본 파일 342·343행의 자산분류코드가 비어 있어 이관에서 제외되었습니다. 분류를 지정한 뒤 재이관이 필요합니다.</p>
          </li>
          <li className="rounded-[5px] border border-line bg-page px-3 py-2.5">
            <p className="text-[12px] font-semibold text-ink">JP-01 일본법인 — 감가상각누계액 336,000 JPY 차이</p>
            <p className="mt-0.5 text-[12px] text-muted-strong">원본은 취득월부터 상각한 반면, 등록된 회계정책은 <b className="text-ink">취득 익월부터</b>입니다. 회계정책 마스터에서 개시 시점을 확인해 주세요.</p>
          </li>
        </ul>
      </Panel>
    </div>
  );
}
