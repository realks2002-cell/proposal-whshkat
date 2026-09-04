"use client";

import { useState } from "react";
import { Gift, Languages, Copy, Check, Sparkles } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { langFlag, langLabel, type Mail as MailType } from "@/lib/demo/data";
import { Card, PageHeader, SectionTitle, StatusPill, Btn, AiBadge } from "@/components/demo/ui";

const REPLY: Record<string, { body: string; ko: string }> = {
  "ja:quote_request": {
    body: "田中様\n\nいつもお世話になっております。\nこの度はお見積のご依頼をいただき、誠にありがとうございます。\nご要望の精密シャフトA-200(800個)およびベアリングハウジングBH-12(400個)につきまして、FOB Busan条件にてお見積書を作成し、本日中にお送りいたします。納期は8月上旬にて調整可能でございます。\n\n引き続きよろしくお願い申し上げます。",
    ko: "다나카 님\n\n늘 신세 지고 있습니다. 이번 견적 요청 주셔서 감사합니다.\n요청하신 정밀 샤프트 A-200(800개)·베어링 하우징 BH-12(400개)에 대해 FOB Busan 조건으로 견적서를 작성해 금일 중 보내드리겠습니다. 납기는 8월 초로 조정 가능합니다.\n\n계속 잘 부탁드립니다.",
  },
  "zh:claim": {
    body: "李伟先生：\n\n您好，非常抱歉给贵司带来不便。\n关于本次SCM440圆钢表面划痕(共12处)的质量问题，我司已正式受理索赔，目前正在核实具体情况，将于3个工作日内向您提供检验结果及补偿方案。\n\n感谢您的理解与配合，顺颂商祺。",
    ko: "리웨이 님\n\n안녕하세요, 불편을 드려 대단히 죄송합니다.\nSCM440 환봉 표면 스크래치(총 12건) 품질 문제에 대해 당사는 클레임을 정식 접수했으며, 현재 확인 중입니다. 3영업일 내 검사 결과와 보상안을 제공해 드리겠습니다.\n\n이해와 협조에 감사드립니다.",
  },
  "en:shipping": {
    body: "Dear Michael,\n\nThank you for your email. The ETD for PO-2606-025 is scheduled for July 4th on the MAERSK SELETAR (Busan → Long Beach). We will forward the B/L number and full vessel details as soon as booking is finalized. Delivery before the end of July is on track.\n\nBest regards,",
    ko: "마이클 님\n\n메일 감사합니다. PO-2606-025의 ETD는 MAERSK SELETAR 편으로 7월 4일 예정입니다(부산 → 롱비치). 부킹 확정 즉시 B/L 번호와 선박 상세를 전달드리겠습니다. 7월 말 이전 납품은 예정대로 진행 중입니다.\n\n감사합니다.",
  },
  "en:quote_request": {
    body: "Dear Sarah,\n\nThank you for reviewing the connector samples — we're glad they met your expectations. We are preparing the formal quotation for the CN-44 connectors (5,000 EA) and will send it to you today. Please let us know if you need any adjustment to terms or lead time.\n\nBest regards,",
    ko: "사라 님\n\n커넥터 샘플을 검토해 주셔서 감사합니다 — 기대에 부합했다니 기쁩니다. CN-44 커넥터(5,000EA) 정식 견적서를 준비 중이며 오늘 중 보내드리겠습니다. 거래 조건·납기 조정이 필요하시면 알려주세요.\n\n감사합니다.",
  },
  "ja:shipping": {
    body: "山本様\n\nお問い合わせありがとうございます。\nGlobe Valve 3inchの納期につきまして、現在生産は最終工程に入っており、当初予定通り6月末の完了を見込んでおります。出荷でき次第、ETDおよびB/L情報をご連絡いたします。\n\n何卒よろしくお願いいたします。",
    ko: "야마모토 님\n\n문의 감사합니다.\nGlobe Valve 3inch 납기 관련, 현재 생산은 최종 공정에 들어가 있으며 당초 예정대로 6월 말 완료를 예상합니다. 출하되는 대로 ETD·B/L 정보를 연락드리겠습니다.\n\n잘 부탁드립니다.",
  },
};

function draftFor(m: MailType) {
  return REPLY[`${m.lang}:${m.aiCategory}`] ?? {
    body: "Dear Partner,\n\nThank you for your message. We have received your inquiry and will get back to you shortly with the details.\n\nBest regards,",
    ko: "안녕하세요,\n\n메일 감사합니다. 문의를 접수했으며 곧 상세 내용과 함께 회신드리겠습니다.\n\n감사합니다.",
  };
}

export default function ReplyDraftPage() {
  const { state } = useDemo();
  const mails = state.mails;
  const [selId, setSelId] = useState(mails[0]?.id ?? "");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const sel = mails.find((m) => m.id === selId);
  const draft = sel ? draftFor(sel) : null;

  function copy() {
    if (!draft) return;
    navigator.clipboard?.writeText(draft.body).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="다국어 회신 초안 자동 작성"
        desc="받은 메일을 고르면 거래처 언어로 회신 초안을 생성하고 한국어 번역을 함께 보여줍니다. (무상 추천기능)"
        actions={<StatusPill tone="warning"><Gift className="h-3 w-3" /> 무상 추가</StatusPill>}
      />

      <Card>
        <div className="p-5">
          <SectionTitle right={<AiBadge label="AI 초안" />}>거래처 언어 회신 · 한국어 번역</SectionTitle>
          <p className="mb-4 text-[13px] text-[#6B7280]">담당자는 <b className="text-[#121212]">검토·수정만</b> 하면 됩니다. 발송 전 승인 필수.</p>

          <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
            <div className="rounded-[2px] border border-[#E2E2E2] overflow-hidden">
              {mails.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setSelId(m.id); setGenerated(false); }}
                  className={`flex w-full flex-col gap-0.5 border-b border-[#E2E2E2] px-3 py-2.5 text-left last:border-0 transition-colors ${m.id === selId ? "bg-[#326891]/5" : "hover:bg-[#F7F7F5]"}`}
                >
                  <span className="flex items-center justify-between gap-2 text-[12px] font-semibold text-[#121212]">
                    <span className="truncate">{m.fromName}</span>
                    <span className="shrink-0">{langFlag[m.lang]}</span>
                  </span>
                  <span className="truncate text-[11px] text-[#6B7280]">{m.subject}</span>
                </button>
              ))}
            </div>

            <div>
              {!generated ? (
                <div className="flex h-full min-h-[180px] flex-col items-center justify-center rounded-[2px] border border-dashed border-[#E2E2E2] bg-[#F7F7F5] p-6 text-center">
                  <Languages className="h-7 w-7 text-[#9CA3AF]" />
                  <p className="mt-2 text-[13px] text-[#4B5563]">
                    <b className="text-[#121212]">{sel?.fromName}</b> · {sel && langLabel[sel.lang]} {sel && langFlag[sel.lang]} 메일에 대한 회신 초안을 생성합니다.
                  </p>
                  <Btn className="mt-3" onClick={() => setGenerated(true)}><Sparkles className="h-3.5 w-3.5" /> 회신 초안 생성</Btn>
                </div>
              ) : draft && sel ? (
                <div className="space-y-3">
                  <div className="rounded-[2px] border border-[#326891]/30">
                    <div className="flex items-center justify-between border-b border-[#326891]/20 bg-[#326891]/5 px-3 py-2">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#326891]">{langLabel[sel.lang]} {langFlag[sel.lang]} 회신 초안</span>
                      <Btn size="sm" variant="outline" onClick={copy}>
                        {copied ? <><Check className="h-3 w-3 text-emerald-600" /> 복사됨</> : <><Copy className="h-3 w-3" /> 복사</>}
                      </Btn>
                    </div>
                    <p className="whitespace-pre-line px-3.5 py-3 text-[13px] leading-relaxed text-[#121212]">{draft.body}</p>
                  </div>
                  <div className="rounded-[2px] border border-[#E2E2E2] bg-[#F7F7F5]/50">
                    <div className="border-b border-[#E2E2E2] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">한국어 번역 (검토용)</div>
                    <p className="whitespace-pre-line px-3.5 py-3 text-[13px] leading-relaxed text-[#4B5563]">{draft.ko}</p>
                  </div>
                  <p className="text-[11px] text-[#9CA3AF]">* 실제 구축 시 거래처별 과거 회신 톤·용어를 학습해 초안 품질이 올라갑니다. 발송 전 담당자 승인 필수.</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
