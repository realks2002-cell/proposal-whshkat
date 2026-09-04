"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  PencilLine, RotateCcw, ShieldCheck, FileText, FileSpreadsheet, Download,
  CircleCheck, TriangleAlert, X,
} from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { CALC_TYPES, DEVELOPERS, QUARTER_RANGE, SEED_FX } from "@/lib/demo/data";
import { buildLines, money, num, pct, rateLabel, quarterLabel, stamp, won, type Line } from "@/lib/demo/calc";
import { Badge, Button, Empty, Modal, Panel, Th, Td, inputCls } from "@/components/demo/ui";
import { PageHead } from "@/components/demo/shell";

export default function SettlementPage() {
  const {
    quarter, games, collections, adjustments, templates, settle, reports,
    adjust, clearAdjust, setSettle, addReport, notify,
  } = useDemo();

  const cur = collections[quarter] ?? {};
  const lines = useMemo(() => buildLines(games, quarter, cur, adjustments), [games, quarter, cur, adjustments]);
  const active = lines.filter((l) => l.revenueKRW > 0 || l.royaltyKRW > 0);

  const status = settle[quarter];
  const locked = status === "확정";

  const [editing, setEditing] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [reportDev, setReportDev] = useState<string | null>(null);

  const totalGross = active.reduce((s, l) => s + l.grossKRW, 0);
  const totalFee = active.reduce((s, l) => s + l.feeKRW, 0);
  const totalNet = active.reduce((s, l) => s + l.revenueKRW, 0);
  const totalRoyalty = active.reduce((s, l) => s + l.royaltyKRW, 0);
  const adjustedCount = active.filter((l) => l.adjusted).length;

  const byDev = DEVELOPERS.map((d) => ({
    dev: d,
    lines: active.filter((l) => l.devId === d.id),
  })).filter((x) => x.lines.length > 0);

  const startEdit = (l: Line) => {
    setEditing(l.gameId);
    setAmount(String(Math.round(l.royaltyKRW)));
    setReason(l.reason);
  };

  const saveEdit = (l: Line) => {
    adjust(l.gameId, Math.round(l.autoRoyalty), Number(amount.replace(/\D/g, "")) || 0, reason.trim());
    setEditing(null);
    notify(`${l.title} 로열티를 조정했습니다`);
  };

  const reportOf = reportDev ? byDev.find((x) => x.dev.id === reportDev) : null;

  return (
    <>
      <PageHead
        title={`${quarterLabel(quarter)} 로열티 정산`}
        meta={
          <>
            <span>{QUARTER_RANGE[quarter]}</span>
            <span className="text-line-strong">·</span>
            <span>정산 대상 {active.length}종 · 조정 {adjustedCount}건</span>
          </>
        }
        right={
          <>
            <Badge tone={locked ? "success" : status === "검토중" ? "warning" : "neutral"} dot>{status}</Badge>
            {status === "작성중" && (
              <Button variant="outline" onClick={() => { setSettle("검토중"); notify("검토 단계로 전환했습니다"); }}>
                <ShieldCheck className="h-[14px] w-[14px]" />검토 요청
              </Button>
            )}
            {status === "검토중" && (
              <>
                <Button variant="outline" onClick={() => { setSettle("작성중"); notify("작성 단계로 되돌렸습니다"); }}>
                  <RotateCcw className="h-[14px] w-[14px]" />반려
                </Button>
                <Button onClick={() => { setSettle("확정"); notify("정산을 확정했습니다"); }}>
                  <CircleCheck className="h-[14px] w-[14px]" />정산 확정
                </Button>
              </>
            )}
            {locked && (
              <Button variant="outline" onClick={() => { setSettle("검토중"); notify("확정을 해제했습니다"); }}>
                <RotateCcw className="h-[14px] w-[14px]" />확정 해제
              </Button>
            )}
          </>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "총매출", value: won(totalGross), sub: "채널 원본 통화 → 원화 환산" },
          { label: "플랫폼 수수료", value: `-${won(totalFee)}`, sub: `평균 ${totalGross > 0 ? ((totalFee / totalGross) * 100).toFixed(1) : "0.0"}%` },
          { label: "순매출", value: won(totalNet), sub: "로열티 산정 기준액" },
          { label: "산정 로열티", value: won(totalRoyalty), sub: `유효 요율 ${totalNet > 0 ? ((totalRoyalty / totalNet) * 100).toFixed(1) : "0.0"}%` },
        ].map((k, i) => (
          <div key={k.label} className="rounded-[5px] border border-line bg-surface px-4 py-3.5">
            <p className="text-[12px] font-semibold text-muted">{k.label}</p>
            <p className={clsx("mt-1.5 text-[30px] font-bold leading-none tracking-tight tabular-nums", i === 1 && "text-danger", i === 3 && "text-primary")}>
              {k.value}
            </p>
            <p className="mt-2 text-[12px] text-muted">{k.sub}</p>
          </div>
        ))}
      </div>

      <Panel
        title="게임별 정산 내역"
        desc="총매출 → 플랫폼 수수료 → 순매출 → 정산 조건 적용 → 로열티"
        className="mb-4"
        bodyClass="scroll-x"
      >
        {active.length === 0 ? (
          <Empty
            icon={<FileSpreadsheet className="h-5 w-5" />}
            title="정산할 매출이 없습니다"
            desc="채널 로우 데이터를 수집하면 게임별 정산 내역이 자동으로 산정됩니다."
          />
        ) : (
          <table className="w-full min-w-[1120px] border-collapse">
            <thead>
              <tr>
                <Th>게임 / 정산 대상</Th>
                <Th align="right" className="w-[78px]">수량</Th>
                <Th align="right" className="w-[124px]">총매출</Th>
                <Th align="right" className="w-[124px]">플랫폼 수수료</Th>
                <Th align="right" className="w-[124px]">순매출</Th>
                <Th className="w-[136px]">적용 조건</Th>
                <Th align="right" className="w-[132px]">로열티 (원)</Th>
                <Th align="right" className="w-[132px]">지급액</Th>
                <Th className="w-[92px]" align="center">조정</Th>
              </tr>
            </thead>
            <tbody>
              {active.map((l) => {
                const isEditing = editing === l.gameId;
                return (
                  <tr key={l.gameId} className={clsx("hover:bg-page", l.adjusted && "bg-warning-soft")}>
                    <Td>
                      <span className="block text-[12px] font-semibold">{l.title}</span>
                      <span className="block text-[11px] text-muted">{l.devName}</span>
                      {l.adjusted && (
                        <span className="mt-1 flex items-start gap-1 text-[11px] text-warning">
                          <TriangleAlert className="mt-[1px] h-3 w-3 shrink-0" />
                          <span>자동 산정 {won(l.autoRoyalty)} → 조정 · {l.reason}</span>
                        </span>
                      )}
                    </Td>
                    <Td align="right">{num(l.units)}</Td>
                    <Td align="right">{won(l.grossKRW)}</Td>
                    <Td align="right" className="text-danger">-{won(l.feeKRW)}</Td>
                    <Td align="right" className="font-semibold">{won(l.revenueKRW)}</Td>
                    <Td>
                      <span className="block text-[11px] font-semibold">{CALC_TYPES.find((t) => t.key === l.cond.type)!.label}</span>
                      <span className="block text-[11px] text-muted">{rateLabel(l.cond)}</span>
                    </Td>
                    <Td align="right">
                      {isEditing ? (
                        <input
                          className={clsx(inputCls, "text-right tabular-nums")}
                          value={amount}
                          aria-label={`${l.title} 로열티 조정액`}
                          onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                        />
                      ) : (
                        <span className={clsx("font-semibold", l.adjusted && "text-warning")}>{won(l.royaltyKRW)}</span>
                      )}
                    </Td>
                    <Td align="right">
                      <span className="block">{money(l.payout, l.currency)}</span>
                      <span className="block text-[11px] text-muted">1 {l.currency} = {l.fx.toLocaleString()}원</span>
                    </Td>
                    <Td align="center">
                      {isEditing ? (
                        <div className="flex flex-col items-stretch gap-1.5">
                          <input
                            className={clsx(inputCls, "text-left")}
                            placeholder="조정 사유 (필수)"
                            value={reason}
                            aria-label={`${l.title} 조정 사유`}
                            onChange={(e) => setReason(e.target.value)}
                          />
                          <div className="flex gap-1">
                            <Button size="xs" disabled={reason.trim().length < 2} onClick={() => saveEdit(l)}>저장</Button>
                            <Button size="xs" variant="ghost" onClick={() => setEditing(null)}><X className="h-3 w-3" /></Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-center gap-1">
                          <button
                            disabled={locked}
                            onClick={() => startEdit(l)}
                            aria-label={`${l.title} 로열티 조정`}
                            className="press rounded-[5px] border border-line p-1.5 text-muted hover:bg-page hover:text-primary disabled:pointer-events-none disabled:opacity-40"
                          >
                            <PencilLine className="h-3.5 w-3.5" />
                          </button>
                          {l.adjusted && (
                            <button
                              disabled={locked}
                              onClick={() => { clearAdjust(l.gameId); notify("조정을 취소했습니다"); }}
                              aria-label={`${l.title} 조정 취소`}
                              className="press rounded-[5px] border border-line p-1.5 text-muted hover:bg-page hover:text-danger disabled:pointer-events-none disabled:opacity-40"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </Td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-page font-semibold">
                <Td>합계 · {active.length}종</Td>
                <Td align="right">{num(active.reduce((s, l) => s + l.units, 0))}</Td>
                <Td align="right">{won(totalGross)}</Td>
                <Td align="right" className="text-danger">-{won(totalFee)}</Td>
                <Td align="right">{won(totalNet)}</Td>
                <Td />
                <Td align="right" className="text-primary">{won(totalRoyalty)}</Td>
                <Td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        )}
      </Panel>

      <Panel
        title="정산 대상별 보고서"
        desc={locked ? "확정된 정산 내역으로 대상별 지정 양식 보고서를 발행합니다" : "정산을 확정하면 보고서를 발행할 수 있습니다"}
        bodyClass="scroll-x"
      >
        <table className="w-full min-w-[860px] border-collapse">
          <thead>
            <tr>
              <Th>정산 대상</Th>
              <Th className="w-[196px]">보고서 양식</Th>
              <Th align="right" className="w-[80px]">타이틀</Th>
              <Th align="right" className="w-[140px]">로열티 (원)</Th>
              <Th align="right" className="w-[140px]">지급액</Th>
              <Th className="w-[236px]" align="center">발행</Th>
            </tr>
          </thead>
          <tbody>
            {byDev.map(({ dev, lines: dl }) => {
              const sum = dl.reduce((s, l) => s + l.royaltyKRW, 0);
              const tpl = templates.find((t) => t.id === (games.find((g) => g.devId === dev.id)?.templateId ?? dev.templateId)) ?? templates[0];
              const issued = reports.find((r) => r.quarter === quarter && r.devId === dev.id);
              return (
                <tr key={dev.id} className="hover:bg-page">
                  <Td>
                    <span className="block text-[12px] font-semibold">{dev.name}</span>
                    <span className="block text-[11px] text-muted">{dev.country} · {dev.contact}</span>
                  </Td>
                  <Td>
                    <span className="block">{tpl.name}</span>
                    <span className="block font-mono text-[11px] text-muted">{tpl.file}</span>
                  </Td>
                  <Td align="right">{dl.length}종</Td>
                  <Td align="right" className="font-semibold">{won(sum)}</Td>
                  <Td align="right">{money(sum / SEED_FX[quarter][dev.currency], dev.currency)}</Td>
                  <Td align="center">
                    <div className="flex justify-center gap-1.5">
                      <Button size="sm" variant="outline" disabled={!locked} onClick={() => setReportDev(dev.id)}>
                        <FileText className="h-3.5 w-3.5" />미리보기
                      </Button>
                      <Button
                        size="sm"
                        disabled={!locked}
                        onClick={() => {
                          addReport({ id: `r_${dev.id}_${quarter}`, quarter, devId: dev.id, templateId: tpl.id, createdAt: stamp(), by: "한지우" });
                          notify(`${dev.name} 보고서를 발행했습니다`);
                        }}
                      >
                        {issued ? "재발행" : "보고서 생성"}
                      </Button>
                    </div>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>

      <Modal open={!!reportOf} onClose={() => setReportDev(null)} title="보고서 미리보기" width={760}>
        {reportOf && (() => {
          const dev = reportOf.dev;
          const tpl = templates.find((t) => t.id === dev.templateId) ?? templates[0];
          const sum = reportOf.lines.reduce((s, l) => s + l.royaltyKRW, 0);
          const fx = SEED_FX[quarter][dev.currency];
          return (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="primary">{tpl.name}</Badge>
                  <span className="font-mono text-[11px] text-muted">{tpl.file}</span>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => notify(`${tpl.file} 다운로드를 시작했습니다`)}>
                    <FileSpreadsheet className="h-3.5 w-3.5" />엑셀
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => notify("PDF 다운로드를 시작했습니다")}>
                    <Download className="h-3.5 w-3.5" />PDF
                  </Button>
                </div>
              </div>

              <div className="max-h-[64vh] overflow-auto rounded-[5px] border border-line bg-page p-4">
                <div className="mx-auto bg-surface px-8 py-8 shadow-sm" style={{ width: 620 }}>
                  <p className="text-center text-[15px] font-bold tracking-tight">
                    {quarterLabel(quarter)} 로열티 정산 보고서
                  </p>
                  <p className="mt-1 text-center text-[11px] text-muted">{QUARTER_RANGE[quarter]}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 border-y border-line py-3 text-[11px]">
                    <div className="flex justify-between"><dt className="text-muted">정산 대상</dt><dd className="font-semibold">{dev.name}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted">지급 통화</dt><dd className="font-semibold">{dev.currency}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted">담당</dt><dd className="font-semibold">{dev.contact}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted">적용 환율</dt><dd className="font-semibold tabular-nums">1 {dev.currency} = {fx.toLocaleString()}원</dd></div>
                  </dl>

                  <table className="mt-4 w-full border-collapse text-[11px]">
                    <thead>
                      <tr className="border-b border-ink/70 text-left">
                        {tpl.columns.map((c) => (
                          <th key={c} className={clsx("py-1.5 font-semibold", c !== tpl.columns[0] && "text-right")}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {reportOf.lines.map((l) => (
                        <tr key={l.gameId} className="border-b border-line">
                          <td className="py-1.5">{l.title}</td>
                          <td className="py-1.5 text-right tabular-nums">{num(l.units)}</td>
                          <td className="py-1.5 text-right tabular-nums">{num(l.revenueKRW)}</td>
                          <td className="py-1.5 text-right tabular-nums">{pct(l.revenueKRW > 0 ? l.royaltyKRW / l.revenueKRW : 0)}</td>
                          <td className="py-1.5 text-right tabular-nums">{money(l.royaltyKRW / fx, dev.currency)}</td>
                          <td className="py-1.5 text-right tabular-nums">{quarter}</td>
                          {tpl.columns.length > 6 && <td className="py-1.5 text-right tabular-nums">{fx.toLocaleString()}</td>}
                          {tpl.columns.length > 7 && <td className="py-1.5 text-right tabular-nums">—</td>}
                        </tr>
                      ))}
                      <tr className="font-bold">
                        <td className="py-2">합계</td>
                        <td className="py-2 text-right tabular-nums">{num(reportOf.lines.reduce((s, l) => s + l.units, 0))}</td>
                        <td className="py-2 text-right tabular-nums">{num(reportOf.lines.reduce((s, l) => s + l.revenueKRW, 0))}</td>
                        <td />
                        <td className="py-2 text-right tabular-nums">{money(sum / fx, dev.currency)}</td>
                        <td colSpan={3} />
                      </tr>
                    </tbody>
                  </table>

                  <p className="mt-5 text-[10px] leading-relaxed text-muted">{tpl.note}</p>
                  <p className="mt-6 text-right text-[11px] font-semibold">코노하나 코리아 · 콘솔게임 유통사업부</p>
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>
    </>
  );
}
