"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles, Languages, FileText, AlertOctagon, BellRing, Mail, CheckCheck, Clock,
  Gauge, UserCheck, TriangleAlert,
} from "lucide-react";
import { useDemo, customerName } from "@/lib/demo/store";
import {
  langLabel, langFlag, fmtMoney, type Mail as MailType, type MailCategory,
  type Quote, type Claim,
} from "@/lib/demo/data";
import { AI_QUOTE_MEMO } from "@/lib/demo/ai";
import { Card, PageHeader, StatusPill, Btn, AiBadge } from "@/components/demo/ui";

const CAT_LABEL: Record<MailCategory, string> = {
  quote_request: "견적 요청", claim: "클레임", shipping: "선적/납기", general: "일반",
};
const CAT_TONE: Record<MailCategory, "info" | "danger" | "primary" | "neutral"> = {
  quote_request: "info", claim: "danger", shipping: "primary", general: "neutral",
};
const URGENCY: Record<string, { tone: "danger" | "warning" | "neutral"; label: string }> = {
  high: { tone: "danger", label: "긴급" }, normal: { tone: "warning", label: "보통" }, low: { tone: "neutral", label: "낮음" },
};

export default function MailPage() {
  const { state, dispatch } = useDemo();
  const router = useRouter();
  const [selId, setSelId] = useState(state.mails[0]?.id ?? "");
  const sel = state.mails.find((m) => m.id === selId);
  const [toast, setToast] = useState<string | null>(null);

  function select(m: MailType) {
    setSelId(m.id);
    if (m.status === "unread") dispatch({ type: "SET_MAIL_STATUS", id: m.id, status: "read" });
  }

  function autoQuote(m: MailType) {
    if (!m.parsedItems || !m.customerId) return;
    const proj = state.projects.find((p) => p.customerId === m.customerId);
    const seq = String(state.quotes.length + 40).padStart(3, "0");
    const q: Quote = {
      id: "q" + Date.now(), no: `QT-2606-${seq}`, projectId: proj?.id ?? state.projects[0].id,
      customerId: m.customerId, date: "2026-06-30", validUntil: "2026-07-30",
      incoterms: proj?.incoterms ?? "FOB Busan", currency: proj?.currency ?? "USD",
      items: m.parsedItems, status: "draft", source: "ai", memo: AI_QUOTE_MEMO,
    };
    dispatch({ type: "ADD_QUOTE", quote: q });
    dispatch({ type: "SET_MAIL_STATUS", id: m.id, status: "replied" });
    setToast(`AI 견적 초안 ${q.no} 생성됨 → 견적서로 이동`);
    setTimeout(() => router.push("/demo/quotes"), 900);
  }

  function registerClaim(m: MailType) {
    if (!m.customerId) return;
    const proj = state.projects.find((p) => p.customerId === m.customerId);
    const seq = String(state.claims.length + 4).padStart(3, "0");
    const c: Claim = {
      id: "cl" + Date.now(), no: `CL-2606-${seq}`, projectId: proj?.id ?? state.projects[0].id,
      date: "2026-06-30", type: "품질/기타", status: "open", description: m.aiSummaryKo,
    };
    dispatch({ type: "ADD_CLAIM", claim: c });
    dispatch({ type: "SET_MAIL_STATUS", id: m.id, status: "replied" });
    setToast(`클레임 ${c.no} 등록됨`);
  }

  function remind(m: MailType) {
    dispatch({ type: "SET_MAIL_STATUS", id: m.id, status: "read" });
    setToast(`담당자에게 "${m.subject}" 리마인드 발송됨`);
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="AI 메일함"
        desc="사내 메일 동기화 → 다국어 분석·클레임 선별·자동 견적·미회신 탐지. (데모: 분석 결과는 목업, 실제는 OpenAI 연동)"
        actions={<StatusPill tone="info"><Mail className="h-3 w-3" /> {state.mails.filter((m) => m.status === "unread").length} 미열람</StatusPill>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[340px_1fr]">
        {/* 메일 리스트 */}
        <Card className="overflow-hidden">
          <div className="divide-y divide-[#E2E2E2]">
            {state.mails.map((m) => {
              const active = m.id === selId;
              return (
                <button
                  key={m.id} onClick={() => select(m)}
                  className={`flex w-full flex-col gap-1 px-3.5 py-3 text-left transition-colors ${active ? "bg-[#326891]/5" : "hover:bg-[#F7F7F5]"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#121212]">
                      {m.status === "unread" && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#326891]" />}
                      <span className="truncate">{m.fromName}</span>
                    </span>
                    <span className="shrink-0 text-[10px] text-[#9CA3AF]">{langFlag[m.lang]}</span>
                  </div>
                  <div className={`truncate text-[12px] ${active ? "text-[#121212]" : "text-[#4B5563]"}`}>{m.subject}</div>
                  <div className="flex items-center gap-1.5">
                    <StatusPill tone={CAT_TONE[m.aiCategory]}>{CAT_LABEL[m.aiCategory]}</StatusPill>
                    {m.status === "pending" && m.daysSinceReply != null && <StatusPill tone="danger"><Clock className="h-2.5 w-2.5" /> {m.daysSinceReply}일 미회신</StatusPill>}
                    {m.status === "replied" && <StatusPill tone="success"><CheckCheck className="h-2.5 w-2.5" /> 처리</StatusPill>}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* 상세 + AI 분석 */}
        {sel && (
          <div className="space-y-4">
            <Card>
              <div className="border-b border-[#E2E2E2] px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[15px] font-semibold tracking-tight">{sel.subject}</h2>
                  <span className="shrink-0 text-[11px] text-[#9CA3AF]">{sel.receivedAt}</span>
                </div>
                <div className="mt-1 text-[12px] text-[#6B7280]">{sel.fromName} · {sel.from} · {langLabel[sel.lang]} {langFlag[sel.lang]}</div>
              </div>
              <div className="whitespace-pre-line px-4 py-3 text-[13px] leading-relaxed text-[#4B5563]">{sel.body}</div>
            </Card>

            {/* AI 분석 패널 */}
            <Card className="border-[#326891]/30">
              <div className="flex items-center justify-between border-b border-[#326891]/20 bg-[#326891]/5 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[#326891]"><Sparkles className="h-4 w-4" /> AI 분석</span>
                <div className="flex items-center gap-1.5">
                  <ConfBadge c={mailConf(sel)} />
                  <StatusPill tone={CAT_TONE[sel.aiCategory]}>{CAT_LABEL[sel.aiCategory]}</StatusPill>
                  <StatusPill tone={URGENCY[sel.aiUrgency].tone}>{URGENCY[sel.aiUrgency].label}</StatusPill>
                </div>
              </div>
              <div className="space-y-3 p-4">
                <Block icon={<FileText className="h-3.5 w-3.5" />} title="요약">{sel.aiSummaryKo}</Block>
                <Block icon={<Languages className="h-3.5 w-3.5" />} title="한국어 번역">{sel.aiTranslationKo}</Block>

                {sel.parsedItems && (() => {
                  const rows = sel.parsedItems.map((it) => ({ it, c: confOf(it.name) }));
                  const hasLow = rows.some((r) => r.c < 80);
                  return (
                  <div className="rounded-[2px] border border-[#E2E2E2] bg-[#F7F7F5]/50 p-3">
                    <div className="mb-1.5 flex items-center justify-between gap-1.5">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#121212]"><Sparkles className="h-3 w-3 text-[#326891]" /> 추출된 견적 품목</span>
                      <span className="text-[10px] text-[#9CA3AF]">항목별 확신도 표시 · 원본 대조용</span>
                    </div>
                    <table className="w-full text-[12px]">
                      <tbody>
                        {rows.map(({ it, c }, i) => (
                          <tr key={i} className={`border-b border-[#E2E2E2]/50 last:border-0 ${c < 80 ? "bg-red-50/70" : ""}`}>
                            <td className="py-1">{it.name}</td>
                            <td className="py-1 text-right tabular-nums text-[#6B7280]">{it.qty}{it.unit}</td>
                            <td className="py-1 text-right tabular-nums">{fmtMoney(it.unitPrice, "JPY")}</td>
                            <td className="py-1 pl-2 text-right"><ConfBadge c={c} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {hasLow && (
                      <p className="mt-2 flex items-start gap-1.5 rounded-[2px] bg-red-50 px-2 py-1.5 text-[11px] leading-snug text-red-700">
                        <TriangleAlert className="h-3 w-3 shrink-0 mt-0.5" /> 확신도 80% 미만 항목(빨간 행)은 원본과 대조 후 확정하세요. 저확신 건은 자동 확정되지 않습니다.
                      </p>
                    )}
                  </div>
                  );
                })()}

                {/* Human-in-the-loop 안내 */}
                <div className="flex items-start gap-2 rounded-[2px] border border-[#326891]/25 bg-[#326891]/5 px-3 py-2 text-[11px] leading-snug text-[#326891]">
                  <UserCheck className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>AI가 만든 <b>초안</b>입니다. 금액·수량 등 핵심 값은 담당자가 확인·승인해야 확정됩니다 — AI가 틀려도 사람이 잡는 구조입니다.</span>
                </div>

                {/* 액션 */}
                <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E2E2] pt-3">
                  {sel.aiCategory === "quote_request" && sel.parsedItems && (
                    <Btn onClick={() => autoQuote(sel)}><Sparkles className="h-3.5 w-3.5" /> 견적 초안 AI 자동생성</Btn>
                  )}
                  {sel.aiCategory === "claim" && (
                    <Btn variant="destructive" onClick={() => registerClaim(sel)}><AlertOctagon className="h-3.5 w-3.5" /> 클레임 등록</Btn>
                  )}
                  {sel.status === "pending" && (
                    <Btn variant="outline" onClick={() => remind(sel)}><BellRing className="h-3.5 w-3.5" /> 담당자 리마인드</Btn>
                  )}
                  {sel.customerId && <span className="text-[11px] text-[#9CA3AF]">거래처 · {customerName(state, sel.customerId)}</span>}
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-[2px] bg-[#121212] px-4 py-2.5 text-[13px] font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

// 데모용 확신도 — 문자열에서 안정적으로 유도(랜덤 아님). 실제는 모델의 로짓/스코어를 사용.
function confOf(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return 72 + (h % 26); // 72~97
}
function confStyle(c: number) {
  if (c >= 90) return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (c >= 80) return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-red-200 bg-red-50 text-red-700";
}
function mailConf(m: MailType) {
  if (m.parsedItems?.length) return Math.round(m.parsedItems.reduce((s, it) => s + confOf(it.name), 0) / m.parsedItems.length);
  return confOf(m.subject + m.aiSummaryKo);
}

function ConfBadge({ c }: { c: number }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${confStyle(c)}`}>
      <Gauge className="h-2.5 w-2.5" /> {c}%
    </span>
  );
}

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">{icon} {title}</div>
      <p className="text-[13px] leading-relaxed text-[#121212]">{children}</p>
    </div>
  );
}
