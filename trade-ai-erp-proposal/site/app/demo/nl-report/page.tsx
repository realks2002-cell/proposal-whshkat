"use client";

import { useMemo, useState } from "react";
import { Gift, FileBarChart } from "lucide-react";
import { useDemo, projectName } from "@/lib/demo/store";
import { fmtMoney, toKRW, quoteTotal, daysUntil } from "@/lib/demo/data";
import { Card, PageHeader, SectionTitle, StatusPill, AiBadge } from "@/components/demo/ui";

export default function NlReportPage() {
  const { state } = useDemo();
  const [qid, setQid] = useState<string | null>("sales");

  const report = useMemo(() => {
    if (!qid) return null;
    if (qid === "sales") {
      const rows = state.customers.map((c) => {
        const total = state.quotes
          .filter((q) => q.status === "accepted" && q.customerId === c.id)
          .reduce((s, q) => s + toKRW(quoteTotal(q), q.currency), 0);
        return { a: c.name, b: c.country, c: total };
      }).filter((r) => r.c > 0).sort((x, y) => y.c - x.c);
      const sum = rows.reduce((s, r) => s + r.c, 0);
      return {
        summary: `수주확정 기준 거래처 ${rows.length}곳, 매출 합계 ${fmtMoney(sum, "KRW")}. 최대 거래처는 ${rows[0]?.a ?? "—"}.`,
        cols: ["거래처", "국가", "매출(KRW 환산)"],
        rows: rows.map((r) => [r.a, r.b, fmtMoney(r.c, "KRW")]),
      };
    }
    if (qid === "unreplied") {
      const rows = state.mails.filter((m) => m.status === "pending");
      return {
        summary: `미회신 메일 ${rows.length}건. 가장 오래된 건은 ${Math.max(0, ...rows.map((m) => m.daysSinceReply ?? 0))}일째.`,
        cols: ["거래처", "제목", "경과"],
        rows: rows.map((m) => [m.fromName, m.subject, `${m.daysSinceReply ?? 0}일`]),
      };
    }
    if (qid === "due") {
      const rows = state.orders
        .filter((o) => o.status !== "done")
        .map((o) => ({ o, d: daysUntil(o.dueDate) }))
        .filter((x) => x.d <= 12)
        .sort((a, b) => a.d - b.d);
      return {
        summary: `12일 내 납기 발주 ${rows.length}건${rows.some((r) => r.d < 0) ? ` (지연 ${rows.filter((r) => r.d < 0).length}건 포함)` : ""}.`,
        cols: ["발주번호", "프로젝트", "납기"],
        rows: rows.map(({ o, d }) => [o.no, projectName(state, o.projectId), d < 0 ? `${-d}일 지연` : d === 0 ? "오늘" : `D-${d}`]),
      };
    }
    const rows = state.shipments.filter((s) => s.status !== "cleared");
    return {
      summary: `진행 중 선적 ${rows.length}건 (통관완료 제외).`,
      cols: ["선적번호", "구간", "ETA"],
      rows: rows.map((s) => [s.no, `${s.portLoad} → ${s.portDest}`, s.eta]),
    };
  }, [qid, state]);

  const QUESTIONS = [
    { id: "sales", q: "이번 분기 거래처별 매출 요약해줘" },
    { id: "unreplied", q: "미회신 메일 현황 알려줘" },
    { id: "due", q: "납기 임박·지연 발주 정리해줘" },
    { id: "shipping", q: "진행 중인 선적 요약해줘" },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="자연어 경영 요약 리포트"
        desc="질문을 고르면 실데이터로 표·요약을 자동 생성합니다. 자연어 검색을 경영 리포트까지 확장한 기능. (무상 추천기능)"
        actions={<StatusPill tone="warning"><Gift className="h-3 w-3" /> 무상 추가</StatusPill>}
      />

      <Card>
        <div className="p-5">
          <SectionTitle right={<AiBadge label="자연어" />}>질문 → 자동 리포트</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {QUESTIONS.map((x) => (
              <button
                key={x.id}
                onClick={() => setQid(x.id)}
                className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${qid === x.id ? "border-[#326891] bg-[#326891]/10 text-[#326891]" : "border-[#E2E2E2] bg-white text-[#4B5563] hover:bg-[#F7F7F5]"}`}
              >
                “{x.q}”
              </button>
            ))}
          </div>

          {report && (
            <div className="mt-4 rounded-[2px] border border-[#E2E2E2]">
              <div className="flex items-start gap-2 border-b border-[#E2E2E2] bg-[#F7F7F5]/60 px-4 py-2.5">
                <FileBarChart className="h-4 w-4 shrink-0 mt-0.5 text-[#326891]" />
                <p className="text-[13px] font-medium text-[#121212]">{report.summary}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[13px] whitespace-nowrap">
                  <thead>
                    <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]">
                      {report.cols.map((c, i) => <th key={c} className={`px-4 py-2.5 ${i === report.cols.length - 1 ? "text-right" : "text-left"}`}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {report.rows.map((r, i) => (
                      <tr key={i} className="border-t border-[#E2E2E2]">
                        {r.map((cell, j) => <td key={j} className={`px-4 py-2.5 ${j === r.length - 1 ? "text-right tabular-nums font-medium" : "text-[#4B5563]"}`}>{cell}</td>)}
                      </tr>
                    ))}
                    {report.rows.length === 0 && (
                      <tr><td colSpan={report.cols.length} className="px-4 py-6 text-center text-[12px] text-[#9CA3AF]">해당 데이터 없음</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
