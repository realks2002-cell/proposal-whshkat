"use client";

import { useState } from "react";
import { Plus, ChevronRight, FileSpreadsheet, Trash2, X, Ship } from "lucide-react";
import { useDemo, projectName, manufacturerName } from "@/lib/demo/store";
import {
  fmtMoney, poTotal, daysUntil, type PurchaseOrder, type PoStatus, type LineItem,
} from "@/lib/demo/data";
import { exportOrderTemplate } from "@/lib/demo/excel";
import { Card, PageHeader, StatusPill, Btn, EmptyState } from "@/components/demo/ui";

const FLOW: PoStatus[] = ["registered", "producing", "shipped", "done"];
const TONE: Record<PoStatus, "neutral" | "warning" | "info" | "success"> = {
  registered: "neutral", producing: "warning", shipped: "info", done: "success",
};
const LABEL: Record<PoStatus, string> = {
  registered: "발주등록", producing: "생산중", shipped: "출고", done: "완료",
};

export default function OrdersPage() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader
        title="발주 관리 (PO)"
        desc="발주 등록·진행 상황 자동 추적. 단계 버튼으로 발주등록 → 생산중 → 출고 → 완료를 진행합니다."
        actions={
          <div className="flex gap-2">
            <Btn variant="outline" onClick={() => exportOrderTemplate(state.orders, state)}><FileSpreadsheet className="h-3.5 w-3.5" /> 엑셀 export</Btn>
            <Btn onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 새 발주</Btn>
          </div>
        }
      />

      {/* 진행 단계별 요약 */}
      <div className="grid grid-cols-4 gap-3">
        {FLOW.map((s) => {
          const cnt = state.orders.filter((o) => o.status === s).length;
          return (
            <Card key={s}>
              <div className="p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">{LABEL[s]}</div>
                <div className="mt-1 text-xl font-bold tabular-nums">{cnt}<span className="ml-0.5 text-[12px] font-normal text-[#9CA3AF]">건</span></div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead>
              <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]">
                <Th>발주번호</Th><Th>프로젝트</Th><Th>제조사</Th><Th>발주일</Th><Th>납기일</Th><Th className="text-right">금액</Th><Th>진행</Th><Th></Th>
              </tr>
            </thead>
            <tbody>
              {state.orders.map((o) => {
                const d = daysUntil(o.dueDate);
                const imminent = o.status !== "done" && d <= 10;
                const next = FLOW[FLOW.indexOf(o.status) + 1];
                return (
                  <tr key={o.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                    <Td className="font-mono font-medium">{o.no}</Td>
                    <Td>{projectName(state, o.projectId)}</Td>
                    <Td className="text-[#4B5563]">{manufacturerName(state, o.manufacturerId)}</Td>
                    <Td className="tabular-nums">{o.date}</Td>
                    <Td className="tabular-nums">
                      <div className="flex items-center gap-1.5">
                        {o.dueDate}
                        {imminent && <StatusPill tone={d < 0 ? "danger" : "warning"}>{d < 0 ? `${-d}일 지연` : d === 0 ? "오늘" : `D-${d}`}</StatusPill>}
                      </div>
                    </Td>
                    <Td className="text-right font-semibold tabular-nums">{fmtMoney(poTotal(o), o.currency)}</Td>
                    <Td><StatusPill tone={TONE[o.status]}>{LABEL[o.status]}</StatusPill></Td>
                    <Td>
                      <div className="flex items-center justify-end gap-1">
                        {next ? (
                          <Btn size="sm" variant="outline" onClick={() => dispatch({ type: "ADVANCE_ORDER", id: o.id })}>
                            {LABEL[next]} <ChevronRight className="h-3 w-3" />
                          </Btn>
                        ) : (
                          <span className="text-[11px] text-[#9CA3AF]">—</span>
                        )}
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {state.orders.length === 0 && <EmptyState title="발주가 없습니다" />}
      </Card>

      <p className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF]">
        <Ship className="h-3 w-3" /> 출고 단계 발주는 선적 스케줄에서 Commercial Invoice·Packing List로 연동 생성됩니다.
      </p>

      {open && <OrderForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function Th({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-2.5 text-left font-semibold ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}

function OrderForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const [projectId, setProjectId] = useState(state.projects[0]?.id ?? "");
  const [dueDate, setDueDate] = useState("2026-07-20");
  const [items, setItems] = useState<LineItem[]>([{ name: "", hsCode: "", qty: 1, unit: "EA", unitPrice: 0 }]);
  const proj = state.projects.find((p) => p.id === projectId);
  const total = items.reduce((s, it) => s + it.qty * it.unitPrice, 0);

  function update(i: number, patch: Partial<LineItem>) {
    setItems((arr) => arr.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  }
  function save() {
    if (!proj) return;
    const seq = String(state.orders.length + 30).padStart(3, "0");
    const o: PurchaseOrder = {
      id: "o" + Date.now(), no: `PO-2606-${seq}`, projectId, manufacturerId: proj.manufacturerId,
      date: "2026-06-30", dueDate, currency: proj.currency, items: items.filter((it) => it.name.trim()), status: "registered",
    };
    if (o.items.length === 0) { alert("품목을 1개 이상 입력하세요."); return; }
    dispatch({ type: "ADD_ORDER", order: o });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[#E2E2E2] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h3 className="text-sm font-semibold tracking-tight">새 발주(PO)</h3>
          <button onClick={onClose} className="rounded-[2px] p-1 text-[#6B7280] hover:bg-[#F7F7F5]"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold">프로젝트(선번)</span>
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
                {state.projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold">납기일</span>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]" />
            </label>
          </div>
          <div className="text-[12px] text-[#6B7280]">제조사 · <span className="font-medium text-[#121212]">{proj ? manufacturerName(state, proj.manufacturerId) : "—"}</span> · 통화 {proj?.currency}</div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[12px] font-semibold">품목</span>
              <Btn size="sm" variant="outline" onClick={() => setItems((a) => [...a, { name: "", hsCode: "", qty: 1, unit: "EA", unitPrice: 0 }])}><Plus className="h-3 w-3" /> 행 추가</Btn>
            </div>
            <div className="space-y-2">
              {items.map((it, i) => (
                <div key={i} className="grid grid-cols-[1fr_80px_56px_90px_28px] items-center gap-1.5">
                  <input value={it.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="품목명" className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-[12px] outline-none focus:ring-2 focus:ring-[#326891]" />
                  <input value={it.hsCode} onChange={(e) => update(i, { hsCode: e.target.value })} placeholder="HS" className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-[12px] outline-none focus:ring-2 focus:ring-[#326891]" />
                  <input type="number" value={it.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-right text-[12px] tabular-nums outline-none focus:ring-2 focus:ring-[#326891]" />
                  <input type="number" value={it.unitPrice} onChange={(e) => update(i, { unitPrice: Number(e.target.value) })} placeholder="단가" className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-right text-[12px] tabular-nums outline-none focus:ring-2 focus:ring-[#326891]" />
                  <button onClick={() => setItems((a) => a.filter((_, idx) => idx !== i))} className="flex h-9 items-center justify-center rounded-[2px] text-[#9CA3AF] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#E2E2E2] pt-3">
            <span className="text-[12px] text-[#6B7280]">합계 ({proj?.currency})</span>
            <span className="text-lg font-bold tabular-nums">{proj ? fmtMoney(total, proj.currency) : total}</span>
          </div>
          <div className="flex justify-end gap-2">
            <Btn variant="outline" onClick={onClose}>취소</Btn>
            <Btn onClick={save}>발주 등록</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
