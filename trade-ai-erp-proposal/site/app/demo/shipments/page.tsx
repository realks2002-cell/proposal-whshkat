"use client";

import { useState } from "react";
import { ChevronRight, FileSpreadsheet, CheckCircle2, Ship, Plus, X } from "lucide-react";
import { useDemo, projectName, customerName } from "@/lib/demo/store";
import { type ShipStatus, type Shipment } from "@/lib/demo/data";
import { exportCIPL } from "@/lib/demo/excel";
import { Card, PageHeader, StatusPill, Btn, EmptyState } from "@/components/demo/ui";

const FLOW: ShipStatus[] = ["booked", "loading", "onboard", "arrived", "cleared"];
const TONE: Record<ShipStatus, "neutral" | "warning" | "info" | "primary" | "success"> = {
  booked: "neutral", loading: "warning", onboard: "info", arrived: "primary", cleared: "success",
};
const LABEL: Record<ShipStatus, string> = {
  booked: "부킹", loading: "선적중", onboard: "운송중", arrived: "도착", cleared: "통관완료",
};

export default function ShipmentsPage() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader
        title="선적 스케줄"
        desc="선적 등록·상태 트래킹 + Commercial Invoice·Packing List 자동 생성(연결된 견적/발주 품목 연동)."
        actions={<Btn onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 선적 등록</Btn>}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {state.shipments.map((s) => {
          const proj = state.projects.find((p) => p.id === s.projectId);
          const next = FLOW[FLOW.indexOf(s.status) + 1];
          const stepIdx = FLOW.indexOf(s.status);
          return (
            <Card key={s.id}>
              <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#326891]/10 text-[#326891]"><Ship className="h-4 w-4" /></div>
                  <div className="leading-tight">
                    <div className="font-mono text-[13px] font-semibold">{s.no}</div>
                    <div className="text-[11px] text-[#6B7280]">{s.vessel} · B/L {s.blNo}</div>
                  </div>
                </div>
                <StatusPill tone={TONE[s.status]}>{LABEL[s.status]}</StatusPill>
              </div>

              <div className="space-y-3 p-4">
                <div className="grid grid-cols-2 gap-y-1 text-[12px]">
                  <div className="text-[#6B7280]">프로젝트</div><div className="text-right font-medium">{projectName(state, s.projectId)}</div>
                  <div className="text-[#6B7280]">고객사</div><div className="text-right">{proj ? customerName(state, proj.customerId) : "—"}</div>
                  <div className="text-[#6B7280]">구간</div><div className="text-right">{s.portLoad} → {s.portDest}</div>
                  <div className="text-[#6B7280]">ETD / ETA</div><div className="text-right tabular-nums">{s.etd} / {s.eta}</div>
                </div>

                {/* 단계 진행바 */}
                <div className="flex items-center gap-1">
                  {FLOW.map((f, i) => (
                    <div key={f} className="flex flex-1 flex-col items-center gap-1">
                      <div className={`h-1.5 w-full rounded-full ${i <= stepIdx ? "bg-[#326891]" : "bg-[#E2E2E2]"}`} />
                      <span className={`text-[9px] ${i <= stepIdx ? "font-semibold text-[#326891]" : "text-[#9CA3AF]"}`}>{LABEL[f]}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-[#E2E2E2] pt-3">
                  {s.ciplGenerated ? (
                    <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" /> CI/PL 생성됨</span>
                  ) : (
                    <span className="text-[11px] text-[#9CA3AF]">CI/PL 미생성</span>
                  )}
                  <div className="flex gap-2">
                    <Btn size="sm" variant="outline" onClick={() => { exportCIPL(state, s); if (!s.ciplGenerated) dispatch({ type: "GENERATE_CIPL", id: s.id }); }}>
                      <FileSpreadsheet className="h-3.5 w-3.5" /> CI/PL 생성
                    </Btn>
                    {next && (
                      <Btn size="sm" onClick={() => dispatch({ type: "ADVANCE_SHIPMENT", id: s.id })}>
                        {LABEL[next]} <ChevronRight className="h-3 w-3" />
                      </Btn>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      {state.shipments.length === 0 && <EmptyState title="선적 건이 없습니다" />}

      {open && <ShipmentForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function ShipmentForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const [f, setF] = useState({
    projectId: state.projects[0]?.id ?? "", vessel: "", blNo: "",
    portLoad: "Busan", portDest: "", etd: "2026-07-15", eta: "2026-07-25",
  });
  function save() {
    if (!f.vessel.trim() || !f.portDest.trim()) { alert("선명과 도착항을 입력하세요."); return; }
    const seq = String(state.shipments.length + 20).padStart(3, "0");
    const s: Shipment = {
      id: "s" + Date.now(), no: `SH-2606-${seq}`, projectId: f.projectId,
      vessel: f.vessel, blNo: f.blNo || `BL${Date.now().toString().slice(-8)}`,
      portLoad: f.portLoad, portDest: f.portDest, etd: f.etd, eta: f.eta,
      status: "booked", ciplGenerated: false,
    };
    dispatch({ type: "ADD_SHIPMENT", shipment: s });
    onClose();
  }
  const inp = "h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-[2px] border border-[#E2E2E2] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h3 className="text-sm font-semibold tracking-tight">선적 등록</h3>
          <button onClick={onClose} className="rounded-[2px] p-1 text-[#6B7280] hover:bg-[#F7F7F5]"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3 p-4">
          <label className="block"><span className="mb-1 block text-[12px] font-semibold">프로젝트(선번)</span>
            <select value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value })} className={inp}>
              {state.projects.map((p) => <option key={p.id} value={p.id}>{p.code} · {p.name}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">선명(Vessel)</span><input value={f.vessel} onChange={(e) => setF({ ...f, vessel: e.target.value })} placeholder="ONE COMMITMENT" className={inp} /></label>
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">B/L No</span><input value={f.blNo} onChange={(e) => setF({ ...f, blNo: e.target.value })} placeholder="자동생성" className={inp} /></label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">선적항</span><input value={f.portLoad} onChange={(e) => setF({ ...f, portLoad: e.target.value })} className={inp} /></label>
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">도착항</span><input value={f.portDest} onChange={(e) => setF({ ...f, portDest: e.target.value })} placeholder="Yokohama" className={inp} /></label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">ETD(출항)</span><input type="date" value={f.etd} onChange={(e) => setF({ ...f, etd: e.target.value })} className={inp} /></label>
            <label className="block"><span className="mb-1 block text-[12px] font-semibold">ETA(도착)</span><input type="date" value={f.eta} onChange={(e) => setF({ ...f, eta: e.target.value })} className={inp} /></label>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-[#E2E2E2] px-4 py-3">
          <Btn variant="outline" onClick={onClose}>취소</Btn>
          <Btn onClick={save}>등록</Btn>
        </div>
      </div>
    </div>
  );
}
