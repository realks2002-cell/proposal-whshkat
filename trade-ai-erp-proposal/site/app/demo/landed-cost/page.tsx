"use client";

import { useState } from "react";
import { Gift, Calculator, AlertTriangle } from "lucide-react";
import { fmtMoney } from "@/lib/demo/data";
import { Card, PageHeader, SectionTitle, StatusPill } from "@/components/demo/ui";

function NumRow({ label, value, onChange, suffix }: { label: string; value: number; onChange: (n: number) => void; suffix?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <label className="text-[13px] text-[#4B5563]">{label}</label>
      <div className="flex items-center gap-1.5">
        <input
          type="number" value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="h-[34px] w-32 rounded-[2px] border border-[#E2E2E2] bg-white px-2.5 text-right text-[13px] tabular-nums text-[#121212] outline-none focus-visible:ring-2 focus-visible:ring-[#326891]"
        />
        <span className="w-10 text-[12px] text-[#9CA3AF]">{suffix}</span>
      </div>
    </div>
  );
}

function Metric({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="rounded-[2px] border border-[#E2E2E2] bg-white p-3">
      <p className="text-[11px] text-[#6B7280]">{label}</p>
      <p className={`mt-1 tabular-nums ${strong ? "text-[18px] font-bold text-[#121212]" : "text-[15px] font-semibold text-[#4B5563]"}`}>{value}</p>
    </div>
  );
}

export default function LandedCostPage() {
  const [fob, setFob] = useState(30000);
  const [freight, setFreight] = useState(2400);
  const [insurance, setInsurance] = useState(300);
  const [dutyRate, setDutyRate] = useState(5);
  const [selling, setSelling] = useState(42000);

  const cif = fob + freight + insurance;
  const duty = Math.round((cif * dutyRate) / 100);
  const landed = cif + duty;
  const margin = selling - landed;
  const marginRate = selling > 0 ? (margin / selling) * 100 : 0;

  const tone = marginRate < 8 ? "danger" : marginRate < 15 ? "warning" : "success";
  const toneMsg = marginRate < 8 ? "마진이 8% 미만 — 위험" : marginRate < 15 ? "마진이 낮음 — 검토 권장" : "마진 양호";

  return (
    <div className="space-y-5">
      <PageHeader
        title="도착원가(랜디드 코스트) 계산기"
        desc="제품가에 운임·보험·관세를 더해 실제 도착원가와 마진을 즉시 계산합니다. (무상 추천기능)"
        actions={<StatusPill tone="warning"><Gift className="h-3 w-3" /> 무상 추가</StatusPill>}
      />

      <Card>
        <div className="p-5">
          <SectionTitle right={<span className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF]"><Calculator className="h-3.5 w-3.5" /> 실시간 계산</span>}>
            도착원가 + 마진 경보
          </SectionTitle>
          <p className="mb-4 text-[13px] text-[#6B7280]">견적을 낼 때 <b className="text-[#121212]">“이 가격이면 얼마 남는지”</b>가 바로 보입니다.</p>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2px] border border-[#E2E2E2] bg-[#F7F7F5]/50 p-4">
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">입력 (USD)</p>
              <div className="divide-y divide-[#E2E2E2]">
                <NumRow label="제품가 (FOB)" value={fob} onChange={setFob} suffix="$" />
                <NumRow label="운임 (Freight)" value={freight} onChange={setFreight} suffix="$" />
                <NumRow label="보험 (Insurance)" value={insurance} onChange={setInsurance} suffix="$" />
                <NumRow label="관세율" value={dutyRate} onChange={setDutyRate} suffix="%" />
                <NumRow label="판매가 (Selling)" value={selling} onChange={setSelling} suffix="$" />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Metric label="CIF (제품+운임+보험)" value={fmtMoney(cif, "USD")} />
                <Metric label={`관세 (${dutyRate}%)`} value={fmtMoney(duty, "USD")} />
                <Metric label="도착원가 (Landed)" value={fmtMoney(landed, "USD")} strong />
                <Metric label="마진" value={fmtMoney(margin, "USD")} strong />
              </div>
              <div className={`flex items-center justify-between rounded-[2px] px-4 py-3 ${tone === "danger" ? "bg-red-50" : tone === "warning" ? "bg-amber-50" : "bg-emerald-50"}`}>
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[#121212]">
                  <AlertTriangle className={`h-4 w-4 ${tone === "danger" ? "text-red-600" : tone === "warning" ? "text-amber-600" : "text-emerald-600"}`} />
                  마진율
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-[22px] font-bold tabular-nums text-[#121212]">{marginRate.toFixed(1)}%</span>
                  <StatusPill tone={tone}>{toneMsg}</StatusPill>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
