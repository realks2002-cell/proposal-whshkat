"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  Check,
  MessageSquareQuote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-coaching/store";
import { useToast } from "./toast";
import {
  Button,
  Field,
  Textarea,
  Input,
  Avatar,
  Donut,
  StatusBadge,
  FeedbackBadge,
  EmptyState,
  Card,
  SectionTitle,
} from "./ui";
import {
  coacheesOfCoach,
  goalsOf,
  coacheeProgress,
  latestCheckIn,
  checkedInThisWeek,
  needsFeedback,
  feedbacksFor,
  FEEDBACK_META,
  type FeedbackType,
  type Feedback,
  type Coachee,
} from "@/lib/demo-coaching/data";

export default function CoachApp() {
  const { state } = useDemo();
  const [detailId, setDetailId] = useState<string | null>(null);
  const coach = state.coaches.find((c) => c.id === state.meCoachId)!;

  const detail = detailId
    ? state.coachees.find((c) => c.id === detailId) ?? null
    : null;

  return (
    <div className="mx-auto w-full max-w-[880px] px-4 py-5">
      {detail ? (
        <CoacheeDetail coachee={detail} onBack={() => setDetailId(null)} />
      ) : (
        <Dashboard coachName={coach.name} onOpen={(id) => setDetailId(id)} />
      )}
    </div>
  );
}

function Dashboard({
  coachName,
  onOpen,
}: {
  coachName: string;
  onOpen: (id: string) => void;
}) {
  const { state } = useDemo();
  const list = coacheesOfCoach(state, state.meCoachId);
  const total = list.length;
  const doneThisWeek = list.filter((c) => checkedInThisWeek(state, c.id)).length;
  const needFb = list.filter((c) => needsFeedback(state, c.id)).length;

  const kpis = [
    {
      label: "담당 피코치",
      value: total,
      unit: "명",
      icon: Users,
      color: "#2563EB",
      bg: "#EFF4FF",
    },
    {
      label: "이번 주 체크인 완료",
      value: doneThisWeek,
      unit: `/${total}`,
      icon: CheckCircle2,
      color: "#10B981",
      bg: "#ECFDF5",
    },
    {
      label: "피드백 필요",
      value: needFb,
      unit: "명",
      icon: AlertCircle,
      color: "#EF4444",
      bg: "#FEF2F2",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-ink">코치 대시보드</h2>
        <p className="text-sm text-muted">{coachName} 코치 · 담당 피코치 현황</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="p-4">
              <div
                className="mb-2 flex h-9 w-9 items-center justify-center rounded-[9px]"
                style={{ backgroundColor: k.bg, color: k.color }}
              >
                <Icon className="h-[18px] w-[18px]" />
              </div>
              <p className="text-[11px] leading-tight text-muted">{k.label}</p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums text-ink">
                {k.value}
                <span className="ml-0.5 text-sm font-medium text-muted">{k.unit}</span>
              </p>
            </Card>
          );
        })}
      </div>

      <Card>
        <SectionTitle right={<span className="text-xs text-muted">총 {total}명</span>}>
          피코치 목록
        </SectionTitle>
        {list.length === 0 ? (
          <EmptyState icon={Users} title="담당 피코치가 없습니다" />
        ) : (
          <div className="divide-y divide-line">
            {list.map((c) => {
              const progress = coacheeProgress(state, c.id);
              const goalCount = goalsOf(state, c.id).length;
              const latest = latestCheckIn(state, c.id);
              const need = needsFeedback(state, c.id);
              const doneWeek = checkedInThisWeek(state, c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => onOpen(c.id)}
                  className="flex w-full items-center gap-3 py-3 text-left transition-colors hover:bg-soft/50"
                >
                  <Avatar name={c.name} color={c.color} size={40} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{c.name}</p>
                      <span className="text-[11px] text-muted">{c.group}</span>
                    </div>
                    <p className="truncate text-[11px] text-muted">
                      목표 {goalCount}개 · 최근 체크인 {latest ? latest.createdAt : "없음"}
                    </p>
                  </div>
                  <div className="hidden w-28 items-center gap-2 sm:flex">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-soft">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[11px] font-semibold tabular-nums text-ink">
                      {progress}%
                    </span>
                  </div>
                  <div className="flex w-20 justify-end">
                    {need ? (
                      <StatusBadge tone="need">피드백 필요</StatusBadge>
                    ) : doneWeek ? (
                      <StatusBadge tone="done">완료</StatusBadge>
                    ) : (
                      <StatusBadge tone="pending">대기</StatusBadge>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                </button>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 피코치 상세 + 피드백 작성
// ─────────────────────────────────────────────────────────
function CoacheeDetail({
  coachee,
  onBack,
}: {
  coachee: Coachee;
  onBack: () => void;
}) {
  const { state, addFeedback } = useDemo();
  const toast = useToast();

  const goals = goalsOf(state, coachee.id);
  const latest = latestCheckIn(state, coachee.id);
  const goal = latest ? goals.find((g) => g.id === latest.goalId) : goals[0];
  const progress = coacheeProgress(state, coachee.id);
  const existingFbs = feedbacksFor(state, coachee.id);

  const [type, setType] = useState<FeedbackType>("질문");
  const [comment, setComment] = useState("");
  const [nextTopic, setNextTopic] = useState("");
  const [visible, setVisible] = useState(true);

  const alreadyGiven = latest?.hasFeedback ?? false;
  const canSubmit = latest && comment.trim().length > 0 && !alreadyGiven;

  const submit = () => {
    if (!latest || !comment.trim()) return;
    const f: Feedback = {
      id: `fb-${Date.now()}`,
      checkInId: latest.id,
      coacheeId: coachee.id,
      coachId: state.meCoachId,
      type,
      comment: comment.trim(),
      nextTopic: nextTopic.trim(),
      visible,
      createdAt: "2024.05.24",
    };
    addFeedback(f);
    toast(`${coachee.name}님에게 피드백을 등록했어요.`);
    setComment("");
    setNextTopic("");
  };

  const summaryRows: [string, string][] = latest
    ? [
        ["이번 주 실행한 것", latest.done],
        ["느낀 점", latest.feeling],
        ["장애물 / 어려웠던 점", latest.obstacle],
        ["다음에 시도할 것", latest.nextTry],
        ["코치에게 묻고 싶은 것", latest.question],
      ].filter((r): r is [string, string] => Boolean(r[1]))
    : [];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="rounded-[8px] p-1 text-muted hover:bg-soft hover:text-ink"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold tracking-tight text-ink">피코치 상세</h2>
      </div>

      <Card>
        <div className="flex items-center gap-3">
          <Avatar name={coachee.name} color={coachee.color} size={48} />
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold text-ink">{coachee.name} 피코치</p>
            <p className="truncate text-xs text-muted">
              {coachee.company} · {coachee.group}
            </p>
          </div>
          <Donut value={progress} size={56} stroke={7} />
        </div>
        {goal && (
          <p className="mt-3 rounded-[10px] bg-soft/60 px-3 py-2 text-sm text-ink">
            <span className="font-semibold">목표</span> · {goal.title}
          </p>
        )}
      </Card>

      {/* 최근 체크인 요약 */}
      <Card>
        <SectionTitle
          right={
            latest ? (
              <span className="text-xs text-muted">
                {latest.periodStart} ~ {latest.periodEnd}
              </span>
            ) : undefined
          }
        >
          최근 체크인 요약
        </SectionTitle>
        {latest ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">진척도</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${latest.progress}%` }}
                />
              </div>
              <span className="text-sm font-bold tabular-nums text-primary">
                {latest.progress}%
              </span>
            </div>
            {summaryRows.map(([label, value]) => (
              <div key={label}>
                <p className="text-[11px] font-semibold text-muted">{label}</p>
                <p className="text-sm leading-relaxed text-ink">{value}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={ClipboardList}
            title="아직 작성된 체크인이 없어요"
            desc="피코치가 주간 체크인을 작성하면 여기에서 확인할 수 있습니다."
          />
        )}
      </Card>

      {/* 기존 피드백 */}
      {existingFbs.length > 0 && (
        <Card>
          <SectionTitle>등록한 피드백</SectionTitle>
          <div className="space-y-3">
            {existingFbs.map((f) => (
              <div key={f.id} className="rounded-[12px] bg-soft/60 p-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <FeedbackBadge type={f.type} />
                  <span className="text-[11px] text-muted">{f.createdAt}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink">{f.comment}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* 피드백 작성 */}
      <Card>
        <SectionTitle>피드백 작성</SectionTitle>
        {!latest ? (
          <p className="text-sm text-muted">
            피코치의 체크인이 등록되면 피드백을 작성할 수 있습니다.
          </p>
        ) : alreadyGiven ? (
          <div className="flex items-center gap-2 rounded-[10px] bg-emerald-50 px-3 py-3 text-sm text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            이번 체크인에 대한 피드백을 이미 등록했습니다.
          </div>
        ) : (
          <div className="space-y-4">
            <Field label="피드백 유형">
              <div className="grid grid-cols-4 gap-2">
                {(Object.keys(FEEDBACK_META) as FeedbackType[]).map((t) => {
                  const on = type === t;
                  const m = FEEDBACK_META[t];
                  return (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={cn(
                        "rounded-[10px] border px-2 py-2 text-sm font-medium transition-all",
                        on ? "border-transparent text-white shadow-sm" : "border-line bg-surface text-ink hover:bg-soft",
                      )}
                      style={on ? { backgroundColor: m.color } : undefined}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>
            <Field label="코치 코멘트" required>
              <Textarea
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="예) 팀원들이 의견을 말하지 않았을 때, 어떤 질문을 던져볼 수 있을까요? 다음 회의에서는 '다른 관점이 있을까요?'라는 질문을 먼저 사용해보세요."
              />
            </Field>
            <Field label="다음 세션에서 다룰 주제" hint="선택">
              <Input
                value={nextTopic}
                onChange={(e) => setNextTopic(e.target.value)}
                placeholder="예) 의견을 이끌어내는 질문 방법"
              />
            </Field>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={visible}
                onChange={(e) => setVisible(e.target.checked)}
                className="h-4 w-4 rounded border-line accent-primary"
              />
              피코치에게 공개
            </label>
            <Button className="w-full" size="lg" disabled={!canSubmit} onClick={submit}>
              <MessageSquareQuote className="h-4 w-4" /> 피드백 등록
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
