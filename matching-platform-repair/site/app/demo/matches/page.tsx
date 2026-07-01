"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Star, X, MessageSquare } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { categoryName, Match } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill, Pill, Notice, Stars, StarInput } from "@/components/demo/ui";

export default function MatchesPage() {
  const { state, dispatch } = useDemo();
  const [reviewFor, setReviewFor] = useState<Match | null>(null);

  const isUser = state.role === "유저";
  const isHelper = state.role === "헬퍼";
  const perspective = isUser ? "user" : isHelper ? "helper" : null;

  return (
    <div>
      <PageHeader
        eyebrow="수정 과업 2-4 · 거래완료·리뷰"
        title="매칭 · 거래 완료 · 리뷰"
        desc="거래 완료는 양측이 모두 확인해야 확정되며, 확정된 건만 리뷰를 남길 수 있습니다."
      />

      {perspective === null ? (
        <Notice>지금은 <b>관리자</b> 역할입니다. 거래완료·리뷰는 상단 토글에서 <b>유저</b> 또는 <b>헬퍼</b>로 전환해 시연하세요.</Notice>
      ) : (
        <Notice>
          현재 <b>{state.role}</b> 관점으로 보고 있습니다. 거래 완료 버튼은 {state.role} 측 확인으로 기록됩니다.
        </Notice>
      )}

      <div className="mt-6 grid gap-4">
        {state.matches.length === 0 && (
          <Card className="p-10 text-center text-sm text-[#6A6680]">
            아직 매칭이 없습니다. <Link href="/demo/request" className="font-bold text-[#1D4ED8]">요청·매칭</Link>에서 만들어 보세요.
          </Card>
        )}

        {state.matches.map((m) => {
          const myDone = perspective === "user" ? m.userDone : perspective === "helper" ? m.helperDone : false;
          const otherWaiting = m.status === "매칭완료" && myDone;
          return (
            <Card key={m.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#F4F2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">{categoryName(state.categories, m.categoryId)}</span>
                    <StatusPill status={m.status} />
                  </div>
                  <p className="mt-2.5 text-sm text-[#1A1726]">
                    <b>{m.helperName}</b> <span className="text-[#9A96AE]">(헬퍼)</span>
                    <span className="mx-2 text-[#D9D4EC]">·</span>
                    <b>{m.userName}</b> <span className="text-[#9A96AE]">(유저)</span>
                  </p>
                  <p className="mt-1 text-xs text-[#9A96AE]">매칭일 {m.createdAt}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  {m.status === "매칭완료" && (
                    <>
                      {perspective === null ? (
                        <span className="text-xs text-[#9A96AE]">유저/헬퍼로 전환 시 거래완료 가능</span>
                      ) : myDone ? (
                        <Pill tone="amber"><Clock className="h-3.5 w-3.5" /> 상대방 확인 대기</Pill>
                      ) : (
                        <button
                          onClick={() => dispatch({ type: "MARK_DONE", matchId: m.id, by: perspective })}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
                        >
                          <CheckCircle2 className="h-4 w-4" /> 거래 완료
                        </button>
                      )}
                    </>
                  )}
                  {m.status === "거래완료" && !m.review && (
                    <button
                      onClick={() => setReviewFor(m)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1D4ED8] bg-white px-4 py-2.5 text-sm font-bold text-[#1D4ED8] transition-colors hover:bg-[#F4F2FF]"
                    >
                      <Star className="h-4 w-4" /> 리뷰 작성
                    </button>
                  )}
                </div>
              </div>

              {/* 확인 진행 표시 */}
              {m.status === "매칭완료" && (
                <div className="mt-4 flex items-center gap-4 border-t border-[#E8E5F3] pt-3 text-xs text-[#6A6680]">
                  <span className="inline-flex items-center gap-1.5">
                    {m.userDone ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Clock className="h-3.5 w-3.5 text-[#9A96AE]" />} 유저 확인 {m.userDone ? "완료" : "대기"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {m.helperDone ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Clock className="h-3.5 w-3.5 text-[#9A96AE]" />} 헬퍼 확인 {m.helperDone ? "완료" : "대기"}
                  </span>
                  {otherWaiting && <span className="text-amber-700">양측이 모두 확인하면 거래가 확정됩니다.</span>}
                </div>
              )}

              {/* 등록된 리뷰 */}
              {m.review && (
                <div className="mt-4 rounded-xl border border-[#E8E5F3] bg-[#F4F2FF] p-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[#1D4ED8]" />
                    <span className="text-xs font-bold text-[#1A1726]">등록된 리뷰</span>
                    <Stars rating={m.review.rating} size={14} />
                    <span className="text-xs font-bold tabular-nums text-[#1A1726]">{m.review.rating}.0</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1A1726]">{m.review.text}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {reviewFor && <ReviewModal match={reviewFor} onClose={() => setReviewFor(null)} onSubmit={(rating, text) => {
        dispatch({ type: "ADD_REVIEW", matchId: reviewFor.id, rating, text });
        setReviewFor(null);
      }} />}
    </div>
  );
}

function ReviewModal({ match, onClose, onSubmit }: { match: Match; onClose: () => void; onSubmit: (rating: number, text: string) => void }) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E8E5F3] bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1A1726]">리뷰 작성</h2>
            <p className="mt-1 text-sm text-[#6A6680]"><b className="text-[#1A1726]">{match.helperName}</b> 헬퍼와의 거래 후기를 남겨주세요.</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-[#9A96AE] transition-colors hover:bg-[#F4F2FF] hover:text-[#1A1726]" aria-label="닫기">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-bold text-[#1A1726]">별점</p>
          <StarInput value={rating} onChange={setRating} />
        </div>

        <div className="mt-4">
          <p className="mb-2 text-sm font-bold text-[#1A1726]">후기</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="서비스는 어떠셨나요?"
            className="w-full resize-none rounded-lg border border-[#E8E5F3] bg-white px-3 py-2.5 text-sm text-[#1A1726] placeholder:text-[#9A96AE] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border border-[#E8E5F3] bg-white px-4 py-2.5 text-sm font-bold text-[#6A6680] transition-colors hover:bg-[#F4F2FF]">취소</button>
          <button
            onClick={() => onSubmit(rating, text.trim() || "만족스러운 거래였습니다.")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
          >
            <Star className="h-4 w-4" /> 리뷰 등록
          </button>
        </div>
      </div>
    </div>
  );
}
