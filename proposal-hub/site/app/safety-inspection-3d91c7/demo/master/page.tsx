"use client";

import { Building2, MapPin, Phone, User, Layers, Info } from "lucide-react";
import { Card, CardHead, PageTitle, Badge, Th, Td } from "@/components/demo-sferp/ui";
import { SITES, CHECK_ITEMS, WORKERS } from "@/components/demo-sferp/store";

export default function Master() {
  const clients = Array.from(new Set(SITES.map((s) => s.client)));

  return (
    <div className="space-y-4 p-5">
      <PageTitle title="기준정보" right={<span className="text-[11px] text-[#94A3B8]">고객사 {clients.length} · 사업장 {SITES.length} · 직원 {WORKERS.length}</span>} />

      <Card className="flex items-start gap-3 bg-[#F8FAFC] p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
        <p className="text-[11px] leading-relaxed text-[#334155]">
          여기에 한 번 등록해 두면 현장에서 보고서를 쓸 때 <b className="text-[#0F172A]">사업장을 고르는 순간 주소·담당자·연락처가 자동으로 채워집니다.</b>
          지금처럼 보고서마다 같은 정보를 다시 입력하는 일이 사라집니다.
        </p>
      </Card>

      <Card>
        <CardHead title="고객사 · 사업장" />
        <table className="w-full">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <tr><Th>고객사</Th><Th>사업장</Th><Th>소재지</Th><Th>담당자</Th><Th>연락처</Th></tr>
          </thead>
          <tbody>
            {SITES.map((s) => (
              <tr key={s.id} className="border-b border-[#F1F5F9] last:border-0 hover:bg-[#FBFDFF]">
                <Td><Badge tone="primary"><Building2 className="h-2.5 w-2.5" /> {s.client}</Badge></Td>
                <Td className="font-medium">{s.name}</Td>
                <Td className="text-[#64748B]"><MapPin className="mr-1 inline h-3 w-3 text-[#94A3B8]" />{s.address}</Td>
                <Td><User className="mr-1 inline h-3 w-3 text-[#94A3B8]" />{s.manager}</Td>
                <Td className="tabular-nums text-[#64748B]"><Phone className="mr-1 inline h-3 w-3 text-[#94A3B8]" />{s.tel}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {(["정기진단", "위험성평가"] as const).map((t) => (
          <Card key={t}>
            <CardHead title={`${t} 점검 항목`} right={<Badge tone="muted">{CHECK_ITEMS[t].length}개</Badge>} />
            <ol className="divide-y divide-[#F1F5F9]">
              {CHECK_ITEMS[t].map((k, i) => (
                <li key={k} className="flex items-center gap-2.5 px-4 py-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[5px] bg-[#F8FAFC] text-[10px] font-semibold text-[#64748B] tabular-nums">{i + 1}</span>
                  <span className="text-[12px] text-[#0F172A]">{k}</span>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>

      <Card className="flex items-start gap-3 border-[#B45309]/30 bg-[#B45309]/6 p-4">
        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
        <div>
          <p className="text-[12px] font-semibold text-[#0F172A]">점검 항목은 코드가 아니라 데이터로 저장됩니다.</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
            이번 범위에서는 화면을 두 서식으로 고정하지만, DB는 <b className="text-[#334155]">서식 → 섹션 → 항목</b>이 행으로 저장되는 구조로 설계합니다.
            나중에 서식이 늘어날 때 항목을 추가하면 새 서식이 생기고, 관리자 편집 화면이 필요해지면 그 화면만 얹으면 됩니다.
          </p>
        </div>
      </Card>
    </div>
  );
}
