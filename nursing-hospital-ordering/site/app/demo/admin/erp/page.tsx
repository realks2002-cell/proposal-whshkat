"use client";

import { useRef, useState } from "react";
import { Download, Upload, FileSpreadsheet, ArrowRight, Check, AlertTriangle, FileDown } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { formatKRW, OrderStatus } from "@/lib/demo/data";
import { exportOrdersToErp, exportErpResultSample, parseErpResult } from "@/lib/demo/excel";
import { Card, PageHeader, StatusPill, Eyebrow } from "@/components/demo/ui";

const PERIOD = "2026-06";

export default function ErpPage() {
  const { state, dispatch } = useDemo();
  const fileRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<{ matched: number; unmatched: string[]; changes: { id: string; from: OrderStatus; to: OrderStatus }[] } | null>(null);

  const hospitalName = (id: string) => state.hospitals.find((h) => h.id === id)?.name ?? id;

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const knownIds = new Set(state.orders.map((o) => o.id));
    const statusNow = new Map(state.orders.map((o) => [o.id, o.status]));
    const res = await parseErpResult(file, knownIds);
    const changes = res.updates
      .filter((u) => statusNow.get(u.orderId) !== u.status)
      .map((u) => ({ id: u.orderId, from: statusNow.get(u.orderId)!, to: u.status }));
    if (res.updates.length) dispatch({ type: "APPLY_ERP", updates: res.updates });
    setResult({ matched: res.matched, unmatched: res.unmatched, changes });
    if (fileRef.current) fileRef.current.value = "";
  };

  const changedIds = new Set(result?.changes.map((c) => c.id));

  return (
    <div>
      <PageHeader eyebrow="Admin · ERP Sync" title="ERP 엑셀 양방향 연동" desc="발주 데이터를 본사 ERP 양식으로 내보내고, 처리 결과 엑셀을 올리면 주문번호로 매칭해 출고·배송 상태를 일괄 업데이트합니다." />

      {/* 3-step */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-t-2 border-[#2563EB] p-5">
          <p className="text-[11px] font-bold text-[#AAB7C4]">STEP 01</p>
          <h3 className="mt-1 text-base font-bold text-[#0A2540]">발주 내보내기</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#697386]">선택 기간의 전체 발주 데이터를 본사 ERP 양식 엑셀로 다운로드합니다.</p>
          <button onClick={() => exportOrdersToErp(state.orders, state.hospitals, PERIOD)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#1D4ED8]">
            <Download className="h-4 w-4" /> ERP 양식 다운로드
          </button>
        </Card>

        <Card className="border-t-2 border-[#2563EB] p-5">
          <p className="text-[11px] font-bold text-[#AAB7C4]">STEP 02</p>
          <h3 className="mt-1 text-base font-bold text-[#0A2540]">본사 ERP 처리</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#697386]">본사가 출고·배송을 처리해 상태를 채웁니다. 데모에서는 아래 버튼으로 처리 결과 파일을 자동 생성합니다.</p>
          <button onClick={() => exportErpResultSample(state.orders, state.hospitals, PERIOD)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#E0E6ED] bg-white px-3.5 py-2 text-[13px] font-bold text-[#425466] transition-colors hover:border-[#2563EB]">
            <FileDown className="h-4 w-4" /> 처리 결과 파일 생성
          </button>
        </Card>

        <Card className="border-t-2 border-[#2563EB] p-5">
          <p className="text-[11px] font-bold text-[#AAB7C4]">STEP 03</p>
          <h3 className="mt-1 text-base font-bold text-[#0A2540]">결과 업로드</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#697386]">처리된 결과 엑셀을 올리면 주문번호를 식별해 상태를 일괄 자동 업데이트합니다.</p>
          <button onClick={() => fileRef.current?.click()}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#1D4ED8]">
            <Upload className="h-4 w-4" /> 결과 엑셀 업로드
          </button>
          <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={onUpload} className="hidden" />
        </Card>
      </div>

      {/* 결과 배너 */}
      {result && (
        <div className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 ${result.changes.length || result.matched ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
          {result.changes.length || result.matched ? <Check className="mt-0.5 h-5 w-5 text-emerald-600" /> : <AlertTriangle className="mt-0.5 h-5 w-5 text-amber-600" />}
          <div className="text-sm">
            <p className="font-bold text-[#0A2540]">{result.matched}건 매칭 · {result.changes.length}건 상태 변경 완료</p>
            {result.unmatched.length > 0 && (
              <p className="mt-0.5 text-amber-700">미매칭 주문번호 {result.unmatched.length}건(무시): <span className="font-mono">{result.unmatched.slice(0, 4).join(", ")}{result.unmatched.length > 4 ? " …" : ""}</span></p>
            )}
            {result.changes.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.changes.map((c) => (
                  <span key={c.id} className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] text-[#425466]">
                    <span className="font-mono font-bold text-[#0A2540]">{c.id}</span> {c.from} <ArrowRight className="h-3 w-3 text-[#2563EB]" /> <b className="text-[#0A2540]">{c.to}</b>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 발주 테이블 */}
      <Card className="mt-6 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#2563EB]" />
            <Eyebrow muted>발주 ↔ 출고 결과 동기화 ({PERIOD})</Eyebrow>
          </div>
          <span className="text-xs text-[#8792A2]">{state.orders.length}건</span>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[11px] uppercase tracking-wider text-[#8792A2]">
                <th className="py-2 text-left font-bold">주문번호</th>
                <th className="py-2 text-left font-bold">발주일</th>
                <th className="py-2 text-left font-bold">병원</th>
                <th className="py-2 text-right font-bold">금액</th>
                <th className="py-2 text-left font-bold pl-4">상태</th>
                <th className="py-2 text-left font-bold">정산</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1F6]">
              {state.orders.map((o) => (
                <tr key={o.id} className={changedIds.has(o.id) ? "bg-[#2563EB]/5" : ""}>
                  <td className="py-2.5 font-mono text-xs font-bold text-[#0A2540]">{o.id}</td>
                  <td className="py-2.5 text-[#697386]">{o.createdAt}</td>
                  <td className="py-2.5 text-[#425466]">{hospitalName(o.hospitalId)}</td>
                  <td className="py-2.5 text-right font-semibold tabular-nums text-[#0A2540]">{formatKRW(o.total)}</td>
                  <td className="py-2.5 pl-4"><StatusPill status={o.status} /></td>
                  <td className="py-2.5"><span className={`text-xs font-semibold ${o.settle === "정산완료" ? "text-emerald-600" : "text-[#8792A2]"}`}>{o.settle}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
