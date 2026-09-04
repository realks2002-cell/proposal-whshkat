"use client";

import { useState } from "react";
import { Building2, Download, Lock, ShieldCheck, FileText } from "lucide-react";
import { Card, CardHead, PageTitle, Badge, Button, Th, Td } from "@/components/demo-sferp/ui";
import { useToast } from "@/components/demo-sferp/toast";
import { useDemo, site, SITES } from "@/components/demo-sferp/store";

const CLIENT = "대성기계";

export default function ClientView() {
  const { reports } = useDemo();
  const toast = useToast();
  const mine = SITES.filter((s) => s.client === CLIENT).map((s) => s.id);
  const [siteId, setSiteId] = useState("전체");

  const list = reports
    .filter((r) => mine.includes(r.siteId))
    .filter((r) => r.status === "승인완료")
    .filter((r) => siteId === "전체" || r.siteId === siteId);

  const hidden = reports.filter((r) => !mine.includes(r.siteId)).length;

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="우리 사업장 보고서" right={<Badge tone="primary"><Building2 className="h-2.5 w-2.5" /> {CLIENT} 계정</Badge>} />

      <Card className="flex items-start gap-3 border-[#1D4ED8]/30 bg-[#1D4ED8]/6 p-4">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
        <div>
          <p className="text-[12px] font-semibold text-[#0F172A]">고객사 계정은 자기 사업장의 승인 완료 보고서만 볼 수 있습니다.</p>
          <p className="mt-0.5 text-[11px] text-[#64748B]">
            다른 고객사 자료 <b className="text-[#334155]">{hidden}건</b>은 목록에 나타나지 않으며, 주소를 직접 입력해도 접근이 차단됩니다.
            작성 중·승인 대기 건도 노출되지 않습니다.
          </p>
        </div>
      </Card>

      <div className="flex flex-wrap gap-2">
        {["전체", ...mine].map((id) => (
          <button key={id} onClick={() => setSiteId(id)}
            className={`rounded-[5px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${
              siteId === id ? "border-[#1D4ED8] bg-[#1D4ED8] text-white" : "border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]"
            }`}>
            {id === "전체" ? "전체 사업장" : site(id).name}
          </button>
        ))}
      </div>

      <Card>
        <CardHead title={`승인 완료 보고서 ${list.length}건`} />
        <table className="w-full">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <tr><Th>문서번호</Th><Th>사업장</Th><Th>구분</Th><Th>점검일</Th><Th>판정</Th><Th className="text-right">PDF</Th></tr>
          </thead>
          <tbody>
            {list.map((r) => {
              const s = site(r.siteId);
              const bad = r.checks.filter((c) => c.v === "부적합").length;
              return (
                <tr key={r.id} className="border-b border-[#F1F5F9] last:border-0 hover:bg-[#FBFDFF]">
                  <Td className="tabular-nums">{r.id}</Td>
                  <Td className="font-medium">{s.name}</Td>
                  <Td>{r.type}</Td>
                  <Td className="tabular-nums">{r.date}</Td>
                  <Td>{bad > 0 ? <Badge tone="danger">부적합 {bad}</Badge> : <Badge tone="success">적합</Badge>}</Td>
                  <Td className="text-right">
                    <Button size="sm" variant="outline" onClick={() => toast(`${r.id}.pdf 다운로드를 시작합니다.`)}>
                      <Download className="h-3 w-3" /> 다운로드
                    </Button>
                  </Td>
                </tr>
              );
            })}
            {list.length === 0 && <tr><td colSpan={6} className="py-12 text-center text-[12px] text-[#94A3B8]">조회 가능한 보고서가 없습니다.</td></tr>}
          </tbody>
        </table>
      </Card>

      <Card className="flex items-center gap-2.5 p-4">
        <Lock className="h-4 w-4 text-[#94A3B8]" />
        <p className="text-[11px] text-[#64748B]">
          조회·다운로드 기록은 자동으로 남습니다. <FileText className="inline h-3 w-3" /> 누가 언제 어느 보고서를 열었는지 관리자 화면에서 확인할 수 있습니다.
        </p>
      </Card>
    </div>
  );
}
