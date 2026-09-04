"use client";

import { useState } from "react";
import { Plus, ChevronRight, AlertOctagon, X } from "lucide-react";
import { useDemo, projectName } from "@/lib/demo/store";
import { type Claim, type ClaimStatus, CLAIM_FLOW, claimStatusLabel } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill, Btn, EmptyState } from "@/components/demo/ui";

const TONE: Record<ClaimStatus, "danger" | "warning" | "success"> = {
  open: "danger", reviewing: "warning", resolved: "success",
};

export default function ClaimsPage() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader
        title="클레임 관리"
        desc="클레임 접수·처리 이력·상태 관리. AI 메일함에서 선별된 클레임도 여기로 등록됩니다."
        actions={<Btn onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 클레임 접수</Btn>}
      />

      <div className="grid grid-cols-3 gap-3">
        {CLAIM_FLOW.map((s) => (
          <Card key={s}>
            <div className="p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">{claimStatusLabel[s]}</div>
              <div className="mt-1 text-xl font-bold tabular-nums">{state.claims.filter((c) => c.status === s).length}<span className="ml-0.5 text-[12px] font-normal text-[#9CA3AF]">건</span></div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead>
              <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>클레임번호</Th><Th>프로젝트</Th><Th>유형</Th><Th>내용</Th><Th>접수일</Th><Th>상태</Th><Th>처리</Th></tr>
            </thead>
            <tbody>
              {state.claims.map((c) => {
                const next = CLAIM_FLOW[CLAIM_FLOW.indexOf(c.status) + 1];
                return (
                  <tr key={c.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                    <Td className="font-mono font-medium">{c.no}</Td>
                    <Td>{projectName(state, c.projectId)}</Td>
                    <Td><StatusPill tone="neutral">{c.type}</StatusPill></Td>
                    <Td className="max-w-[280px] truncate text-[#4B5563]" >{c.description}</Td>
                    <Td className="tabular-nums">{c.date}</Td>
                    <Td><StatusPill tone={TONE[c.status]}>{claimStatusLabel[c.status]}</StatusPill></Td>
                    <Td>
                      {next ? (
                        <Btn size="sm" variant="outline" onClick={() => dispatch({ type: "ADVANCE_CLAIM", id: c.id })}>{claimStatusLabel[next]} <ChevronRight className="h-3 w-3" /></Btn>
                      ) : <span className="flex items-center gap-1 text-[11px] text-emerald-600"><AlertOctagon className="h-3 w-3" /> 종결</span>}
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {state.claims.length === 0 && <EmptyState title="접수된 클레임이 없습니다" desc="AI 메일함에서 클레임 메일을 등록하거나 직접 접수하세요." />}
      </Card>

      {open && <ClaimForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function Th({ children }: { children?: React.ReactNode }) {
  return <th className="px-4 py-2.5 text-left font-semibold">{children}</th>;
}
function Td({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}

function ClaimForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const [projectId, setProjectId] = useState(state.projects[0]?.id ?? "");
  const [type, setType] = useState("품질 불량");
  const [desc, setDesc] = useState("");

  function save() {
    if (!desc.trim()) { alert("클레임 내용을 입력하세요."); return; }
    const seq = String(state.claims.length + 10).padStart(3, "0");
    const c: Claim = { id: "cl" + Date.now(), no: `CL-2606-${seq}`, projectId, date: "2026-06-30", type, status: "open", description: desc };
    dispatch({ type: "ADD_CLAIM", claim: c });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-[2px] border border-[#E2E2E2] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h3 className="text-sm font-semibold tracking-tight">클레임 접수</h3>
          <button onClick={onClose} className="rounded-[2px] p-1 text-[#6B7280] hover:bg-[#F7F7F5]"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold">프로젝트</span>
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
                {state.projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold">유형</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
                {["품질 불량", "수량 부족", "납기 지연", "오선적", "기타"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold">내용</span>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} placeholder="클레임 상세 내용을 입력하세요." className="w-full rounded-[2px] border border-[#E2E2E2] bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]" />
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-[#E2E2E2] px-4 py-3">
          <Btn variant="outline" onClick={onClose}>취소</Btn>
          <Btn onClick={save}>접수</Btn>
        </div>
      </div>
    </div>
  );
}
