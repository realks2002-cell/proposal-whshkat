"use client";

import { useState } from "react";
import { Plus, Download, Trash2, FileSpreadsheet, FileText, Sparkles, X } from "lucide-react";
import { useDemo, projectName, customerName } from "@/lib/demo/store";
import {
  fmtMoney, quoteTotal, type Quote, type QuoteStatus, type LineItem, type Currency,
} from "@/lib/demo/data";
import { exportQuoteXlsx } from "@/lib/demo/excel";
import { printQuote } from "@/lib/demo/print";
import { Card, PageHeader, StatusPill, Btn, EmptyState, AiBadge } from "@/components/demo/ui";

const STATUS_TONE: Record<QuoteStatus, "neutral" | "info" | "success" | "danger"> = {
  draft: "neutral", sent: "info", accepted: "success", rejected: "danger",
};
const STATUS_LABEL: Record<QuoteStatus, string> = {
  draft: "초안", sent: "발송", accepted: "수주확정", rejected: "거절",
};
const NEXT_STATUS: Record<QuoteStatus, QuoteStatus | null> = {
  draft: "sent", sent: "accepted", accepted: null, rejected: null,
};

export default function QuotesPage() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Quote | null>(null);

  return (
    <div className="space-y-5">
      <PageHeader
        title="견적서"
        desc="견적 작성·이력 관리·엑셀 다운로드. 수주확정 시 발주·선적으로 연결됩니다."
        actions={<Btn onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 새 견적서</Btn>}
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead>
              <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]">
                <Th>견적번호</Th><Th>고객사</Th><Th>프로젝트</Th><Th>작성일</Th><Th>인코텀즈</Th><Th className="text-right">금액</Th><Th>상태</Th><Th></Th>
              </tr>
            </thead>
            <tbody>
              {state.quotes.map((q) => (
                <tr key={q.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                  <Td>
                    <button onClick={() => setDetail(q)} className="flex items-center gap-1.5 font-mono font-medium text-[#326891] hover:underline">
                      {q.no} {q.source === "ai" && <AiBadge />}
                    </button>
                  </Td>
                  <Td>{customerName(state, q.customerId)}</Td>
                  <Td className="text-[#4B5563]">{projectName(state, q.projectId)}</Td>
                  <Td className="tabular-nums">{q.date}</Td>
                  <Td className="text-[#4B5563]">{q.incoterms}</Td>
                  <Td className="text-right font-semibold tabular-nums">{fmtMoney(quoteTotal(q), q.currency)}</Td>
                  <Td><StatusPill tone={STATUS_TONE[q.status]}>{STATUS_LABEL[q.status]}</StatusPill></Td>
                  <Td>
                    <div className="flex items-center justify-end gap-1">
                      <button title="PDF 다운로드" onClick={() => printQuote(q, customerName(state, q.customerId), projectName(state, q.projectId))} className="rounded-[2px] p-1.5 text-[#326891] hover:bg-[#326891]/10">
                        <FileText className="h-3.5 w-3.5" />
                      </button>
                      <button title="엑셀 다운로드" onClick={() => exportQuoteXlsx(q, customerName(state, q.customerId), projectName(state, q.projectId))} className="rounded-[2px] p-1.5 text-[#326891] hover:bg-[#326891]/10">
                        <FileSpreadsheet className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {state.quotes.length === 0 && <EmptyState title="견적서가 없습니다" desc="새 견적서를 작성해 보세요." />}
      </Card>

      {open && <QuoteForm onClose={() => setOpen(false)} />}
      {detail && (
        <QuoteDetail
          q={detail}
          onClose={() => setDetail(null)}
          onAdvance={(s) => { dispatch({ type: "SET_QUOTE_STATUS", id: detail.id, status: s }); setDetail({ ...detail, status: s }); }}
        />
      )}
    </div>
  );
}

function Th({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-2.5 text-left font-semibold ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}

function QuoteForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const [projectId, setProjectId] = useState(state.projects[0]?.id ?? "");
  const [items, setItems] = useState<LineItem[]>([{ name: "", hsCode: "", qty: 1, unit: "EA", unitPrice: 0 }]);

  const proj = state.projects.find((p) => p.id === projectId);
  const total = items.reduce((s, it) => s + it.qty * it.unitPrice, 0);

  function update(i: number, patch: Partial<LineItem>) {
    setItems((arr) => arr.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  }

  function save() {
    if (!proj) return;
    const seq = String(state.quotes.length + 20).padStart(3, "0");
    const q: Quote = {
      id: "q" + Date.now(), no: `QT-2606-${seq}`, projectId, customerId: proj.customerId,
      date: "2026-06-30", validUntil: "2026-07-30", incoterms: proj.incoterms, currency: proj.currency,
      items: items.filter((it) => it.name.trim()), status: "draft", source: "manual",
    };
    if (q.items.length === 0) { alert("품목을 1개 이상 입력하세요."); return; }
    dispatch({ type: "ADD_QUOTE", quote: q });
    onClose();
  }

  return (
    <Modal title="새 견적서" onClose={onClose}>
      <div className="space-y-4">
        <Field label="프로젝트(선번)">
          <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
            {state.projects.map((p) => <option key={p.id} value={p.id}>{p.code} · {p.name}</option>)}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3 text-[12px] text-[#6B7280]">
          <div>고객사 · <span className="font-medium text-[#121212]">{proj ? customerName(state, proj.customerId) : "—"}</span></div>
          <div>인코텀즈 · <span className="font-medium text-[#121212]">{proj?.incoterms} / {proj?.currency}</span></div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#121212]">품목</span>
            <Btn size="sm" variant="outline" onClick={() => setItems((a) => [...a, { name: "", hsCode: "", qty: 1, unit: "EA", unitPrice: 0 }])}><Plus className="h-3 w-3" /> 행 추가</Btn>
          </div>
          <div className="space-y-2">
            {items.map((it, i) => (
              <div key={i} className="grid grid-cols-[1fr_80px_56px_90px_28px] items-center gap-1.5">
                <input value={it.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="품목명" className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-[12px] outline-none focus:ring-2 focus:ring-[#326891]" />
                <input value={it.hsCode} onChange={(e) => update(i, { hsCode: e.target.value })} placeholder="HS Code" className="h-9 rounded-[2px] border border-[#E2E2E2] px-2 text-[12px] outline-none focus:ring-2 focus:ring-[#326891]" />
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
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Btn variant="outline" onClick={onClose}>취소</Btn>
        <Btn onClick={save}>저장</Btn>
      </div>
    </Modal>
  );
}

function QuoteDetail({ q, onClose, onAdvance }: { q: Quote; onClose: () => void; onAdvance: (s: QuoteStatus) => void }) {
  const { state } = useDemo();
  const next = NEXT_STATUS[q.status];
  return (
    <Modal title={`견적 ${q.no}`} onClose={onClose}>
      <div className="space-y-3 text-[13px]">
        <div className="flex items-center gap-2">
          <StatusPill tone={STATUS_TONE[q.status]}>{STATUS_LABEL[q.status]}</StatusPill>
          {q.source === "ai" && <AiBadge label="AI 자동생성" />}
        </div>
        <div className="grid grid-cols-2 gap-y-1.5 text-[12px] text-[#6B7280]">
          <div>고객사 · <span className="text-[#121212]">{customerName(state, q.customerId)}</span></div>
          <div>프로젝트 · <span className="text-[#121212]">{projectName(state, q.projectId)}</span></div>
          <div>작성일 · <span className="text-[#121212]">{q.date}</span></div>
          <div>유효기일 · <span className="text-[#121212]">{q.validUntil}</span></div>
        </div>
        {q.memo && <div className="rounded-[2px] bg-[#326891]/5 p-2.5 text-[11px] text-[#326891]"><Sparkles className="mr-1 inline h-3 w-3" />{q.memo}</div>}
        <table className="w-full text-[12px]">
          <thead><tr className="border-b border-[#E2E2E2] text-[#6B7280]"><th className="py-1.5 text-left font-semibold">품목</th><th className="text-right font-semibold">수량</th><th className="text-right font-semibold">단가</th><th className="text-right font-semibold">금액</th></tr></thead>
          <tbody>
            {q.items.map((it, i) => (
              <tr key={i} className="border-b border-[#E2E2E2]">
                <td className="py-1.5">{it.name} <span className="text-[10px] text-[#9CA3AF]">{it.hsCode}</span></td>
                <td className="text-right tabular-nums">{it.qty}{it.unit}</td>
                <td className="text-right tabular-nums">{fmtMoney(it.unitPrice, q.currency)}</td>
                <td className="text-right font-medium tabular-nums">{fmtMoney(it.qty * it.unitPrice, q.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between pt-1"><span className="font-semibold">합계</span><span className="text-base font-bold tabular-nums">{fmtMoney(quoteTotal(q), q.currency)}</span></div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          <Btn variant="outline" onClick={() => printQuote(q, customerName(state, q.customerId), projectName(state, q.projectId))}><FileText className="h-3.5 w-3.5" /> PDF</Btn>
          <Btn variant="outline" onClick={() => exportQuoteXlsx(q, customerName(state, q.customerId), projectName(state, q.projectId))}><Download className="h-3.5 w-3.5" /> 엑셀</Btn>
        </div>
        {next && <Btn onClick={() => onAdvance(next)}>{STATUS_LABEL[next]}(으)로 변경</Btn>}
      </div>
    </Modal>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[#E2E2E2] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
          <button onClick={onClose} className="rounded-[2px] p-1 text-[#6B7280] hover:bg-[#F7F7F5]"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[12px] font-semibold text-[#121212]">{label}</span>
      {children}
    </label>
  );
}
