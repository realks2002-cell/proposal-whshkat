"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { clsx } from "clsx";
import {
  ArrowLeft, Phone, Megaphone, UserPlus, PhoneOff, MessageSquare, FileText,
  Inbox, BadgeCheck, XCircle, CircleSlash, History, Car, Send,
} from "lucide-react";
import { useStore, useMaps, TODAY } from "@/lib/store";
import { PageHead, Panel, Pill, Tag, Btn, Input, EmptyState } from "@/components/ui";
import type { CallResult, LeadEvent } from "@/lib/types";
import { ownerTrail } from "@/lib/stats";
import { won } from "@/lib/format";

const RESULTS: CallResult[] = ["통화성공", "1차부재", "2차부재", "3차부재", "상담중", "진행의사없음"];

const EV: Record<string, { icon: React.ElementType; ring: string; dot: string }> = {
  유입: { icon: Megaphone, ring: "border-primary-line bg-primary-soft", dot: "text-primary" },
  배정: { icon: UserPlus, ring: "border-[#C6D2E6] bg-dark-soft", dot: "text-dark" },
  통화: { icon: PhoneOff, ring: "border-[#F3D9B5] bg-accent-soft", dot: "text-accent" },
  상담: { icon: MessageSquare, ring: "border-primary-line bg-primary-soft", dot: "text-primary" },
  견적: { icon: FileText, ring: "border-[#DCD2FA] bg-[#F1EDFE]", dot: "text-[#5B3FD1]" },
  오픈: { icon: Inbox, ring: "border-[#F2C9C9] bg-danger-soft", dot: "text-danger" },
  획득: { icon: UserPlus, ring: "border-[#BFE6D4] bg-success-soft", dot: "text-success" },
  계약: { icon: BadgeCheck, ring: "border-[#BFE6D4] bg-success-soft", dot: "text-success" },
  취소: { icon: XCircle, ring: "border-[#F2C9C9] bg-danger-soft", dot: "text-danger" },
  종결: { icon: CircleSlash, ring: "border-line bg-soft", dot: "text-muted" },
};

export default function LeadDetail() {
  const params = useParams<{ id: string }>();
  const { db, logCall, sendQuote, say } = useStore();
  const { repMap, mediaMap, campMap } = useMaps();
  const lead = db.leads.find((l) => l.id === decodeURIComponent(params.id));

  const [result, setResult] = useState<CallResult>("통화성공");
  const [note, setNote] = useState("");
  const [next, setNext] = useState("");

  if (!lead)
    return (
      <Panel>
        <EmptyState text="고객을 찾을 수 없습니다" sub="목록에서 다시 선택해 주세요" />
      </Panel>
    );

  const trail = ownerTrail(lead);
  const chain: { label: string; name: string; tone: "primary" | "dark" | "danger" | "success" }[] = [];
  chain.push({ label: "최초 유입광고", name: `${mediaMap.get(lead.mediaId)?.name} · ${campMap.get(lead.campaignId)?.name}`, tone: "primary" });
  let openSeq = 0;
  let assignSeq = 0;
  for (const e of lead.events) {
    if (e.type === "배정") {
      assignSeq += 1;
      chain.push({ label: assignSeq === 1 ? "최초 담당자" : `재배정 ${assignSeq - 1}`, name: repMap.get(e.repId!)?.name ?? "-", tone: "dark" });
    }
    if (e.type === "오픈") {
      openSeq += 1;
      chain.push({ label: `${openSeq}차 오픈DB`, name: e.reason ?? "오픈 전환", tone: "danger" });
    }
    if (e.type === "획득") {
      chain.push({ label: `오픈DB 획득 ${openSeq}회차`, name: repMap.get(e.repId!)?.name ?? "-", tone: "dark" });
    }
  }
  if (lead.contract) chain.push({ label: lead.status === "계약취소" ? "계약(취소)" : "최종 계약자", name: repMap.get(lead.contract.repId)?.name ?? "-", tone: "success" });

  const submit = () => {
    logCall(lead.id, result, note.trim(), next ? `${TODAY} ${next}` : null);
    setNote("");
    setNext("");
    say(`상담 기록이 추가되었습니다 — ${result}`);
  };

  return (
    <>
      <PageHead
        title={`${lead.name} 고객`}
        sub={`${lead.id} · ${lead.phone} · ${lead.car}`}
        right={
          <>
            <Btn variant="ghost" size="sm">
              <Link href="/leads" className="flex items-center gap-1.5">
                <ArrowLeft className="h-3.5 w-3.5" /> 목록
              </Link>
            </Btn>
            <Btn variant="outline" size="sm" onClick={() => { sendQuote(lead.id); say("견적서가 발송 처리되었습니다"); }} disabled={!lead.repId}>
              <Send className="h-3.5 w-3.5" /> 견적 발송
            </Btn>
            <Btn variant="dark" size="sm" disabled={!lead.repId}>
              <Phone className="h-3.5 w-3.5" /> 전화 걸기
            </Btn>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-[1.55fr_1fr] gap-4">
        <Panel title="고객 현재 정보" sub="담당자 변경과 무관하게 유지되는 기준 정보" icon={<Car className="h-3.5 w-3.5" />}>
          <div className="grid grid-cols-4 gap-x-4 gap-y-3">
            <Info label="상태"><Pill kind={lead.status} /></Info>
            <Info label="현재 담당자">
              {lead.repId ? (
                <span className="font-semibold">{repMap.get(lead.repId)?.name} <span className="text-[10.5px] font-normal text-muted">{repMap.get(lead.repId)?.team}</span></span>
              ) : (
                <span className={lead.isOpen ? "font-semibold text-danger" : "font-semibold text-muted"}>{lead.isOpen ? "오픈DB (미배정)" : "미배정"}</span>
              )}
            </Info>
            <Info label="최초 담당자">{lead.firstRepId ? repMap.get(lead.firstRepId)?.name : "미배정"}</Info>
            <Info label="경유 담당자">{trail.length}명</Info>

            <Info label="연락처"><span className="tnum">{lead.phone}</span></Info>
            <Info label="문의 차량">{lead.car}</Info>
            <Info label="유입 매체">{mediaMap.get(lead.mediaId)?.name}</Info>
            <Info label="캠페인"><span className="text-[11.5px]">{campMap.get(lead.campaignId)?.name}</span></Info>

            <Info label="등록일"><span className="tnum">{lead.createdAt}</span></Info>
            <Info label="부재 차수">{lead.absent ? `${lead.absent}차` : "-"}</Info>
            <Info label="오픈 전환">{lead.openCount ? `${lead.openCount}회 (${lead.openReason})` : "없음"}</Info>
            <Info label="재통화 예약"><span className="tnum">{lead.nextCallAt ?? "-"}</span></Info>
          </div>
          <div className="mt-3 rounded-[5px] border border-line bg-soft px-3 py-2 text-[12px] text-muted-strong">
            <span className="mr-1.5 font-bold text-ink">고객 메모</span>
            {lead.memo}
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <div className="mb-2 text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">고객 여정</div>
            <div className="flex flex-wrap items-center gap-1.5">
              {chain.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-[11px] text-[#B9C7DC]">→</span>}
                  <span
                    className={clsx(
                      "rounded-[5px] border px-2 py-1 leading-tight",
                      { primary: "border-primary-line bg-primary-soft", dark: "border-[#C6D2E6] bg-dark-soft", danger: "border-[#F2C9C9] bg-danger-soft", success: "border-[#BFE6D4] bg-success-soft" }[c.tone]
                    )}
                  >
                    <span className="block text-[9.5px] font-bold uppercase tracking-wide text-muted">{c.label}</span>
                    <span className="block text-[12px] font-semibold text-ink">{c.name}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="상담 기록 추가" sub="통화 결과를 남기면 이력에 그대로 누적됩니다" icon={<MessageSquare className="h-3.5 w-3.5" />}>
            {!lead.repId ? (
              <EmptyState text="오픈DB 상태입니다" sub="오픈DB 화면에서 가져간 뒤 상담을 기록할 수 있습니다" />
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {RESULTS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setResult(r)}
                      className={clsx(
                        "rounded-[5px] border px-2 py-1.5 text-[11.5px] font-semibold transition-colors",
                        result === r
                          ? "border-primary bg-primary-soft text-primary"
                          : "border-line bg-surface text-muted-strong hover:bg-soft"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="상담 내용 (선택)" />
                <div className="flex items-center gap-2">
                  <Input type="time" value={next} onChange={(e) => setNext(e.target.value)} className="w-[124px]" />
                  <span className="text-[11.5px] text-muted">재통화 예약 (오늘)</span>
                  <Btn variant="primary" size="sm" className="ml-auto" onClick={submit}>기록 저장</Btn>
                </div>
              </div>
            )}
          </Panel>

          {lead.contract && (
            <Panel title="계약 정보" sub={`${lead.contract.signedAt} 체결`} icon={<BadgeCheck className="h-3.5 w-3.5" />}>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <Info label="상품">{lead.contract.product}</Info>
                <Info label="차량">{lead.contract.car}</Info>
                <Info label="기간"><span className="tnum">{lead.contract.term}개월</span></Info>
                <Info label="월 납입금"><span className="tnum">{won(lead.contract.monthly)}</span></Info>
                <Info label="선수금"><span className="tnum">{lead.contract.deposit ? won(lead.contract.deposit) : "0원"}</span></Info>
                <Info label="중개수수료"><span className="tnum font-bold text-success">{won(lead.contract.commission)}</span></Info>
                <Info label="계약 담당자">{repMap.get(lead.contract.repId)?.name}</Info>
                <Info label="출고 상태"><Pill kind={lead.contract.delivery} /></Info>
              </div>
              {lead.contract.cancelReason && (
                <div className="mt-3 rounded-[5px] border border-[#F2C9C9] bg-danger-soft px-3 py-2 text-[12px] font-semibold text-danger">
                  취소 사유 · {lead.contract.cancelReason}
                </div>
              )}
            </Panel>
          )}
        </div>
      </div>

      <Panel
        title="담당자 · 상담 이력 타임라인"
        sub={`총 ${lead.events.length}건 · 담당자 ${trail.length}명 경유 · 덮어쓰기 없이 전건 보존`}
        icon={<History className="h-3.5 w-3.5" />}
      >
        <ol className="relative ml-1 border-l border-line pl-5">
          {lead.events.map((e, i) => (
            <Row key={e.id} e={e} last={i === lead.events.length - 1} repName={e.repId ? repMap.get(e.repId)?.name ?? "-" : null} />
          ))}
        </ol>
      </Panel>
    </>
  );
}

function Row({ e, last, repName }: { e: LeadEvent; last: boolean; repName: string | null }) {
  const conf = EV[e.type] ?? EV["종결"];
  const Icon = conf.icon;
  return (
    <li className={clsx("relative", last ? "pb-0" : "pb-4")}>
      <span className={clsx("absolute -left-[30px] flex h-[22px] w-[22px] items-center justify-center rounded-full border", conf.ring)}>
        <Icon className={clsx("h-3 w-3", conf.dot)} />
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <span className="tnum text-[11px] font-semibold text-muted">{e.at}</span>
        <Tag tone={e.type === "오픈" ? "danger" : e.type === "획득" || e.type === "계약" ? "primary" : "soft"}>{e.type}</Tag>
        {repName && <span className="text-[11.5px] font-semibold text-dark">{repName}</span>}
        {e.result && <span className="text-[11px] text-muted">· {e.result}</span>}
      </div>
      <div className="mt-0.5 text-[12.5px] text-ink">{e.text}</div>
    </li>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="leading-tight">
      <div className="text-[10.5px] text-muted">{label}</div>
      <div className="mt-0.5 text-[12.5px] text-ink">{children}</div>
    </div>
  );
}
