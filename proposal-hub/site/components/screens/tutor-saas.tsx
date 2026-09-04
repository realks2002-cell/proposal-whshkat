import {
  GraduationCap, CalendarDays, Sparkles, ArrowRight, Check, Clock,
  Pencil, Save, Star, BookOpen, CreditCard, Bell, FileText,
} from "lucide-react";

function Win({ label, url, children }: { label: string; url: string; children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[8px] border border-line bg-white shadow-md">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">{url}</span>
        </div>
        {children}
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

const STUDENTS = [
  { n: "김서연", g: "고2 · 수학", last: "07/01 미적분 II", score: "92", pay: "완납" },
  { n: "이준호", g: "중3 · 수학", last: "06/30 이차함수", score: "88", pay: "미납" },
  { n: "박민지", g: "고1 · 수학", last: "07/01 삼각함수", score: "95", pay: "완납" },
  { n: "정하윤", g: "중2 · 수학", last: "06/29 일차방정식", score: "84", pay: "완납" },
];

const CAL = ["월", "화", "수", "목", "금", "토", "일"];
const CAL_ON = [1, 3, 4, 6];

const ADAPTERS = [
  { k: "Lesson", on: false },
  { k: "Weekly", on: true },
  { k: "Monthly", on: false },
  { k: "Deep", on: false },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 공개 브랜드 사이트 + CMS 편집 (와이드) */}
      <Win label="공개 브랜드 사이트 + CMS — 코드 없이 편집, 저장 즉시 반영" url="axiommathlab.kr/admin/site">
        <div className="flex flex-col lg:flex-row">
          {/* 좌: 공개 사이트 프리뷰 */}
          <div className="flex-1 min-w-0 bg-bg">
            <div className="flex items-center justify-between border-b border-line bg-white px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary text-white"><GraduationCap className="h-3.5 w-3.5" /></span>
                <span className="text-[12px] font-bold text-ink">Axiom Math Lab</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-medium text-muted">
                <span>수업안내</span><span>튜터소개</span><span>후기</span>
                <span className="rounded-[5px] bg-primary px-2 py-0.5 text-white">상담신청</span>
              </div>
            </div>
            <div className="p-4">
              {/* 모집 D-day 배너 */}
              <div className="flex items-center justify-between rounded-[5px] bg-gradient-to-r from-primary to-accent px-3 py-2 text-white">
                <span className="text-[10px] font-bold">2학기 정규반 모집</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold tabular-nums">D-9</span>
              </div>
              {/* 히어로 */}
              <div className="mt-3 rounded-[5px] border border-line bg-white p-3">
                <p className="text-[13px] font-extrabold leading-tight text-ink">한 명을 위한<br />수학, 데이터로 관리합니다</p>
                <p className="mt-1.5 text-[9px] text-muted leading-relaxed">수업 기록 · 성적 · AI 리포트로 학습을 눈에 보이게.</p>
                <button className="mt-2.5 flex items-center gap-1 rounded-[5px] bg-primary px-3 py-1.5 text-[9px] font-semibold text-white">무료 상담 신청 <ArrowRight className="h-3 w-3" /></button>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[{ k: "누적 원생", v: "180+" }, { k: "평균 상승", v: "1.4등급" }, { k: "재등록률", v: "94%" }].map((s) => (
                  <div key={s.k} className="rounded-[5px] border border-line bg-white p-2 text-center">
                    <p className="text-[12px] font-extrabold text-ink tabular-nums leading-none">{s.v}</p>
                    <p className="mt-1 text-[7px] text-muted">{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 우: CMS 편집 패널 */}
          <div className="w-full lg:w-[220px] shrink-0 border-t lg:border-t-0 lg:border-l border-line bg-soft/50 p-3.5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold text-ink"><Pencil className="h-3 w-3 text-primary" /> 콘텐츠 편집</p>
            <div className="mt-2.5 space-y-2">
              <div>
                <p className="text-[8px] font-medium text-muted">히어로 제목</p>
                <div className="mt-1 rounded-[5px] border border-primary bg-white px-2 py-1.5 text-[9px] text-ink">한 명을 위한 수학, 데이터로…</div>
              </div>
              <div>
                <p className="text-[8px] font-medium text-muted">모집 배너 · D-day</p>
                <div className="mt-1 flex gap-1.5">
                  <div className="flex-1 rounded-[5px] border border-line bg-white px-2 py-1.5 text-[9px] text-ink">2학기 정규반 모집</div>
                  <div className="w-10 rounded-[5px] border border-line bg-white px-2 py-1.5 text-center text-[9px] font-bold text-primary tabular-nums">9</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-[5px] bg-emerald-50 px-2 py-1.5 text-[8px] font-semibold text-emerald-700">
                <Check className="h-3 w-3" /> 저장됨 · 사이트 즉시 반영
              </div>
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-[5px] bg-primary py-1.5 text-[9px] font-semibold text-white">
              <Save className="h-3 w-3" /> 변경사항 저장
            </button>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full lg:grid-cols-2 gap-6">

        {/* 2. 학생관리 CRM */}
        <Win label="학생관리 CRM — 수업기록 · 성적 · 결제 상태" url="axiommathlab.kr/admin/students">
          <div className="bg-bg p-4">
            {/* KPI + 캘린더 */}
            <div className="flex gap-2.5">
              <div className="flex flex-1 flex-col justify-between rounded-[5px] border border-line bg-white p-2.5">
                <p className="text-[8px] text-muted">이번 주 수업</p>
                <p className="text-[16px] font-extrabold text-ink tabular-nums leading-none">18</p>
                <p className="mt-1 flex items-center gap-1 text-[7px] text-emerald-700"><CreditCard className="h-2.5 w-2.5" /> 완납 15 · 미납 3</p>
              </div>
              <div className="rounded-[5px] border border-line bg-white p-2.5">
                <p className="flex items-center gap-1 text-[8px] font-semibold text-ink"><CalendarDays className="h-3 w-3 text-primary" /> 7월 3주차</p>
                <div className="mt-1.5 flex gap-1">
                  {CAL.map((d, i) => (
                    <div key={d} className="flex flex-col items-center gap-0.5">
                      <span className="text-[6px] text-muted">{d}</span>
                      <span className={`grid h-4 w-4 place-items-center rounded-[3px] text-[7px] font-semibold ${CAL_ON.includes(i) ? "bg-primary text-white" : "bg-soft text-muted"}`}>{15 + i}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 학생 목록 */}
            <p className="mt-3 flex items-center gap-1 text-[9px] font-bold text-ink"><GraduationCap className="h-3 w-3 text-primary" /> 학생 목록</p>
            <div className="mt-1 overflow-hidden rounded-[5px] border border-line">
              <div className="flex items-center gap-2 border-b border-line bg-soft px-2 py-1 text-[7px] font-semibold text-muted">
                <span className="w-12">학생</span><span className="flex-1">최근 수업</span><span className="w-7 text-center">성적</span><span className="w-9 text-center">결제</span>
              </div>
              {STUDENTS.map((s) => (
                <div key={s.n} className="flex items-center gap-2 border-b border-line bg-white px-2 py-1.5 text-[8px] last:border-0">
                  <div className="w-12">
                    <p className="font-semibold text-ink leading-tight">{s.n}</p>
                    <p className="text-[6px] text-muted">{s.g}</p>
                  </div>
                  <span className="flex flex-1 items-center gap-1 text-muted"><BookOpen className="h-2.5 w-2.5" />{s.last}</span>
                  <span className="w-7 text-center font-bold text-ink tabular-nums">{s.score}</span>
                  <span className={`w-9 text-center`}>
                    <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold ${s.pay === "완납" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{s.pay}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[7px] text-muted"><Bell className="h-2.5 w-2.5 text-accent" /> 미납 3건 · Solapi 알림톡 청구 문자 예약됨</p>
          </div>
        </Win>

        {/* 3. AI 리포트 승인 화면 */}
        <Win label="AI 4단 리포트 — 자동 초안 · '참고용' · 선생님 승인 후 발송" url="axiommathlab.kr/admin/reports">
          <div className="bg-bg p-4">
            {/* 모델 어댑터 뱃지 */}
            <div className="flex items-center gap-1.5">
              <span className="flex items-center gap-1 text-[8px] font-bold text-ink"><Sparkles className="h-3 w-3 text-primary" /> 모델 어댑터</span>
              <div className="flex flex-1 flex-wrap gap-1">
                {ADAPTERS.map((a) => (
                  <span key={a.k} className={`rounded-[4px] px-1.5 py-0.5 text-[7px] font-semibold ${a.on ? "bg-primary text-white" : "border border-line bg-white text-muted"}`}>{a.k}</span>
                ))}
              </div>
            </div>

            {/* 리포트 초안 카드 */}
            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="flex items-center gap-1 text-[10px] font-bold text-ink"><FileText className="h-3 w-3 text-primary" /> 김서연 · 주간 리포트</p>
                  <p className="mt-0.5 text-[7px] text-muted">2026.06.29 – 07.05 · Weekly 모델 생성</p>
                </div>
                <span className="rounded-full bg-amber-50 px-1.5 py-0.5 text-[7px] font-bold text-amber-700">참고용</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {[
                  "미적분 II 단원 3회 진행, 극한·연속 개념 이해도 상승",
                  "오답노트 정답률 72% → 88%로 개선, 계산 실수 감소",
                  "다음 주 미분 응용 심화 · 모의고사 2회 예정",
                ].map((t) => (
                  <p key={t} className="flex gap-1.5 text-[8px] leading-relaxed text-ink"><Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-accent" />{t}</p>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1 rounded-[5px] bg-soft px-2 py-1 text-[7px] text-muted">
                <Clock className="h-2.5 w-2.5" /> 초안입니다 · 내용은 선생님 검토·수정 후 확정됩니다
              </div>
            </div>

            {/* 승인 버튼 */}
            <div className="mt-2.5 flex gap-2">
              <button className="rounded-[5px] border border-line bg-white px-3 py-1.5 text-[9px] font-semibold text-ink">수정</button>
              <button className="flex flex-1 items-center justify-center gap-1 rounded-[5px] bg-primary py-1.5 text-[9px] font-semibold text-white">
                <Check className="h-3 w-3" /> 선생님 승인 후 발송
              </button>
            </div>
          </div>
        </Win>
      </div>
    </div>
  );
}
