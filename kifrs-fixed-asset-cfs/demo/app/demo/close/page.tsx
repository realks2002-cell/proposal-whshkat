"use client";

import { useState } from "react";
import { CORPS, PERIODS } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { Panel, Badge, Button, Modal, Field, Th, Td } from "@/components/demo/ui";
import { clsx } from "clsx";
import { Lock, LockOpen, RefreshCw, CircleDashed, ShieldAlert } from "lucide-react";

export default function ClosePage() {
  const { closeMap, setClose, reopen, logs, notify, t } = useDemo();
  const [reopenTarget, setReopenTarget] = useState<{ corp: string; period: string } | null>(null);
  const [reason, setReason] = useState("");

  const prevOf = (p: string) => PERIODS[PERIODS.indexOf(p) - 1];
  const canClose = (corp: string, p: string) => {
    const prev = prevOf(p);
    if (!prev) return true;
    return closeMap[corp][prev] === "closed";
  };

  const closedCnt = (p: string) => CORPS.filter((c) => closeMap[c.code][p] === "closed").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight">{t("close")}</h1>
          <p className="mt-0.5 text-[12px] text-muted">직전월 마감이 완료된 법인만 차월을 진행할 수 있습니다. 마감 시점에 그 달의 계산 결과가 확정값으로 고정됩니다.</p>
        </div>
      </div>

      <Panel title="법인 × 기간 마감 매트릭스" bodyClass="p-0"
        desc="마감된 셀은 잠깁니다. 재오픈하면 이후 월이 재계산 대기로 전환되어, 다시 마감하기 전까지 연결결산에 반영되지 않습니다.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse">
            <thead>
              <tr>
                <Th className="sticky left-0 bg-surface">법인</Th>
                {PERIODS.map((p) => (
                  <Th key={p} align="center">
                    <span className="block">{p}</span>
                    <span className="block text-[9px] font-normal text-muted">{closedCnt(p)}/14</span>
                  </Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CORPS.map((c) => (
                <tr key={c.code} className="border-b border-line last:border-0">
                  <Td className="sticky left-0 bg-surface">
                    <span className="font-semibold text-ink">{c.code}</span>
                    <span className="ml-1.5 text-muted">{c.name}</span>
                    <span className="ml-1.5 rounded-[3px] border border-line px-1 text-[9px] font-semibold text-muted">{c.ccy}</span>
                  </Td>
                  {PERIODS.map((p) => {
                    const st = closeMap[c.code][p];
                    const allowed = canClose(c.code, p);
                    return (
                      <Td key={p} align="center">
                        {st === "closed" ? (
                          <button onClick={() => { setReopenTarget({ corp: c.code, period: p }); setReason(""); }}
                            className="press mx-auto flex items-center gap-1 rounded-[5px] border border-line bg-page px-2 py-1 text-[11px] font-semibold text-muted-strong hover:border-line-strong hover:text-ink">
                            <Lock className="h-3 w-3" /> 마감
                          </button>
                        ) : st === "pending" ? (
                          <button onClick={() => { setClose(c.code, p, "closed"); notify(`${c.code} ${p} 재마감 완료 — 스냅샷 재확정`); }}
                            className="press mx-auto flex items-center gap-1 rounded-[5px] border border-warning/50 bg-warning-soft px-2 py-1 text-[11px] font-semibold text-warning hover:bg-warning/10">
                            <RefreshCw className="h-3 w-3" /> 재계산 대기
                          </button>
                        ) : (
                          <button disabled={!allowed}
                            title={allowed ? undefined : `${prevOf(p)} 마감이 완료되어야 진행할 수 있습니다`}
                            onClick={() => { setClose(c.code, p, "closed"); notify(`${c.code} ${p} 마감 완료 — 기초·당월상각·누계·기말이 확정값으로 고정되었습니다`); }}
                            className={clsx("press mx-auto flex items-center gap-1 rounded-[5px] border px-2 py-1 text-[11px] font-semibold",
                              allowed ? "border-accent/50 bg-accent-soft text-accent hover:bg-accent/10"
                                : "cursor-not-allowed border-line bg-page text-muted opacity-50")}>
                            <CircleDashed className="h-3 w-3" /> 미마감
                          </button>
                        )}
                      </Td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="마감 이력" desc="마감·재오픈은 누가 언제 왜 했는지 전부 기록됩니다." bodyClass="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead><tr><Th>일시</Th><Th>법인</Th><Th>기간</Th><Th>작업</Th><Th>수행자</Th><Th>사유</Th></tr></thead>
            <tbody>
              {logs.slice(0, 10).map((l, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <Td className="tabular-nums text-muted">{l.at}</Td>
                  <Td className="font-semibold">{l.corp}</Td>
                  <Td className="tabular-nums">{l.period}</Td>
                  <Td><Badge tone={l.action === "마감" ? "success" : l.action === "마감 재오픈" ? "danger" : "warning"}>{l.action}</Badge></Td>
                  <Td>{l.by}</Td>
                  <Td className="text-muted">{l.reason ?? "–"}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Modal open={!!reopenTarget} onClose={() => setReopenTarget(null)} title="마감 재오픈">
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 rounded-[5px] border border-danger/30 bg-danger-soft px-3 py-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            <p className="text-[12px] leading-relaxed text-muted-strong">
              <b className="text-ink">{reopenTarget?.corp} · {reopenTarget?.period}</b> 마감을 해제합니다.
              해제 시 이후 월은 <b className="text-ink">재계산 대기</b> 상태가 되며, 다시 마감하기 전까지 연결결산에 반영되지 않습니다.
            </p>
          </div>
          <Field label="재오픈 사유" required hint="사유 없이는 재오픈할 수 없습니다. 감사 로그에 그대로 기록됩니다.">
            <input value={reason} onChange={(e) => setReason(e.target.value)}
              placeholder="예: 취득일 오등록 정정 (자산번호 CN-01-MA-0012)"
              className="h-9 w-full rounded-[5px] border border-line bg-surface px-3 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
          </Field>
          <p className="flex items-center gap-1.5 text-[11px] text-muted"><LockOpen className="h-3 w-3" /> 재오픈 권한: 본사 관리자 이상</p>
          <div className="flex justify-end gap-2 border-t border-line pt-3">
            <Button variant="ghost" onClick={() => setReopenTarget(null)}>취소</Button>
            <Button variant="danger" disabled={reason.trim().length < 2}
              onClick={() => {
                if (!reopenTarget) return;
                reopen(reopenTarget.corp, reopenTarget.period, reason.trim());
                notify(`${reopenTarget.corp} ${reopenTarget.period} 재오픈 — 이후 월이 재계산 대기로 전환되었습니다`);
                setReopenTarget(null);
              }}>재오픈</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
