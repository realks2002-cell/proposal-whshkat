"use client";

import { useState } from "react";
import { FileText, Download, X, Search, Camera } from "lucide-react";
import { Card, PageTitle, Badge, Button, Th, Td, Select } from "@/components/demo-sferp/ui";
import { useToast } from "@/components/demo-sferp/toast";
import { useDemo, site, SITES, type Report } from "@/components/demo-sferp/store";

function Pdf({ r, onClose }: { r: Report; onClose: () => void }) {
  const s = site(r.siteId);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4" onClick={onClose}>
      <div className="fade-up max-h-[90svh] w-full max-w-[600px] overflow-y-auto rounded-[5px] bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E2E8F0] bg-white px-4 py-2.5">
          <p className="text-[13px] font-bold text-[#0F172A]">{r.id}.pdf · 미리보기</p>
          <div className="flex gap-2">
            <Button size="sm"><Download className="h-3 w-3" /> 다운로드</Button>
            <button onClick={onClose} className="rounded-[5px] p-1 text-[#94A3B8] hover:bg-[#F8FAFC]"><X className="h-4 w-4" /></button>
          </div>
        </div>

        {/* A4 서식 재현 */}
        <div className="p-6">
          <div className="border-[1.5px] border-[#0F172A] p-5" style={{ fontFamily: "'Pretendard', sans-serif" }}>
            <h2 className="text-center text-[17px] font-bold tracking-[0.3em] text-[#0F172A]">{r.type === "정기진단" ? "정 기 진 단 결 과 보 고 서" : "위 험 성 평 가 결 과 보 고 서"}</h2>
            <table className="mt-4 w-full border-collapse text-[11px]">
              <tbody>
                {[
                  ["사업장명", s.name, "점검일자", r.date],
                  ["소재지", s.address, "문서번호", r.id],
                  ["안전관리자", s.manager, "점검자", r.worker],
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="w-[86px] border border-[#0F172A] bg-[#F8FAFC] px-2 py-1.5 text-center font-semibold">{row[0]}</td>
                    <td className="border border-[#0F172A] px-2 py-1.5">{row[1]}</td>
                    <td className="w-[76px] border border-[#0F172A] bg-[#F8FAFC] px-2 py-1.5 text-center font-semibold">{row[2]}</td>
                    <td className="w-[110px] border border-[#0F172A] px-2 py-1.5">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 text-[11px] font-bold text-[#0F172A]">1. 점검 결과</p>
            <table className="mt-1.5 w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#F8FAFC]">
                  <th className="w-[34px] border border-[#0F172A] px-1 py-1 font-semibold">No</th>
                  <th className="border border-[#0F172A] px-2 py-1 text-left font-semibold">점검 항목</th>
                  <th className="w-[64px] border border-[#0F172A] px-1 py-1 font-semibold">판정</th>
                </tr>
              </thead>
              <tbody>
                {r.checks.map((c, i) => (
                  <tr key={c.k}>
                    <td className="border border-[#0F172A] px-1 py-1 text-center tabular-nums">{i + 1}</td>
                    <td className="border border-[#0F172A] px-2 py-1">{c.k}</td>
                    <td className={`border border-[#0F172A] px-1 py-1 text-center font-semibold ${c.v === "부적합" ? "text-red-700" : ""}`}>{c.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 text-[11px] font-bold text-[#0F172A]">2. 종합 의견</p>
            <div className="mt-1.5 min-h-[52px] border border-[#0F172A] p-2 text-[11px] leading-relaxed">{r.opinion || "특이사항 없음."}</div>

            <p className="mt-4 text-[11px] font-bold text-[#0F172A]">3. 현장 사진 ({r.photos.length}매)</p>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              {r.photos.map((p) => (
                <div key={p} className="grid aspect-[4/3] place-items-center border border-[#0F172A] bg-gradient-to-br from-[#E2E8F0] to-[#CBD5E1]">
                  <Camera className="h-4 w-4 text-white/80" />
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {[{ l: "점검자", n: r.worker, v: r.signWorker }, { l: "사업장 담당자", n: s.manager.split(" ")[0], v: r.signClient }].map((sg) => (
                <div key={sg.l} className="border border-[#0F172A] p-2">
                  <p className="text-[10px] text-[#334155]">{sg.l}</p>
                  <div className="flex items-end justify-between">
                    <p className="text-[11px] font-semibold text-[#0F172A]">{sg.n}</p>
                    {sg.v && <svg viewBox="0 0 200 44" className="h-8 w-[110px]"><path d={sg.v} fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" /></svg>}
                    <span className="text-[10px] text-[#94A3B8]">(서명)</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-[10px] text-[#64748B]">본 보고서는 SafeCheck 시스템에서 자동 생성되었습니다. · 승인 {r.approvedAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Documents() {
  const { reports } = useDemo();
  const toast = useToast();
  const [q, setQ] = useState("");
  const [client, setClient] = useState("전체");
  const [open, setOpen] = useState<Report | null>(null);

  const clients = ["전체", ...Array.from(new Set(SITES.map((s) => s.client)))];
  const list = reports
    .filter((r) => r.status === "승인완료")
    .filter((r) => client === "전체" || site(r.siteId).client === client)
    .filter((r) => !q || site(r.siteId).name.includes(q) || r.id.includes(q));

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="보고서 보관함" right={<span className="text-[11px] text-[#94A3B8]">승인 완료 {list.length}건</span>} />

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] p-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="사업장명 · 문서번호 검색"
              className="h-[30px] w-full rounded-[5px] border border-[#E2E8F0] bg-[#F8FAFC] pr-3 pl-8 text-[12px] outline-none placeholder:text-[#94A3B8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]" />
          </div>
          <Select value={client} onChange={(e) => setClient(e.target.value)}>
            {clients.map((c) => <option key={c}>{c}</option>)}
          </Select>
        </div>

        <table className="w-full">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <tr><Th>문서번호</Th><Th>사업장</Th><Th>구분</Th><Th>점검일</Th><Th>점검자</Th><Th>판정</Th><Th className="text-right">PDF</Th></tr>
          </thead>
          <tbody>
            {list.map((r) => {
              const s = site(r.siteId);
              const bad = r.checks.filter((c) => c.v === "부적합").length;
              return (
                <tr key={r.id} className="border-b border-[#F1F5F9] last:border-0 hover:bg-[#FBFDFF]">
                  <Td className="tabular-nums">{r.id}</Td>
                  <Td><p className="font-medium">{s.name}</p><p className="text-[10px] text-[#94A3B8]">{s.client}</p></Td>
                  <Td>{r.type}</Td>
                  <Td className="tabular-nums">{r.date}</Td>
                  <Td>{r.worker}</Td>
                  <Td>{bad > 0 ? <Badge tone="danger">부적합 {bad}</Badge> : <Badge tone="success">적합</Badge>}</Td>
                  <Td className="text-right">
                    <div className="flex justify-end gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => setOpen(r)}><FileText className="h-3 w-3" /> 보기</Button>
                      <Button size="sm" variant="outline" onClick={() => toast(`${r.id}.pdf 다운로드를 시작합니다.`)}><Download className="h-3 w-3" /></Button>
                    </div>
                  </Td>
                </tr>
              );
            })}
            {list.length === 0 && <tr><td colSpan={7} className="py-12 text-center text-[12px] text-[#94A3B8]">조건에 맞는 보고서가 없습니다.</td></tr>}
          </tbody>
        </table>
      </Card>

      {open && <Pdf r={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
