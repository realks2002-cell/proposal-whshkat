"use client";

import { useState } from "react";
import {
  Home,
  Target,
  ClipboardCheck,
  Bell,
  UserRound,
  Plus,
  ChevronLeft,
  Check,
  Trash2,
  MessageSquareQuote,
  CalendarCheck,
  CircleDashed,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-coaching/store";
import { useToast } from "./toast";
import {
  Button,
  Field,
  Input,
  Textarea,
  Select,
  Donut,
  ProgressBar,
  FeedbackBadge,
  StatusBadge,
  EmptyState,
  Card,
  SectionTitle,
} from "./ui";
import {
  CLASS_ORDER,
  CLASS_META,
  COMPETENCIES,
  competencyById,
  goalsOf,
  latestCheckIn,
  checkedInThisWeek,
  feedbacksFor,
  type Goal,
  type CheckIn,
  type Indicator,
} from "@/lib/demo-coaching/data";

type Tab = "home" | "goals" | "checkin";

// 데모 기준 '오늘' (결정론적 · 이번 주 = 5/20~5/26)
const THIS_WEEK = { start: "2024.05.20", end: "2024.05.26" };
const TODAY = "2024.05.24";

export default function CoacheeApp() {
  const { state } = useDemo();
  const [tab, setTab] = useState<Tab>("home");
  const [wizardOpen, setWizardOpen] = useState(false);
  const [checkinGoalId, setCheckinGoalId] = useState<string | null>(null);

  const me = state.coachees.find((c) => c.id === state.meCoacheeId)!;
  const myGoals = goalsOf(state, me.id);

  const openCheckin = (goalId?: string) => {
    setCheckinGoalId(goalId ?? myGoals[0]?.id ?? null);
    setTab("checkin");
  };

  return (
    <div className="flex min-h-full w-full flex-col">
      <div className="flex-1 px-4 pb-24 pt-4">
        {tab === "home" && (
          <HomeView
            onNewGoal={() => setWizardOpen(true)}
            onCheckin={openCheckin}
            onGoGoals={() => setTab("goals")}
          />
        )}
        {tab === "goals" && (
          <GoalsView
            onNewGoal={() => setWizardOpen(true)}
            onCheckin={openCheckin}
          />
        )}
        {tab === "checkin" && (
          <CheckinView
            initialGoalId={checkinGoalId}
            onDone={() => setTab("home")}
          />
        )}
      </div>

      <BottomNav tab={tab} setTab={setTab} onNewGoal={() => setWizardOpen(true)} />

      {wizardOpen && (
        <GoalWizard onClose={() => setWizardOpen(false)} coacheeId={me.id} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 홈
// ─────────────────────────────────────────────────────────
function HomeView({
  onNewGoal,
  onCheckin,
  onGoGoals,
}: {
  onNewGoal: () => void;
  onCheckin: (goalId?: string) => void;
  onGoGoals: () => void;
}) {
  const { state } = useDemo();
  const me = state.coachees.find((c) => c.id === state.meCoacheeId)!;
  const myGoals = goalsOf(state, me.id);
  const done = checkedInThisWeek(state, me.id);
  const latest = latestCheckIn(state, me.id);
  const fbs = feedbacksFor(state, me.id);
  const headline = myGoals[0];
  const totalInd = myGoals.reduce((s, g) => s + g.indicators.length, 0);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-muted">{me.company} · {me.group}</p>
        <h2 className="text-xl font-bold tracking-tight text-ink">
          {me.name}님, 오늘도 한 걸음 🌱
        </h2>
      </div>

      {/* 나의 코칭목표 */}
      <Card>
        <SectionTitle
          right={
            <button onClick={onGoGoals} className="text-xs font-medium text-primary hover:underline">
              전체 보기
            </button>
          }
        >
          나의 코칭목표
        </SectionTitle>
        {headline ? (
          <div className="flex items-center gap-4">
            <Donut value={headline.progress} size={92} sub="전체 진척도" />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">
                {headline.title}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {headline.competencyIds.map((cid) => {
                  const c = competencyById(state, cid);
                  if (!c) return null;
                  return (
                    <span
                      key={cid}
                      className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        color: CLASS_META[c.cls].color,
                        backgroundColor: `${CLASS_META[c.cls].color}14`,
                      }}
                    >
                      {c.cls} · {c.name}
                    </span>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-muted">
                시작 {headline.startScore}점 → 기대 {headline.targetScore}점 ·
                목표 {myGoals.length}개
              </p>
            </div>
          </div>
        ) : (
          <EmptyState
            icon={Target}
            title="아직 코칭목표가 없어요"
            desc="역량을 선택하고 첫 코칭목표를 설정해보세요."
            action={
              <Button size="sm" onClick={onNewGoal}>
                <Plus className="h-4 w-4" /> 목표 만들기
              </Button>
            }
          />
        )}
      </Card>

      {/* 이번 주 체크인 상태 */}
      <Card>
        <SectionTitle>이번 주 체크인</SectionTitle>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-[10px]",
                done ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600",
              )}
            >
              {done ? <CalendarCheck className="h-5 w-5" /> : <CircleDashed className="h-5 w-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <StatusBadge tone={done ? "done" : "pending"}>
                  {done ? "작성 완료" : "미작성"}
                </StatusBadge>
              </div>
              <p className="mt-1 text-xs text-muted">
                {THIS_WEEK.start} ~ {THIS_WEEK.end}
                {done && latest ? ` · 진척도 ${latest.progress}%` : " · 마감 5/26 (일)"}
              </p>
            </div>
          </div>
          {!done && myGoals.length > 0 && (
            <Button size="sm" onClick={() => onCheckin()} className="shrink-0 whitespace-nowrap">
              작성하기
            </Button>
          )}
        </div>
      </Card>

      {/* 핵심 행동지표 */}
      {headline && (
        <Card>
          <SectionTitle right={<span className="text-xs text-muted">{totalInd}개</span>}>
            핵심 행동지표
          </SectionTitle>
          <div className="space-y-2.5">
            {headline.indicators.map((ind, i) => (
              <div key={ind.id} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-[11px] font-bold text-primary">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug text-ink">{ind.text}</p>
                </div>
                <span className="shrink-0 rounded-full bg-soft px-2 py-0.5 text-[11px] font-medium text-muted">
                  {ind.cycle}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* 최근 코치 피드백 */}
      <Card>
        <SectionTitle>최근 코치 피드백</SectionTitle>
        {fbs.length > 0 ? (
          <div className="space-y-3">
            {fbs.slice(0, 2).map((f) => {
              const coach = state.coaches.find((c) => c.id === f.coachId);
              return (
                <div key={f.id} className="rounded-[12px] bg-soft/70 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FeedbackBadge type={f.type} />
                      <span className="text-xs font-medium text-ink">
                        {coach?.name} 코치
                      </span>
                    </div>
                    <span className="text-[11px] text-muted">{f.createdAt}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink">{f.comment}</p>
                  {f.nextTopic && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-primary">
                      <Sparkles className="h-3 w-3" /> 다음 세션: {f.nextTopic}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={MessageSquareQuote}
            title="아직 받은 피드백이 없어요"
            desc="체크인을 작성하면 코치가 질문·조언·격려를 남겨줍니다."
          />
        )}
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 목표·지표 목록
// ─────────────────────────────────────────────────────────
function GoalsView({
  onNewGoal,
  onCheckin,
}: {
  onNewGoal: () => void;
  onCheckin: (goalId?: string) => void;
}) {
  const { state } = useDemo();
  const myGoals = goalsOf(state, state.meCoacheeId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-ink">목표 · 지표</h2>
        <Button size="sm" onClick={onNewGoal}>
          <Plus className="h-4 w-4" /> 새 목표
        </Button>
      </div>

      {myGoals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="코칭목표를 만들어보세요"
          desc="역량은 선택하고, 목표와 행동지표는 직접 작성하는 구조입니다."
          action={
            <Button size="sm" onClick={onNewGoal}>
              <Plus className="h-4 w-4" /> 목표 만들기
            </Button>
          }
        />
      ) : (
        myGoals.map((g) => (
          <Card key={g.id}>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap gap-1.5">
                  {g.competencyIds.map((cid) => {
                    const c = competencyById(state, cid);
                    if (!c) return null;
                    return (
                      <span
                        key={cid}
                        className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                        style={{
                          color: CLASS_META[c.cls].color,
                          backgroundColor: `${CLASS_META[c.cls].color}14`,
                        }}
                      >
                        {c.name}
                      </span>
                    );
                  })}
                </div>
                <p className="text-[15px] font-semibold leading-snug text-ink">
                  {g.title}
                </p>
              </div>
              <Donut value={g.progress} size={56} stroke={7} />
            </div>
            <p className="mb-3 text-sm leading-relaxed text-muted">{g.description}</p>
            <div className="rounded-[10px] bg-soft/60 p-3">
              <p className="mb-2 text-xs font-semibold text-ink">행동지표</p>
              <div className="space-y-1.5">
                {g.indicators.map((ind, i) => (
                  <div key={ind.id} className="flex items-center gap-2 text-sm">
                    <span className="text-xs font-bold text-primary">{i + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-ink">{ind.text}</span>
                    <span className="shrink-0 text-[11px] text-muted">{ind.cycle}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted">
                시작 {g.startScore}점 → 기대 {g.targetScore}점
              </span>
              <Button size="sm" variant="soft" onClick={() => onCheckin(g.id)}>
                <ClipboardCheck className="h-4 w-4" /> 체크인
              </Button>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 주간 자기점검(체크인) 작성
// ─────────────────────────────────────────────────────────
function CheckinView({
  initialGoalId,
  onDone,
}: {
  initialGoalId: string | null;
  onDone: () => void;
}) {
  const { state, addCheckIn } = useDemo();
  const toast = useToast();
  const myGoals = goalsOf(state, state.meCoacheeId);

  const [goalId, setGoalId] = useState(initialGoalId ?? myGoals[0]?.id ?? "");
  const [progress, setProgress] = useState(60);
  const [done, setDone] = useState("");
  const [feeling, setFeeling] = useState("");
  const [obstacle, setObstacle] = useState("");
  const [nextTry, setNextTry] = useState("");
  const [question, setQuestion] = useState("");

  const goal = myGoals.find((g) => g.id === goalId);
  const valid = goalId && done.trim().length > 0;

  const submit = () => {
    if (!valid) return;
    const c: CheckIn = {
      id: `ck-${Date.now()}`,
      goalId,
      coacheeId: state.meCoacheeId,
      periodStart: THIS_WEEK.start,
      periodEnd: THIS_WEEK.end,
      weekOffset: 0,
      progress,
      done: done.trim(),
      feeling: feeling.trim(),
      obstacle: obstacle.trim(),
      nextTry: nextTry.trim(),
      question: question.trim(),
      createdAt: TODAY,
      hasFeedback: false,
    };
    addCheckIn(c);
    toast("주간 체크인을 저장했어요. 코치에게 전달됩니다.");
    onDone();
  };

  if (myGoals.length === 0) {
    return (
      <EmptyState
        icon={ClipboardCheck}
        title="먼저 코칭목표가 필요해요"
        desc="목표를 만든 뒤 주간 체크인을 작성할 수 있습니다."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          onClick={onDone}
          className="rounded-[8px] p-1 text-muted hover:bg-soft hover:text-ink"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold tracking-tight text-ink">주간 체크인 작성</h2>
      </div>

      <Card className="space-y-4">
        <Field label="연결된 목표" required>
          <Select value={goalId} onChange={(e) => setGoalId(e.target.value)}>
            {myGoals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="체크인 기간">
          <div className="flex items-center gap-2 rounded-[10px] border border-line bg-soft/50 px-3.5 py-2.5 text-sm text-ink">
            <CalendarCheck className="h-4 w-4 text-primary" />
            {THIS_WEEK.start} ~ {THIS_WEEK.end}
          </div>
        </Field>

        <Field label="전체 진척도" hint="목표 대비 현재 도달 정도">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-soft accent-primary"
              style={{
                background: `linear-gradient(to right, var(--primary) ${progress}%, #E2E8F5 ${progress}%)`,
              }}
            />
            <span className="w-12 text-right text-sm font-bold tabular-nums text-primary">
              {progress}%
            </span>
          </div>
          {goal && (
            <p className="mt-1 text-[11px] text-muted">
              현재 저장된 진행률 {goal.progress}% → 저장 시 {progress}%로 갱신됩니다.
            </p>
          )}
        </Field>

        <Field label="이번 주 실행한 것" required hint="구체적으로">
          <Textarea
            rows={2}
            value={done}
            onChange={(e) => setDone(e.target.value)}
            placeholder="예) 팀원 2명과 1:1 미팅을 진행하고 피드백을 반영했습니다."
          />
        </Field>
        <Field label="실행하며 느낀 점">
          <Textarea
            rows={2}
            value={feeling}
            onChange={(e) => setFeeling(e.target.value)}
            placeholder="예) 경청에 집중하니 팀원의 반응이 좋아졌습니다."
          />
        </Field>
        <Field label="장애물 · 어려웠던 점">
          <Textarea
            rows={2}
            value={obstacle}
            onChange={(e) => setObstacle(e.target.value)}
            placeholder="예) 업무 일정이 바빠 미팅 시간을 확보하기 어려웠습니다."
          />
        </Field>
        <Field label="다음에 시도할 것">
          <Textarea
            rows={2}
            value={nextTry}
            onChange={(e) => setNextTry(e.target.value)}
            placeholder="예) 미팅을 30분 단위로 사전 예약하겠습니다."
          />
        </Field>
        <Field label="코치에게 묻고 싶은 것">
          <Textarea
            rows={2}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="예) 팀원의 동기부여를 높이기 위한 구체적인 방법이 있을까요?"
          />
        </Field>

        <Button className="w-full" size="lg" disabled={!valid} onClick={submit}>
          <Check className="h-4 w-4" /> 저장하기
        </Button>
        {!valid && (
          <p className="text-center text-[11px] text-muted">
            연결된 목표와 &lsquo;이번 주 실행한 것&rsquo;은 필수입니다.
          </p>
        )}
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 코칭목표 작성 4단계 위저드
// ─────────────────────────────────────────────────────────
const WIZARD_STEPS = ["역량 선택", "목표 작성", "행동지표", "요약"];

function GoalWizard({
  coacheeId,
  onClose,
}: {
  coacheeId: string;
  onClose: () => void;
}) {
  const { addGoal } = useDemo();
  const toast = useToast();
  const [step, setStep] = useState(0);

  const [selected, setSelected] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reason, setReason] = useState("");
  const [startScore, setStartScore] = useState(5);
  const [targetScore, setTargetScore] = useState(8);
  const [indicators, setIndicators] = useState<Indicator[]>([
    { id: "w-1", text: "", cycle: "주 1회" },
    { id: "w-2", text: "", cycle: "매일" },
  ]);
  const [memo, setMemo] = useState("");

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const setInd = (id: string, patch: Partial<Indicator>) =>
    setIndicators((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const addInd = () =>
    setIndicators((list) => [
      ...list,
      { id: `w-${Date.now()}`, text: "", cycle: "주 1회" },
    ]);
  const removeInd = (id: string) =>
    setIndicators((list) => (list.length > 1 ? list.filter((i) => i.id !== id) : list));

  const filledIndicators = indicators.filter((i) => i.text.trim().length > 0);

  const canNext =
    (step === 0 && selected.length > 0) ||
    (step === 1 && title.trim() && description.trim() && reason.trim()) ||
    (step === 2 && filledIndicators.length > 0) ||
    step === 3;

  const save = () => {
    const g: Goal = {
      id: `goal-${Date.now()}`,
      coacheeId,
      competencyIds: selected,
      title: title.trim(),
      description: description.trim(),
      reason: reason.trim(),
      indicators: filledIndicators.map((i, idx) => ({
        id: `goal-${Date.now()}-ind-${idx}`,
        text: i.text.trim(),
        cycle: i.cycle,
      })),
      startScore,
      targetScore,
      progress: 0,
      createdAt: TODAY,
    };
    addGoal(g);
    toast("새 코칭목표를 저장했어요. 관리자 대시보드에 집계됩니다.");
    onClose();
  };

  return (
    <div className="absolute inset-0 z-[1100] flex flex-col bg-bg">
      {/* 헤더 */}
      <div className="border-b border-line bg-surface px-4 py-3">
        <div className="mx-auto flex max-w-[480px] items-center gap-2">
          <button
            onClick={step === 0 ? onClose : () => setStep((s) => s - 1)}
            className="rounded-[8px] p-1 text-muted hover:bg-soft hover:text-ink"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-base font-bold text-ink">코칭목표 작성</span>
          <button onClick={onClose} className="ml-auto text-xs text-muted hover:text-ink">
            닫기
          </button>
        </div>
        {/* 스텝 인디케이터 */}
        <div className="mx-auto mt-3 flex max-w-[480px] items-center gap-1.5">
          {WIZARD_STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex w-full items-center">
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors",
                    i < step && "bg-primary text-white",
                    i === step && "bg-primary text-white ring-4 ring-primary/15",
                    i > step && "bg-soft text-muted",
                  )}
                >
                  {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </div>
                {i < WIZARD_STEPS.length - 1 && (
                  <div
                    className={cn("h-0.5 flex-1", i < step ? "bg-primary" : "bg-line")}
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-[10px]",
                  i === step ? "font-semibold text-primary" : "text-muted",
                )}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 본문 */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mx-auto max-w-[480px] space-y-4">
          {step === 0 && <StepCompetency selected={selected} toggle={toggle} />}
          {step === 1 && (
            <StepGoal
              selected={selected}
              title={title}
              setTitle={setTitle}
              description={description}
              setDescription={setDescription}
              reason={reason}
              setReason={setReason}
              startScore={startScore}
              setStartScore={setStartScore}
              targetScore={targetScore}
              setTargetScore={setTargetScore}
            />
          )}
          {step === 2 && (
            <StepIndicators
              indicators={indicators}
              setInd={setInd}
              addInd={addInd}
              removeInd={removeInd}
              memo={memo}
              setMemo={setMemo}
            />
          )}
          {step === 3 && (
            <StepSummary
              selected={selected}
              title={title}
              description={description}
              reason={reason}
              startScore={startScore}
              targetScore={targetScore}
              indicators={filledIndicators}
            />
          )}
        </div>
      </div>

      {/* 하단 액션 */}
      <div className="border-t border-line bg-surface px-4 py-3">
        <div className="mx-auto flex max-w-[480px] gap-2">
          {step === 3 ? (
            <>
              <Button variant="outline" className="flex-1" onClick={save}>
                임시저장
              </Button>
              <Button className="flex-1" onClick={save}>
                <Check className="h-4 w-4" /> 목표 저장
              </Button>
            </>
          ) : (
            <Button
              className="w-full"
              size="lg"
              disabled={!canNext}
              onClick={() => setStep((s) => s + 1)}
            >
              다음 단계
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepCompetency({
  selected,
  toggle,
}: {
  selected: string[];
  toggle: (id: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-ink">역량을 선택해주세요</h3>
        <p className="mt-0.5 text-sm text-muted">복수 선택이 가능합니다.</p>
      </div>
      {CLASS_ORDER.map((cls) => {
        const items = COMPETENCIES.filter((c) => c.cls === cls);
        const meta = CLASS_META[cls];
        return (
          <div key={cls}>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: meta.color }}
              />
              <span className="text-sm font-semibold text-ink">{cls}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {items.map((c) => {
                const on = selected.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggle(c.id)}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-[10px] border px-3 py-2.5 text-sm font-medium transition-all",
                      on
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-line bg-surface text-ink hover:border-primary/40 hover:bg-soft",
                    )}
                  >
                    {on && <Check className="h-3.5 w-3.5" />}
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SelectedChips({ selected }: { selected: string[] }) {
  const { state } = useDemo();
  if (selected.length === 0) return null;
  return (
    <div className="rounded-[10px] bg-soft/60 p-3">
      <p className="mb-1.5 text-xs font-semibold text-ink">선택한 역량</p>
      <div className="flex flex-wrap gap-1.5">
        {selected.map((id) => {
          const c = competencyById(state, id);
          if (!c) return null;
          return (
            <span
              key={id}
              className="rounded-full px-2.5 py-1 text-[11px] font-medium"
              style={{
                color: CLASS_META[c.cls].color,
                backgroundColor: `${CLASS_META[c.cls].color}14`,
              }}
            >
              {c.cls} &gt; {c.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function StepGoal(props: {
  selected: string[];
  title: string;
  setTitle: (v: string) => void;
  description: string;
  setDescription: (v: string) => void;
  reason: string;
  setReason: (v: string) => void;
  startScore: number;
  setStartScore: (v: number) => void;
  targetScore: number;
  setTargetScore: (v: number) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-ink">코칭목표를 작성해주세요</h3>
        <p className="mt-0.5 text-sm text-muted">선택한 역량을 바탕으로 목표를 작성합니다.</p>
      </div>
      <SelectedChips selected={props.selected} />
      <Field label="코칭목표 제목" required hint={`${props.title.length}/60`}>
        <Input
          maxLength={60}
          value={props.title}
          onChange={(e) => props.setTitle(e.target.value)}
          placeholder="예) 효과적인 의사소통 역량 강화"
        />
      </Field>
      <Field label="코칭목표 설명" required>
        <Textarea
          rows={3}
          maxLength={500}
          value={props.description}
          onChange={(e) => props.setDescription(e.target.value)}
          placeholder="상대방의 의도를 정확히 이해하고, 내 의견을 명확히 전달하여 업무 커뮤니케이션의 질을 높이고자 합니다."
        />
      </Field>
      <Field label="목표 설정 이유" required>
        <Textarea
          rows={3}
          maxLength={500}
          value={props.reason}
          onChange={(e) => props.setReason(e.target.value)}
          placeholder="회의나 협업 과정에서 오해가 발생하거나 의사결정이 지연되는 일이 있었으므로, 이를 개선해 팀의 생산성에 기여하고자 합니다."
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="시작 점수" hint="현재 수준">
          <Select
            value={props.startScore}
            onChange={(e) => props.setStartScore(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n}점
              </option>
            ))}
          </Select>
        </Field>
        <Field label="기대 점수" hint="달성 목표">
          <Select
            value={props.targetScore}
            onChange={(e) => props.setTargetScore(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n}점
              </option>
            ))}
          </Select>
        </Field>
      </div>
    </div>
  );
}

function StepIndicators(props: {
  indicators: Indicator[];
  setInd: (id: string, patch: Partial<Indicator>) => void;
  addInd: () => void;
  removeInd: (id: string) => void;
  memo: string;
  setMemo: (v: string) => void;
}) {
  const cycles = ["매일", "주 1회", "주 2회", "주 3회", "격주"];
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-ink">행동지표를 작성해주세요</h3>
        <p className="mt-0.5 text-sm text-muted">
          목표 달성을 위한 구체적인 실천 행동을 작성합니다.
        </p>
      </div>
      <div className="space-y-3">
        {props.indicators.map((ind, i) => (
          <div key={ind.id} className="rounded-[12px] border border-line bg-surface p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">
                행동지표 {i + 1}
                {i === 0 && <span className="ml-1 text-primary">*</span>}
              </span>
              <button
                onClick={() => props.removeInd(ind.id)}
                className="text-muted transition-colors hover:text-rose-500"
                aria-label="삭제"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <Textarea
              rows={2}
              maxLength={200}
              value={ind.text}
              onChange={(e) => props.setInd(ind.id, { text: e.target.value })}
              placeholder="예) 회의 전에 안건과 목적을 확인하고, 관련 자료를 미리 정리한다."
            />
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-muted">실행 주기</span>
              <Select
                value={ind.cycle}
                onChange={(e) => props.setInd(ind.id, { cycle: e.target.value })}
                className="h-8 w-28 py-1"
              >
                {cycles.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        ))}
      </div>
      <Button variant="soft" className="w-full" onClick={props.addInd}>
        <Plus className="h-4 w-4" /> 행동지표 추가
      </Button>
      <Field label="실천 예시 메모" hint="선택">
        <Textarea
          rows={2}
          maxLength={300}
          value={props.memo}
          onChange={(e) => props.setMemo(e.target.value)}
          placeholder="구체적인 상황이나 실천 예시를 자유롭게 작성해주세요."
        />
      </Field>
    </div>
  );
}

function StepSummary(props: {
  selected: string[];
  title: string;
  description: string;
  reason: string;
  startScore: number;
  targetScore: number;
  indicators: Indicator[];
}) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-ink">작성 내용을 확인해주세요</h3>
        <p className="mt-0.5 text-sm text-muted">검토 후 저장하면 목표가 등록됩니다.</p>
      </div>
      <SelectedChips selected={props.selected} />
      <Card className="space-y-3">
        <div>
          <p className="text-xs font-semibold text-muted">제목</p>
          <p className="text-[15px] font-semibold text-ink">{props.title}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted">설명</p>
          <p className="text-sm leading-relaxed text-ink">{props.description}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted">설정 이유</p>
          <p className="text-sm leading-relaxed text-ink">{props.reason}</p>
        </div>
        <div className="flex gap-2 text-xs text-muted">
          <span className="rounded-full bg-soft px-2.5 py-1">
            시작 {props.startScore}점
          </span>
          <span className="rounded-full bg-soft px-2.5 py-1">
            기대 {props.targetScore}점
          </span>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold text-muted">행동지표</p>
          <div className="space-y-1.5">
            {props.indicators.map((ind, i) => (
              <div key={ind.id} className="flex items-start gap-2 text-sm">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-[11px] font-bold text-primary">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1 text-ink">{ind.text}</span>
                <span className="shrink-0 text-[11px] text-muted">{ind.cycle}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 하단 탭바
// ─────────────────────────────────────────────────────────
function BottomNav({
  tab,
  setTab,
  onNewGoal,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  onNewGoal: () => void;
}) {
  const items: { key: Tab; label: string; icon: typeof Home }[] = [
    { key: "home", label: "홈", icon: Home },
    { key: "goals", label: "목표/지표", icon: Target },
    { key: "checkin", label: "체크인", icon: ClipboardCheck },
  ];
  return (
    <nav className="sticky bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-[480px] items-center justify-around px-2 py-1.5">
        {items.map((it) => {
          const Icon = it.icon;
          const active = tab === it.key;
          return (
            <button
              key={it.key}
              onClick={() => setTab(it.key)}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-[10px] py-1.5 text-[10px] font-medium transition-colors",
                active ? "text-primary" : "text-muted hover:text-ink",
              )}
            >
              <Icon className="h-5 w-5" />
              {it.label}
            </button>
          );
        })}
        <button
          onClick={() => setTab("home")}
          className="flex flex-1 flex-col items-center gap-0.5 rounded-[10px] py-1.5 text-[10px] font-medium text-muted hover:text-ink"
        >
          <Bell className="h-5 w-5" />
          알림
        </button>
        <button
          onClick={() => setTab("home")}
          className="flex flex-1 flex-col items-center gap-0.5 rounded-[10px] py-1.5 text-[10px] font-medium text-muted hover:text-ink"
        >
          <UserRound className="h-5 w-5" />
          마이
        </button>
      </div>
    </nav>
  );
}
