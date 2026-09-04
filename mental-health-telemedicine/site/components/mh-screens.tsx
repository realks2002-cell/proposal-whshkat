import { Search, Star, Clock, ChevronRight, LayoutDashboard, Users, CreditCard, FileBarChart, Percent, Gauge, Repeat } from "lucide-react";

const DOCTORS = [
  { name: "김O진 원장", tag: "우울 · 불안", rating: "4.9", reviews: "112", time: "오늘 19:00~", price: "45,000원" },
  { name: "이O수 원장", tag: "공황 · 스트레스", rating: "4.8", reviews: "87", time: "내일 10:30~", price: "40,000원" },
  { name: "박O영 원장", tag: "번아웃 · 수면", rating: "5.0", reviews: "64", time: "오늘 21:00~", price: "50,000원" },
];

const KPI = [
  { icon: Percent, label: "예약 완결률", value: "92%" },
  { icon: Gauge, label: "정시 연결률", value: "97%" },
  { icon: Repeat, label: "재진 전환율", value: "38%" },
];

const CONSULT_ROWS = [
  { patient: "이용자 A", doctor: "김O진", type: "초진", status: "상담중", min: "18/30분" },
  { patient: "이용자 B", doctor: "박O영", type: "재진", status: "완료", min: "15/15분" },
  { patient: "이용자 C", doctor: "이O수", type: "재진", status: "대기", min: "-" },
  { patient: "이용자 D", doctor: "김O진", type: "초진", status: "완료", min: "29/30분" },
];

function PhoneFrame() {
  return (
    <div className="mx-auto w-[172px] shrink-0 sm:w-[344px] sm:scale-100">
      <div className="w-[344px] origin-top-left scale-50 sm:scale-100">
        <div className="h-[688px] w-[344px] rounded-[28px] border border-line bg-surface shadow-sm overflow-hidden flex flex-col">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <span className="h-2.5 w-16 rounded-full bg-line/70" />
          </div>
          {/* header */}
          <div className="px-5 pt-2 pb-3">
            <p className="text-[12px] text-muted">정신과 상담 · 의사 찾기</p>
            <h4 className="mt-1 text-[17px] font-bold text-ink">지금 상담 가능한 의사</h4>
            <div className="mt-3 flex items-center gap-2 rounded-[5px] border border-line bg-soft px-3 py-2">
              <Search className="h-4 w-4 text-muted" />
              <span className="text-[12px] text-muted">진료 분야 · 상담 가능 시간 검색</span>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              {["전체", "초진", "재진", "오늘 가능"].map((f, i) => (
                <span key={f} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${i === 0 ? "bg-primary text-white" : "border border-line text-muted"}`}>{f}</span>
              ))}
            </div>
          </div>
          {/* list */}
          <div className="flex-1 min-h-0 space-y-2 overflow-hidden px-5">
            {DOCTORS.map((d) => (
              <div key={d.name} className="rounded-[5px] border border-line bg-bg p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold text-ink">{d.name}</p>
                  <ChevronRight className="h-3.5 w-3.5 text-muted" />
                </div>
                <p className="mt-0.5 text-[11px] text-accent font-semibold">{d.tag}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
                  <span className="flex items-center gap-1"><Star className="h-3 w-3 text-primary" />{d.rating} ({d.reviews})</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{d.time}</span>
                </div>
                <p className="mt-1.5 text-[12px] font-bold text-ink">{d.price}<span className="ml-1 text-[10px] font-normal text-muted">/ 상담료</span></p>
              </div>
            ))}
          </div>
          {/* bottom nav */}
          <div className="mt-2 grid grid-cols-4 border-t border-line py-2.5">
            {["홈", "예약", "처방전", "MY"].map((t, i) => (
              <div key={t} className="flex flex-col items-center gap-1">
                <span className={`h-3.5 w-3.5 rounded-[3px] ${i === 0 ? "bg-primary" : "bg-line"}`} />
                <span className={`text-[9px] ${i === 0 ? "font-bold text-ink" : "text-muted"}`}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserFrame() {
  return (
    <div className="min-w-0 flex-1">
      <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">admin.mindcare.app / 상담 현황</span>
        </div>
        <div className="flex">
          <aside className="hidden sm:flex w-[128px] shrink-0 flex-col gap-3 border-r border-line bg-soft/60 p-3 text-[10px] font-semibold text-muted">
            <span className="flex items-center gap-1.5 rounded-[5px] bg-white px-2 py-1.5 text-primary shadow-sm"><LayoutDashboard className="h-3 w-3" />상담 현황</span>
            <span className="flex items-center gap-1.5 px-2 py-1.5"><Users className="h-3 w-3" />의사 관리</span>
            <span className="flex items-center gap-1.5 px-2 py-1.5"><CreditCard className="h-3 w-3" />결제·정산</span>
            <span className="flex items-center gap-1.5 px-2 py-1.5"><FileBarChart className="h-3 w-3" />통계·후기</span>
          </aside>
          <div className="min-w-0 flex-1 p-3">
            <div className="grid grid-cols-3 gap-2">
              {KPI.map((k) => (
                <div key={k.label} className="rounded-[5px] border border-line p-2.5">
                  <span className="flex items-center gap-1 text-[9px] text-muted"><k.icon className="h-3 w-3 text-accent" />{k.label}</span>
                  <p className="mt-1 text-[15px] font-extrabold text-ink tabular-nums">{k.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-2.5 rounded-[5px] border border-line overflow-hidden">
              <div className="grid grid-cols-5 gap-1 bg-soft px-2.5 py-1.5 text-[9px] font-semibold text-muted">
                <span>이용자</span><span>담당의</span><span>구분</span><span>상태</span><span>진행 시간</span>
              </div>
              {CONSULT_ROWS.map((r) => (
                <div key={r.patient} className="grid grid-cols-5 gap-1 border-t border-line px-2.5 py-1.5 text-[9.5px] text-ink">
                  <span>{r.patient}</span>
                  <span className="text-muted">{r.doctor}</span>
                  <span className="text-muted">{r.type}</span>
                  <span className={r.status === "상담중" ? "font-semibold text-primary" : r.status === "완료" ? "text-accent" : "text-muted"}>{r.status}</span>
                  <span className="tabular-nums text-muted">{r.min}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MhScreens() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 items-center lg:items-start">
      <PhoneFrame />
      <BrowserFrame />
    </div>
  );
}
