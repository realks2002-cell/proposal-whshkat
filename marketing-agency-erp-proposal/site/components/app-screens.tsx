// 마케팅 대행사 통합 ERP 과업 맞춤 목업 — 관리자(백오피스) 화면 느낌.
// ① 손익 대시보드(KPI+차트) ② 전자결재 승인 ③ 주문·작업 칸반 ④ 지급명세서. (디자인 토큰만 사용)
import { TrendingUp, CheckCircle2, XCircle, FileText } from "lucide-react";

const KPIS = [
  { k: "이번 달 매출", v: "182,400,000" },
  { k: "외주비", v: "61,200,000" },
  { k: "영업이익", v: "121,200,000" },
  { k: "승인 대기", v: "7건" },
];

const PL_BARS = [
  { m: "3월", v: 62 },
  { m: "4월", v: 74 },
  { m: "5월", v: 58 },
  { m: "6월", v: 86 },
  { m: "7월", v: 100 },
];

const KANBAN = [
  { col: "접수", tint: "bg-soft text-muted", items: ["블로그 체험단 · A사", "SNS 콘텐츠 · B사"] },
  { col: "작업 중", tint: "bg-primary/12 text-primary", items: ["숏폼 편집 · C사", "키워드 광고 · D사"] },
  { col: "검수", tint: "bg-accent/15 text-accent", items: ["상세페이지 · E사"] },
];

const APPROVAL = [
  { name: "외주 지급 · 정산 요청", who: "정산팀 → 팀장 → 대표", state: "승인", ok: true },
  { name: "부분환불 · 매출 재계산", who: "담당 → 재무", state: "반려", ok: false },
];

export function AppScreens() {
  return (
    <div className="w-full overflow-hidden rounded-[8px] border border-line bg-surface">
      {/* 브라우저 바 */}
      <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">agency-erp.app · 대시보드</span>
      </div>

      <div className="grid lg:grid-cols-2">
        {/* 손익 대시보드 */}
        <div className="border-b lg:border-b-0 lg:border-r border-line p-4">
          <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
            <TrendingUp className="h-3.5 w-3.5" /> 손익 대시보드
          </p>
          <div className="grid grid-cols-2 gap-2">
            {KPIS.map((k) => (
              <div key={k.k} className="rounded-[5px] border border-line bg-bg px-3 py-2.5">
                <p className="text-[10px] text-muted">{k.k}</p>
                <p className="mt-0.5 text-[15px] font-bold tabular-nums text-ink">{k.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-[5px] border border-line bg-bg p-3">
            <p className="mb-2 text-[10px] text-muted">월별 영업이익 추이</p>
            <div className="flex h-[86px] items-end gap-2">
              {PL_BARS.map((b) => (
                <div key={b.m} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t-[3px] bg-primary/80" style={{ height: `${b.v}%` }} />
                  <span className="text-[9px] text-muted">{b.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 전자결재 + 칸반 + 지급명세서 */}
        <div className="p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-accent">전자결재 · 승인함</p>
          <div className="space-y-1.5">
            {APPROVAL.map((a) => (
              <div key={a.name} className="flex items-center gap-2.5 rounded-[5px] border border-line bg-bg px-2.5 py-2">
                {a.ok
                  ? <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  : <XCircle className="h-4 w-4 shrink-0 text-[#d43e76]" />}
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-ink">{a.name}</p>
                  <p className="truncate text-[10px] text-muted">{a.who}</p>
                </div>
                <span className={`ml-auto shrink-0 rounded-[4px] px-1.5 py-0.5 text-[10px] font-bold ${a.ok ? "bg-accent/15 text-accent" : "bg-[#d43e76]/12 text-[#d43e76]"}`}>{a.state}</span>
              </div>
            ))}
          </div>

          <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wider text-accent">주문·작업 칸반</p>
          <div className="grid grid-cols-3 gap-1.5">
            {KANBAN.map((c) => (
              <div key={c.col} className="rounded-[5px] border border-line bg-bg p-1.5">
                <p className={`mb-1.5 rounded-[4px] px-1.5 py-0.5 text-center text-[10px] font-bold ${c.tint}`}>{c.col}</p>
                <div className="space-y-1">
                  {c.items.map((it) => (
                    <p key={it} className="rounded-[4px] border border-line bg-surface px-1.5 py-1 text-[9.5px] leading-tight text-muted">{it}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-[5px] border border-line bg-soft px-2.5 py-2">
            <FileText className="h-4 w-4 shrink-0 text-primary" />
            <span className="text-[11px] text-muted">지급명세서 · 전자세금계산서 <b className="text-ink">자동 발행</b> (팝빌 · 바로빌)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
