import {
  LayoutDashboard, Building2, CalendarCheck, Users, ShieldCheck, Star,
  Globe, Search, MapPin, ArrowRight, Check, Clock, BadgeCheck,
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

const CLINICS = [
  { n: "라인 성형외과", area: "서울 강남", cat: "성형외과", tag: ["안면윤곽", "눈·코"], rate: "4.9", cert: true },
  { n: "화이트 치과", area: "서울 청담", cat: "치과", tag: ["임플란트", "심미보철"], rate: "4.8", cert: true },
  { n: "뷰티끄 성형외과", area: "부산 서면", cat: "성형외과", tag: ["가슴", "리프팅"], rate: "4.7", cert: false },
  { n: "미소 치과", area: "서울 홍대", cat: "치과", tag: ["교정", "미백"], rate: "4.9", cert: true },
];

const SLOTS = ["10:00", "11:30", "14:00", "15:30", "17:00"];

const NAV = [
  { Ic: LayoutDashboard, l: "대시보드", on: true },
  { Ic: CalendarCheck, l: "예약 접수" },
  { Ic: Building2, l: "입점 병원" },
  { Ic: BadgeCheck, l: "발행 승인" },
  { Ic: Users, l: "회원 관리" },
  { Ic: ShieldCheck, l: "권한 설정" },
];

const BOOKINGS = [
  { u: "김○○", c: "라인 성형외과", d: "07/12 14:00", s: "확인 대기", warn: true },
  { u: "佐藤○○", c: "화이트 치과", d: "07/12 11:30", s: "예약 확정", warn: false },
  { u: "이○○", c: "미소 치과", d: "07/13 10:00", s: "예약 확정", warn: false },
  { u: "田中○○", c: "뷰티끄 성형외과", d: "07/13 15:30", s: "확인 대기", warn: true },
];

const APPROVALS = [
  { c: "라인 성형외과", t: "시술 정보 3건 수정 요청", s: "승인 대기" },
  { c: "미소 치과", t: "병원 소개 · 후기 2건", s: "승인 대기" },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. 사용자(환자) — 병원 탐색 (와이드) */}
      <Win label="사용자 화면 — 카테고리별 병원 탐색 · 한/일 다국어" url="clinic-global.app/ko/clinics">
        <div className="bg-bg">
          {/* 상단바 (언어 전환) */}
          <div className="flex items-center justify-between border-b border-line bg-white px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary text-[10px] font-black text-white">CG</span>
              <span className="text-[12px] font-bold text-ink">Clinic&nbsp;Global</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-muted" />
              <span className="rounded-[5px] bg-primary px-2 py-0.5 text-[9px] font-semibold text-white">한국어</span>
              <span className="rounded-[5px] border border-line px-2 py-0.5 text-[9px] font-medium text-muted">日本語</span>
            </div>
          </div>

          <div className="p-4">
            {/* 검색 · 카테고리 */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-1 min-w-[140px] items-center gap-2 rounded-[5px] border border-line bg-white px-2.5 py-1.5">
                <Search className="h-3.5 w-3.5 text-muted" />
                <span className="text-[10px] text-muted">병원 · 시술 검색</span>
              </div>
              <span className="rounded-[5px] bg-primary px-2.5 py-1.5 text-[10px] font-semibold text-white">성형외과</span>
              <span className="rounded-[5px] border border-line bg-white px-2.5 py-1.5 text-[10px] font-medium text-ink">치과</span>
              <span className="rounded-[5px] border border-line bg-white px-2.5 py-1.5 text-[10px] font-medium text-muted">지역 전체</span>
            </div>

            {/* 병원 카드 그리드 */}
            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {CLINICS.map((c) => (
                <div key={c.n} className="overflow-hidden rounded-[5px] border border-line bg-white">
                  <div className="relative h-14 bg-gradient-to-br from-primary/25 to-accent/20">
                    {c.cert && (
                      <span className="absolute right-1.5 top-1.5 flex items-center gap-0.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[7px] font-bold text-primary">
                        <BadgeCheck className="h-2.5 w-2.5" /> 인증
                      </span>
                    )}
                  </div>
                  <div className="p-2">
                    <div className="flex items-center justify-between">
                      <span className="rounded-[3px] bg-soft px-1.5 py-0.5 text-[7px] font-semibold text-accent">{c.cat}</span>
                      <span className="flex items-center gap-0.5 text-[8px] font-bold text-ink"><Star className="h-2.5 w-2.5 fill-primary text-primary" />{c.rate}</span>
                    </div>
                    <p className="mt-1 text-[10px] font-bold text-ink leading-tight">{c.n}</p>
                    <p className="mt-0.5 flex items-center gap-0.5 text-[8px] text-muted"><MapPin className="h-2.5 w-2.5" />{c.area}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {c.tag.map((t) => <span key={t} className="rounded-[3px] border border-line px-1 py-0.5 text-[7px] text-muted">{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full sm:grid-cols-2 gap-6">

        {/* 2. 병원 상세 + 예약 */}
        <Win label="병원 상세 — 시술 정보 · 후기 · 방문 예약 신청" url="clinic-global.app/ko/clinic/line">
          <div className="bg-bg p-4">
            <div className="rounded-[5px] border border-line bg-white p-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[12px] font-bold text-ink">라인 성형외과</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[9px] text-muted"><MapPin className="h-2.5 w-2.5" />서울 강남 · 안면윤곽 전문</p>
                </div>
                <span className="flex items-center gap-0.5 rounded-full bg-soft px-2 py-0.5 text-[9px] font-bold text-primary"><Star className="h-2.5 w-2.5 fill-primary text-primary" />4.9</span>
              </div>
              <div className="mt-2 flex gap-1.5 border-b border-line pb-2 text-[9px]">
                <span className="rounded-[5px] bg-primary px-2 py-0.5 font-semibold text-white">시술 정보</span>
                <span className="text-muted">병원 소개</span>
                <span className="text-muted">후기 128</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {["안면윤곽 3D 성형", "눈매교정 · 쌍꺼풀", "코 재수술"].map((s) => (
                  <div key={s} className="flex items-center justify-between text-[9px]">
                    <span className="flex items-center gap-1 text-ink"><Check className="h-2.5 w-2.5 text-accent" />{s}</span>
                    <span className="text-muted">상담 후 안내</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 예약 위젯 */}
            <div className="mt-2.5 rounded-[5px] border border-line bg-white p-3">
              <p className="flex items-center gap-1 text-[10px] font-bold text-ink"><CalendarCheck className="h-3 w-3 text-primary" />방문 상담 예약</p>
              <p className="mt-1.5 text-[8px] font-semibold text-muted">2026년 7월 12일 (토)</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {SLOTS.map((t, i) => (
                  <span key={t} className={`flex items-center gap-0.5 rounded-[5px] px-1.5 py-1 text-[8px] font-medium ${i === 2 ? "bg-primary text-white" : "border border-line bg-bg text-ink"}`}>
                    <Clock className="h-2.5 w-2.5" />{t}
                  </span>
                ))}
              </div>
              <button className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-[5px] bg-primary py-1.5 text-[10px] font-semibold text-white">
                14:00 예약 신청 <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </Win>

        {/* 3. 최고관리자 콘솔 */}
        <Win label="최고관리자 콘솔 — 예약 통합 관리 · 발행 승인" url="clinic-global.app/admin">
          <div className="flex">
            <aside className="hidden sm:flex w-[104px] shrink-0 flex-col gap-1 bg-ink px-2.5 py-3">
              <div className="mb-1.5 flex items-center gap-1 px-1">
                <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-primary text-[8px] font-black text-white">CG</span>
                <span className="text-[9px] font-bold text-white">관리자</span>
              </div>
              {NAV.map((m) => (
                <div key={m.l} className={`flex items-center gap-1.5 rounded-[5px] px-1.5 py-1 text-[9px] ${m.on ? "bg-white/12 font-semibold text-white" : "text-white/55"}`}>
                  <m.Ic className="h-3 w-3" /> {m.l}
                </div>
              ))}
            </aside>

            <div className="flex-1 min-w-0 bg-bg p-3">
              <div className="grid grid-cols-3 gap-1.5">
                {[{ k: "오늘 예약", v: "37" }, { k: "승인 대기", v: "5" }, { k: "입점 병원", v: "42" }].map((s) => (
                  <div key={s.k} className="rounded-[5px] border border-line bg-white p-1.5">
                    <p className="text-[8px] text-muted">{s.k}</p>
                    <p className="text-[13px] font-extrabold text-ink tabular-nums leading-tight">{s.v}</p>
                  </div>
                ))}
              </div>

              <p className="mt-2.5 text-[9px] font-bold text-ink">전체 예약 접수</p>
              <div className="mt-1 overflow-hidden rounded-[5px] border border-line">
                {BOOKINGS.map((b) => (
                  <div key={b.u + b.d} className="flex items-center justify-between border-b border-line bg-white px-2 py-1 text-[8px] last:border-0">
                    <span className="font-medium text-ink">{b.u}</span>
                    <span className="text-muted truncate px-1">{b.c}</span>
                    <span className="tabular-nums text-muted">{b.d}</span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-semibold ${b.warn ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{b.s}</span>
                  </div>
                ))}
              </div>

              <p className="mt-2.5 text-[9px] font-bold text-ink">병원 정보 발행 승인</p>
              <div className="mt-1 space-y-1">
                {APPROVALS.map((a) => (
                  <div key={a.c} className="flex items-center justify-between rounded-[5px] border border-line bg-white px-2 py-1.5">
                    <div className="min-w-0">
                      <p className="text-[9px] font-semibold text-ink truncate">{a.c}</p>
                      <p className="text-[8px] text-muted truncate">{a.t}</p>
                    </div>
                    <span className="ml-1.5 shrink-0 rounded-[5px] bg-primary px-2 py-0.5 text-[8px] font-semibold text-white">승인</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Win>
      </div>
    </div>
  );
}
