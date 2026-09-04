import {
  MapPin, Camera, PenLine, Check, X, FileText, Download, Clock,
  CalendarDays, ShieldCheck, Building2, ChevronRight, Search, Smartphone,
} from "lucide-react";

function Win({ label, url, children }: { label: string; url: string; children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-md">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-2 flex-1 truncate rounded-[5px] bg-bg px-2.5 py-0.5 text-[10px] text-muted">{url}</span>
        </div>
        <div className="bg-bg">{children}</div>
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

function Phone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[290px]">
      <div className="overflow-hidden rounded-[22px] border-[7px] border-ink bg-ink shadow-lg">
        <div className="flex items-center justify-center bg-ink py-1">
          <span className="h-1 w-14 rounded-full bg-white/25" />
        </div>
        <div className="bg-bg">{children}</div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-muted">
        <Smartphone className="h-3.5 w-3.5" /> {label}
      </p>
    </div>
  );
}

const KPI = [
  { k: "오늘 방문", v: "7", s: "배정 완료" },
  { k: "작성 중", v: "3", s: "현장 진행" },
  { k: "승인 대기", v: "5", s: "확인 필요" },
  { k: "이번 달 완료", v: "48", s: "PDF 보관" },
];

const TODAY = [
  { t: "09:00", n: "대성기계 수원공장", w: "김현우", st: "완료", c: "done" },
  { t: "11:00", n: "한빛산업 화성2공장", w: "박지훈", st: "작성 중", c: "ing" },
  { t: "13:30", n: "성진테크 안산사업장", w: "김현우", st: "승인 대기", c: "wait" },
  { t: "15:00", n: "동방정밀 평택공장", w: "이서연", st: "예정", c: "todo" },
];

const CHIP: Record<string, string> = {
  done: "bg-primary/12 text-primary",
  ing: "bg-accent/15 text-accent",
  wait: "bg-soft text-ink",
  todo: "border border-line text-muted",
};

const FIELDS = [
  { k: "사업장명", v: "한빛산업 화성2공장", auto: true },
  { k: "소재지", v: "경기 화성시 향남읍 발안로 88", auto: true },
  { k: "담당자", v: "정민수 안전관리자", auto: true },
  { k: "점검 구분", v: "정기진단", chip: true },
];

const CHECKS = [
  { k: "기계·기구 방호조치", v: "적합" },
  { k: "전기 설비 접지 상태", v: "부적합" },
  { k: "위험물 보관 구역", v: "적합" },
];

export function SafetyInspectionScreens() {
  return (
    <div className="flex flex-col items-center gap-10">

      {/* 1. 관리자 대시보드 */}
      <Win label="관리자 대시보드 — 오늘 일정과 승인 대기를 한 화면에서" url="safety-erp.co.kr/dashboard">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-[15px] font-bold text-ink">오늘의 점검 현황</h4>
              <p className="mt-0.5 text-[10px] text-muted">2026년 8월 27일 목요일</p>
            </div>
            <span className="flex items-center gap-1 rounded-[5px] bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">
              <CalendarDays className="h-3 w-3" /> 일정 배정
            </span>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2.5">
            {KPI.map((s) => (
              <div key={s.k} className="rounded-[5px] border border-line bg-surface p-3">
                <p className="text-[9px] text-muted">{s.k}</p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none text-ink tabular-nums">{s.v}</p>
                <p className="mt-1 text-[9px] text-muted">{s.s}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 overflow-hidden rounded-[5px] border border-line">
            <div className="grid grid-cols-[52px_1fr_70px_78px] gap-2 border-b border-line bg-soft px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-muted">
              <span>시간</span><span>사업장</span><span>담당</span><span className="text-right">상태</span>
            </div>
            {TODAY.map((r) => (
              <div key={r.n} className="grid grid-cols-[52px_1fr_70px_78px] items-center gap-2 border-b border-line px-3 py-2.5 last:border-0">
                <span className="text-[11px] font-semibold text-ink tabular-nums">{r.t}</span>
                <span className="flex items-center gap-1.5 truncate text-[11px] text-ink">
                  <Building2 className="h-3 w-3 shrink-0 text-muted" /> {r.n}
                </span>
                <span className="text-[11px] text-muted">{r.w}</span>
                <span className="text-right">
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${CHIP[r.c]}`}>{r.st}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Win>

      {/* 2. 모바일 + 승인 */}
      <div className="grid w-full items-start gap-8 lg:grid-cols-[290px_1fr] lg:justify-items-center">

        <Phone label="현장 직원 — 방문지에서 작성">
          <div className="p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-ink">정기진단 보고서</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[8px] font-semibold text-accent">임시저장됨</span>
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 rounded-[5px] bg-primary/10 px-2.5 py-1.5">
              <MapPin className="h-3 w-3 shrink-0 text-primary" />
              <span className="text-[9px] font-semibold text-primary">현장 확인됨 · 사업장 반경 62m</span>
            </div>

            <div className="mt-3 space-y-2">
              {FIELDS.map((f) => (
                <div key={f.k} className="border-b border-line pb-1.5">
                  <p className="flex items-center gap-1 text-[8px] uppercase tracking-wider text-muted">
                    {f.k}
                    {f.auto && <span className="rounded-sm bg-soft px-1 text-[7px] font-semibold text-accent">자동</span>}
                  </p>
                  {f.chip ? (
                    <span className="mt-0.5 inline-block rounded-[5px] bg-primary px-2 py-0.5 text-[10px] font-semibold text-white">{f.v}</span>
                  ) : (
                    <p className="mt-0.5 text-[10px] font-medium text-ink">{f.v}</p>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-3 text-[8px] font-semibold uppercase tracking-wider text-muted">점검 항목</p>
            <div className="mt-1.5 space-y-1.5">
              {CHECKS.map((c) => (
                <div key={c.k} className="flex items-center justify-between rounded-[5px] border border-line px-2 py-1.5">
                  <span className="text-[9px] text-ink">{c.k}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${c.v === "적합" ? "bg-primary/12 text-primary" : "bg-accent/15 text-accent"}`}>{c.v}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[0, 1].map((i) => (
                <div key={i} className="grid aspect-square place-items-center rounded-[5px] bg-gradient-to-br from-soft to-line">
                  <Camera className="h-3.5 w-3.5 text-muted" />
                </div>
              ))}
              <div className="grid aspect-square place-items-center rounded-[5px] border border-dashed border-line">
                <span className="text-[14px] font-light text-muted">+</span>
              </div>
            </div>

            <div className="mt-3 rounded-[5px] border border-line bg-surface p-2">
              <p className="flex items-center gap-1 text-[8px] uppercase tracking-wider text-muted">
                <PenLine className="h-2.5 w-2.5" /> 고객사 담당자 서명
              </p>
              <svg viewBox="0 0 200 44" className="mt-1 h-9 w-full">
                <path d="M12 32 C30 8, 42 38, 58 20 S86 6, 100 28 S128 40, 146 16 S176 10, 190 26"
                  fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="text-ink" />
              </svg>
            </div>

            <button className="mt-3 w-full rounded-[5px] bg-primary py-2 text-[11px] font-semibold text-white">
              작성 완료 · 승인 요청
            </button>
          </div>
        </Phone>

        <div className="w-full space-y-6">
          <Win label="승인 워크플로 — 확인 후 승인 또는 반려" url="safety-erp.co.kr/reports/approval">
            <div className="p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary/15 text-primary"><ShieldCheck className="h-4 w-4" /></span>
                <div className="flex-1">
                  <p className="text-[12px] font-bold text-ink">한빛산업 화성2공장 · 정기진단</p>
                  <p className="text-[9px] text-muted">작성 박지훈 · 08-27 11:42 · 현장 확인됨</p>
                </div>
                <span className="rounded-full bg-soft px-2 py-0.5 text-[9px] font-semibold text-ink">승인 대기</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { k: "점검 항목", v: "24 / 24" },
                  { k: "부적합", v: "1건" },
                  { k: "첨부 사진", v: "6장" },
                ].map((s) => (
                  <div key={s.k} className="rounded-[5px] bg-soft px-2.5 py-2">
                    <p className="text-[8px] text-muted">{s.k}</p>
                    <p className="mt-0.5 text-[13px] font-bold text-ink tabular-nums">{s.v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1 rounded-[5px] bg-primary py-2 text-[10px] font-semibold text-white">
                  <Check className="h-3 w-3" /> 승인
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded-[5px] border border-line py-2 text-[10px] font-semibold text-muted">
                  <X className="h-3 w-3" /> 반려
                </button>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
                {[
                  { t: "작성 시작", d: "08-27 11:05", on: true },
                  { t: "현장 서명 완료", d: "08-27 11:38", on: true },
                  { t: "관리자 승인", d: "대기 중", on: false },
                  { t: "PDF 자동 생성", d: "승인 시 실행", on: false },
                ].map((s) => (
                  <div key={s.t} className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${s.on ? "bg-primary" : "bg-line"}`} />
                    <span className={`flex-1 text-[9px] ${s.on ? "font-semibold text-ink" : "text-muted"}`}>{s.t}</span>
                    <span className="text-[9px] text-muted tabular-nums">{s.d}</span>
                  </div>
                ))}
              </div>
            </div>
          </Win>

          <Win label="보고서 보관함 — 서식 그대로의 PDF" url="safety-erp.co.kr/documents">
            <div className="p-4">
              <div className="flex items-center gap-2 rounded-[5px] border border-line px-2.5 py-1.5">
                <Search className="h-3 w-3 text-muted" />
                <span className="text-[9px] text-muted">고객사 · 사업장 · 기간 · 상태로 검색</span>
              </div>
              {[
                { n: "대성기계 수원공장", t: "정기진단", d: "2026-08-27" },
                { n: "성진테크 안산사업장", t: "위험성평가", d: "2026-08-26" },
                { n: "동방정밀 평택공장", t: "정기진단", d: "2026-08-25" },
              ].map((r) => (
                <div key={r.n} className="flex items-center gap-2.5 border-b border-line py-2.5 last:border-0">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-soft text-accent"><FileText className="h-3.5 w-3.5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-ink">{r.n}</p>
                    <p className="text-[9px] text-muted">{r.t} · {r.d} · 승인 완료</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-[5px] border border-line px-2 py-1 text-[9px] font-semibold text-ink">
                    <Download className="h-2.5 w-2.5" /> PDF
                  </span>
                  <ChevronRight className="h-3 w-3 shrink-0 text-muted" />
                </div>
              ))}
              <p className="mt-2 flex items-center gap-1 text-[9px] text-muted">
                <Clock className="h-2.5 w-2.5" /> 승인 즉시 서식 그대로 PDF가 생성되어 보관됩니다
              </p>
            </div>
          </Win>
        </div>
      </div>
    </div>
  );
}
