"use client";

import { useState } from "react";
import { Check, X, MapPin, AlertTriangle, Camera, FileText, Clock } from "lucide-react";
import { Card, PageTitle, Badge, Button } from "@/components/demo-sferp/ui";
import { useToast } from "@/components/demo-sferp/toast";
import { useDemo, site, update } from "@/components/demo-sferp/store";

export default function Approval() {
  const { reports } = useDemo();
  const toast = useToast();
  const list = reports.filter((r) => r.status === "승인대기");
  const [openId, setOpenId] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const approve = (id: string) => {
    update((s) => ({ ...s, reports: s.reports.map((r) => r.id === id ? { ...r, status: "승인완료", approvedAt: "2026-08-27 17:20" } : r) }));
    toast("승인 완료 — 서식 PDF가 자동 생성되어 보관함에 저장되었습니다.");
  };
  const reject = (id: string) => {
    if (!reason.trim()) { toast("반려 사유를 입력해 주세요."); return; }
    update((s) => ({ ...s, reports: s.reports.map((r) => r.id === id ? { ...r, status: "반려", rejectReason: reason } : r) }));
    toast("반려 처리했습니다. 작성자에게 알림이 발송됩니다.");
    setOpenId(null); setReason("");
  };

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="승인함" right={<span className="text-[11px] text-[#94A3B8]">승인 대기 {list.length}건</span>} />

      {list.length === 0 && (
        <Card className="grid place-items-center py-16">
          <FileText className="h-8 w-8 text-[#E2E8F0]" />
          <p className="mt-2 text-[13px] text-[#94A3B8]">승인 대기 중인 보고서가 없습니다.</p>
          <p className="text-[11px] text-[#94A3B8]">현장 보고서 작성 화면에서 새로 제출해 보세요.</p>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((r) => {
          const s = site(r.siteId);
          const bad = r.checks.filter((c) => c.v === "부적합");
          return (
            <Card key={r.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#0F172A]">{s.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#94A3B8]">{r.id} · {r.type} · {r.worker} · {r.submittedAt}</p>
                </div>
                {r.gps && (r.gps.ok
                  ? <Badge tone="success"><MapPin className="h-2.5 w-2.5" /> 현장 {r.gps.dist}m</Badge>
                  : <Badge tone="danger"><MapPin className="h-2.5 w-2.5" /> 현장 밖 {r.gps.dist.toLocaleString()}m</Badge>)}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { k: "점검 항목", v: `${r.checks.length} / ${r.checks.length}` },
                  { k: "부적합", v: `${bad.length}건` },
                  { k: "첨부 사진", v: `${r.photos.length}장` },
                ].map((x) => (
                  <div key={x.k} className="rounded-[5px] bg-[#F8FAFC] px-2.5 py-2">
                    <p className="text-[10px] text-[#94A3B8]">{x.k}</p>
                    <p className="mt-0.5 text-[14px] font-bold text-[#0F172A] tabular-nums">{x.v}</p>
                  </div>
                ))}
              </div>

              {bad.length > 0 && (
                <div className="mt-3 rounded-[5px] border border-red-200 bg-red-50 p-2.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-red-700"><AlertTriangle className="h-3 w-3" /> 부적합 항목</p>
                  <ul className="mt-1 space-y-0.5">
                    {bad.map((c) => <li key={c.k} className="text-[11px] text-red-800">· {c.k}</li>)}
                  </ul>
                </div>
              )}

              {r.opinion && <p className="mt-3 rounded-[5px] bg-[#F8FAFC] p-2.5 text-[11px] leading-relaxed text-[#334155]">{r.opinion}</p>}

              <div className="mt-3 flex items-center gap-3 border-t border-[#F1F5F9] pt-3">
                {[{ l: "직원", v: r.signWorker }, { l: "고객사", v: r.signClient }].map((sg) => (
                  <div key={sg.l} className="flex-1">
                    <p className="text-[9px] text-[#94A3B8]">{sg.l} 서명</p>
                    {sg.v
                      ? <svg viewBox="0 0 200 44" className="h-7 w-full"><path d={sg.v} fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" /></svg>
                      : <p className="py-2 text-[10px] text-red-600">미입력</p>}
                  </div>
                ))}
                <span className="flex items-center gap-1 rounded-[5px] bg-[#F8FAFC] px-2 py-1 text-[10px] text-[#64748B]"><Camera className="h-3 w-3" /> {r.photos.length}</span>
              </div>

              {openId === r.id ? (
                <div className="mt-3 rounded-[5px] border border-[#E2E8F0] p-2.5">
                  <p className="text-[11px] font-semibold text-[#0F172A]">반려 사유</p>
                  <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={2}
                    placeholder="작성자에게 전달할 사유를 적어 주세요."
                    className="mt-1.5 w-full resize-none rounded-[5px] border border-[#E2E8F0] p-2 text-[12px] outline-none placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#1D4ED8]" />
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="dark" onClick={() => reject(r.id)}>반려 확정</Button>
                    <Button size="sm" variant="outline" onClick={() => { setOpenId(null); setReason(""); }}>취소</Button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex gap-2">
                  <Button className="flex-1" onClick={() => approve(r.id)}><Check className="h-3.5 w-3.5" /> 승인 · PDF 생성</Button>
                  <Button className="flex-1" variant="outline" onClick={() => setOpenId(r.id)}><X className="h-3.5 w-3.5" /> 반려</Button>
                </div>
              )}

              <div className="mt-3 space-y-1 border-t border-[#F1F5F9] pt-2.5">
                {[
                  { t: "작성 시작", d: r.submittedAt?.slice(0, 16) ?? "-", on: true },
                  { t: "현장 서명 완료", d: r.submittedAt ?? "-", on: !!(r.signWorker && r.signClient) },
                  { t: "관리자 승인", d: "대기 중", on: false },
                  { t: "서식 PDF 자동 생성", d: "승인 시 실행", on: false },
                ].map((x) => (
                  <div key={x.t} className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${x.on ? "bg-[#1D4ED8]" : "bg-[#E2E8F0]"}`} />
                    <span className={`flex-1 text-[10px] ${x.on ? "font-semibold text-[#0F172A]" : "text-[#94A3B8]"}`}>{x.t}</span>
                    <span className="flex items-center gap-1 text-[10px] text-[#94A3B8] tabular-nums"><Clock className="h-2.5 w-2.5" />{x.d}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
