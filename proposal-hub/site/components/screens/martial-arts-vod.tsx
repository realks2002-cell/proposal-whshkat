import {
  PlayCircle, Play, Lock, Check, ArrowRight, ShieldCheck, Globe,
  CreditCard, Users, ShoppingBag, Languages, Star,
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

const CURRICULUM = [
  { n: "01", t: "Fundamentals · 기본기", d: "가드 · 스탠스 · 낙법", free: true, on: true },
  { n: "02", t: "Guard & Passing · 가드", d: "클로즈드 · 오픈 가드 패스", free: false, on: false },
  { n: "03", t: "Sweeps · 스윕", d: "시저 · 힙범프 · 플라워", free: false, on: false },
  { n: "04", t: "Submissions · 서브미션", d: "암바 · 트라이앵글 · 초크", free: false, on: false },
  { n: "05", t: "Advanced · 심화", d: "베림보로 · 레그록 시스템", free: false, on: false },
  { n: "06", t: "Sparring · 실전 스파링", d: "라이브 롤링 · 대회 준비", free: false, on: false },
];

const PLANS = [
  { k: "1개월 기간권", price: "39,000", per: "/ 30일", sub: "전 단계 열람 · 언제든 시작", best: false },
  { k: "1년 기간권", price: "390,000", per: "/ 365일", sub: "2개월분 무료 · 수동 연장", best: true },
];

const MEMBERS = [
  { n: "김도현 · Kim", grade: "Premium", lang: "KO", pass: "1년권" },
  { n: "Sarah Lopez", grade: "Basic", lang: "EN", pass: "1개월권" },
  { n: "이수민 · Lee", grade: "Premium", lang: "KO", pass: "1년권" },
];

const ORDERS = [
  { id: "#10482", item: "주짓수 기도복 A2", pay: "PayPal", status: "배송중" },
  { id: "#10481", item: "1년 기간권", pay: "토스페이", status: "결제완료" },
  { id: "#10480", item: "래시가드 · 블랙 L", pay: "카드", status: "배송완료" },
];

const CMS_TABS = [
  { k: "영상 패키지", on: true },
  { k: "상품", on: false },
  { k: "게시글", on: false },
];

export function AppScreens() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* 1. VOD 교육 상세 (와이드) */}
      <Win label="VOD 교육 상세 — Vimeo Pro 보안 영상 · 4~6단계 커리큘럼 · 기간권 구매" url="martialarts.app/course/bjj-master">
        <div className="flex flex-col lg:flex-row">
          {/* 좌: Vimeo 플레이어 + 정보 */}
          <div className="flex-1 min-w-0 bg-bg">
            <div className="flex items-center justify-between border-b border-line bg-white px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-primary text-white"><PlayCircle className="h-3.5 w-3.5" /></span>
                <span className="text-[12px] font-bold text-ink">BJJ Master Course</span>
              </div>
              {/* 국/영문 토글 */}
              <div className="flex items-center gap-1 rounded-full border border-line bg-white p-0.5 text-[8px] font-bold">
                <span className="rounded-full bg-primary px-2 py-0.5 text-white">KO</span>
                <span className="px-2 py-0.5 text-muted">EN</span>
              </div>
            </div>
            <div className="p-4">
              {/* Vimeo 플레이어 영역 */}
              <div className="relative aspect-video overflow-hidden rounded-[6px] bg-gradient-to-br from-[#273F4F] to-primary">
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-primary shadow-lg"><Play className="h-5 w-5 translate-x-0.5" /></span>
                </div>
                <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[8px] font-semibold text-white backdrop-blur-sm">
                  <ShieldCheck className="h-2.5 w-2.5" /> Vimeo Pro · 도메인 제한
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2">
                  <div className="h-1 flex-1 rounded-full bg-white/30"><div className="h-full w-1/3 rounded-full bg-accent" /></div>
                  <span className="text-[7px] font-medium text-white tabular-nums">08:24 / 24:10</span>
                </div>
              </div>
              <p className="mt-3 text-[13px] font-extrabold leading-tight text-ink">01 · Fundamentals — 기본기</p>
              <p className="mt-1 flex items-center gap-1 text-[9px] text-muted"><Lock className="h-2.5 w-2.5" /> 무단 다운로드 방지 · 등록 도메인에서만 재생</p>
            </div>
          </div>

          {/* 우: 커리큘럼 + 기간권 구매 */}
          <div className="w-full lg:w-[240px] shrink-0 border-t lg:border-t-0 lg:border-l border-line bg-soft/50 p-3.5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold text-ink"><PlayCircle className="h-3 w-3 text-primary" /> 커리큘럼 · 6단계 패키지</p>
            <div className="mt-2.5 space-y-1.5">
              {CURRICULUM.map((c) => (
                <div key={c.n} className={`flex items-center gap-2 rounded-[5px] border px-2 py-1.5 ${c.on ? "border-primary bg-white" : "border-line bg-white/60"}`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[4px] text-[8px] font-bold ${c.on ? "bg-primary text-white" : "bg-soft text-muted"}`}>{c.n}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[9px] font-semibold text-ink leading-tight">{c.t}</p>
                    <p className="truncate text-[7px] text-muted">{c.d}</p>
                  </div>
                  {c.free
                    ? <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[6px] font-bold text-emerald-700">무료</span>
                    : <Lock className="h-2.5 w-2.5 shrink-0 text-muted" />}
                </div>
              ))}
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-[5px] bg-primary py-2 text-[9px] font-semibold text-white">
              기간권 구매 <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </Win>

      {/* 하단 2컷 */}
      <div className="grid w-full lg:grid-cols-2 gap-6">

        {/* 2. 기간권 · 결제 */}
        <Win label="기간권 · 결제 — 요금제 선택 · 국내 PG / PayPal 이중 결제" url="martialarts.app/checkout">
          <div className="bg-bg p-4">
            <p className="flex items-center gap-1 text-[10px] font-bold text-ink"><CreditCard className="h-3 w-3 text-primary" /> 기간권 선택</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {PLANS.map((p) => (
                <div key={p.k} className={`relative rounded-[6px] border p-2.5 ${p.best ? "border-primary bg-primary/5" : "border-line bg-white"}`}>
                  {p.best && <span className="absolute -top-1.5 right-2 rounded-full bg-accent px-1.5 py-0.5 text-[6px] font-bold text-white">인기</span>}
                  <p className="text-[8px] font-semibold text-muted">{p.k}</p>
                  <p className="mt-1 text-[15px] font-extrabold text-ink tabular-nums leading-none">₩{p.price}</p>
                  <p className="mt-0.5 text-[7px] text-muted">{p.per}</p>
                  <p className="mt-1.5 flex items-start gap-1 text-[7px] text-ink"><Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-accent" />{p.sub}</p>
                </div>
              ))}
            </div>

            <p className="mt-3 flex items-center gap-1 text-[10px] font-bold text-ink"><Globe className="h-3 w-3 text-primary" /> 결제 수단</p>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between rounded-[5px] border border-primary bg-white px-2.5 py-2">
                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-ink"><CreditCard className="h-3 w-3 text-primary" /> 국내 PG · 카드 / 계좌이체</span>
                <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-primary text-white"><Check className="h-2.5 w-2.5" /></span>
              </div>
              <div className="flex items-center justify-between rounded-[5px] border border-line bg-white px-2.5 py-2">
                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-ink"><Globe className="h-3 w-3 text-muted" /> PayPal · 해외결제</span>
                <span className="h-3.5 w-3.5 rounded-full border border-line" />
              </div>
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-[5px] bg-primary py-2 text-[9px] font-semibold text-white">
              ₩390,000 결제하기 <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </Win>

        {/* 3. 통합 관리자 */}
        <Win label="통합 관리자 — 회원·주문 · 다국어 콘텐츠 관리 · 주문상태" url="martialarts.app/admin">
          <div className="bg-bg p-4">
            {/* CMS 탭 */}
            <div className="flex items-center gap-1.5">
              <span className="flex items-center gap-1 text-[8px] font-bold text-ink"><Languages className="h-3 w-3 text-primary" /> 다국어 콘텐츠</span>
              <div className="flex flex-1 flex-wrap gap-1">
                {CMS_TABS.map((t) => (
                  <span key={t.k} className={`rounded-[4px] px-1.5 py-0.5 text-[7px] font-semibold ${t.on ? "bg-primary text-white" : "border border-line bg-white text-muted"}`}>{t.k}</span>
                ))}
                <span className="ml-auto flex items-center gap-1 rounded-[4px] border border-line bg-white px-1.5 py-0.5 text-[7px] font-semibold text-muted">KO · EN</span>
              </div>
            </div>

            {/* 회원 목록 */}
            <p className="mt-3 flex items-center gap-1 text-[9px] font-bold text-ink"><Users className="h-3 w-3 text-primary" /> 회원</p>
            <div className="mt-1 overflow-hidden rounded-[5px] border border-line">
              {MEMBERS.map((m) => (
                <div key={m.n} className="flex items-center gap-2 border-b border-line bg-white px-2 py-1.5 text-[8px] last:border-0">
                  <span className="flex-1 truncate font-semibold text-ink">{m.n}</span>
                  <span className="rounded-full bg-soft px-1.5 py-0.5 text-[6px] font-bold text-muted">{m.lang}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold ${m.grade === "Premium" ? "bg-primary/10 text-primary" : "bg-soft text-muted"}`}>{m.grade}</span>
                  <span className="w-10 text-right text-[7px] text-muted">{m.pass}</span>
                </div>
              ))}
            </div>

            {/* 주문 목록 */}
            <p className="mt-3 flex items-center gap-1 text-[9px] font-bold text-ink"><ShoppingBag className="h-3 w-3 text-primary" /> 주문</p>
            <div className="mt-1 overflow-hidden rounded-[5px] border border-line">
              {ORDERS.map((o) => (
                <div key={o.id} className="flex items-center gap-2 border-b border-line bg-white px-2 py-1.5 text-[8px] last:border-0">
                  <span className="w-11 shrink-0 font-mono text-[7px] text-muted">{o.id}</span>
                  <span className="flex-1 truncate text-ink">{o.item}</span>
                  <span className="text-[7px] text-muted">{o.pay}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold ${
                    o.status === "배송중" ? "bg-amber-50 text-amber-700"
                    : o.status === "결제완료" ? "bg-primary/10 text-primary"
                    : "bg-emerald-50 text-emerald-700"}`}>{o.status}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[7px] text-muted"><Star className="h-2.5 w-2.5 text-accent" /> 리뷰 · Q&A · 매출까지 한 화면에서 통합 운영</p>
          </div>
        </Win>
      </div>
    </div>
  );
}
