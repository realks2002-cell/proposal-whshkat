import { Upload, ArrowRight, CheckCircle2, LayoutDashboard, Layers, Coins, FileBarChart, Settings2, CircleCheck, CircleDot, Pencil } from "lucide-react";

const MAPPING_ROWS = [
  { src: "Title", dst: "게임명", ok: true },
  { src: "Net Units Sold", dst: "판매수량", ok: true },
  { src: "Amount(USD)", dst: "정산금액(외화)", ok: true },
  { src: "Territory", dst: "미매핑 — 선택하세요", ok: false },
];

const SETTLE_ROWS = [
  { game: "게임 A", ch: "Nintendo", cur: "USD", amt: "12,480", fx: "1,384.2", krw: "17,275,656", status: "확정" as const },
  { game: "게임 A", ch: "Steam", cur: "USD", amt: "8,102", fx: "1,384.2", krw: "11,215,468", status: "검토중" as const },
  { game: "게임 B", ch: "PlayStation", cur: "JPY", amt: "902,300", fx: "9.31", krw: "8,400,413", status: "조정" as const },
  { game: "게임 C", ch: "Nintendo", cur: "USD", amt: "3,015", fx: "1,384.2", krw: "4,173,363", status: "검토중" as const },
];

function StatusBadge({ status }: { status: "확정" | "검토중" | "조정" }) {
  const map = {
    확정: "bg-accent/15 text-accent",
    검토중: "bg-primary/15 text-primary",
    조정: "bg-soft text-muted",
  } as const;
  return <span className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${map[status]}`}>{status}</span>;
}

function ChromeBar({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
      </span>
      <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">{label}</span>
    </div>
  );
}

function SideNav({ active }: { active: string }) {
  const items = [
    { k: "판매데이터", icon: Upload },
    { k: "매출대시보드", icon: LayoutDashboard },
    { k: "로열티정산", icon: Coins },
    { k: "보고서", icon: FileBarChart },
    { k: "기준정보", icon: Layers },
  ];
  return (
    <aside className="hidden sm:flex w-[118px] shrink-0 flex-col gap-3 border-r border-line bg-soft/60 p-3 text-[10px] font-semibold text-muted">
      {items.map((it) => (
        <span
          key={it.k}
          className={`flex items-center gap-1.5 rounded-[5px] px-2 py-1.5 ${it.k === active ? "bg-white text-primary shadow-sm" : ""}`}
        >
          <it.icon className="h-3 w-3" />{it.k}
        </span>
      ))}
    </aside>
  );
}

function UploadMappingScreen() {
  return (
    <div className="min-w-0 flex-1">
      <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
        <ChromeBar label="royalty-admin.internal / 판매데이터 · 채널 업로드" />
        <div className="flex">
          <SideNav active="판매데이터" />
          <div className="min-w-0 flex-1 p-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-bold text-ink">닌텐도 · 2026 Q2 로우 데이터</p>
              <span className="rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">채널: Nintendo</span>
            </div>
            <div className="mt-2.5 flex items-center gap-2 rounded-[5px] border border-dashed border-line bg-soft/60 px-3 py-3">
              <Upload className="h-3.5 w-3.5 text-accent shrink-0" />
              <span className="text-[10px] text-muted truncate">nintendo_2026Q2.xlsx 업로드됨 — 자동 파싱 완료</span>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[9.5px] font-semibold text-muted">
              <Settings2 className="h-3 w-3 text-accent" /> 열 매핑 규칙
            </div>
            <div className="mt-1.5 rounded-[5px] border border-line overflow-hidden">
              {MAPPING_ROWS.map((r, i) => (
                <div key={i} className={`flex items-center gap-2 px-2.5 py-1.5 text-[9.5px] ${i > 0 ? "border-t border-line" : ""}`}>
                  <span className="flex-1 min-w-0 truncate text-muted">{r.src}</span>
                  <ArrowRight className="h-3 w-3 text-line shrink-0" />
                  <span className={`flex-1 min-w-0 truncate font-semibold ${r.ok ? "text-ink" : "text-primary"}`}>{r.dst}</span>
                  {r.ok ? <CheckCircle2 className="h-3 w-3 text-accent shrink-0" /> : <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-[5px] bg-soft px-2.5 py-2 text-[9.5px]">
              <span className="text-muted">합계 대조 — 원본 12,480 / 파싱 12,480</span>
              <span className="flex items-center gap-1 font-semibold text-accent"><CheckCircle2 className="h-3 w-3" /> 일치</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettlementScreen() {
  return (
    <div className="min-w-0 flex-1">
      <div className="overflow-hidden rounded-[8px] border border-line bg-surface shadow-sm">
        <ChromeBar label="royalty-admin.internal / 로열티정산 · 2026 Q2" />
        <div className="flex">
          <SideNav active="로열티정산" />
          <div className="min-w-0 flex-1 p-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-bold text-ink">2026 Q2 게임별 로열티 산출</p>
              <span className="rounded-[5px] bg-primary px-2.5 py-1 text-[9px] font-semibold text-white">분기 확정</span>
            </div>
            <div className="mt-2.5 rounded-[5px] border border-line overflow-hidden">
              <div className="grid grid-cols-[1fr_0.8fr_0.6fr_0.8fr_0.9fr_0.6fr] gap-1 bg-soft px-2.5 py-1.5 text-[8.5px] font-semibold text-muted">
                <span>게임 · 채널</span><span>통화</span><span>산출액</span><span>환율</span><span>원화환산</span><span>상태</span>
              </div>
              {SETTLE_ROWS.map((r, i) => (
                <div key={i} className="grid grid-cols-[1fr_0.8fr_0.6fr_0.8fr_0.9fr_0.6fr] gap-1 border-t border-line px-2.5 py-1.5 text-[9px] text-ink items-center">
                  <span className="truncate">{r.game}<span className="ml-1 text-[8px] text-muted">{r.ch}</span></span>
                  <span className="text-muted">{r.cur}</span>
                  <span className="tabular-nums text-muted">{r.amt}</span>
                  <span className="tabular-nums text-muted">{r.fx}</span>
                  <span className="tabular-nums font-semibold">{r.krw}</span>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 rounded-[5px] border border-line bg-soft/60 px-2.5 py-1.5 text-[9px] text-muted">
              <Pencil className="h-3 w-3 text-accent shrink-0" />
              게임 B · PlayStation — 선급금 차감 반영 수기 조정, 사유 기록됨
            </div>
            <div className="mt-2 flex items-center gap-3 text-[8.5px] text-muted">
              <span className="flex items-center gap-1"><CircleCheck className="h-3 w-3 text-accent" />확정 1</span>
              <span className="flex items-center gap-1"><CircleDot className="h-3 w-3 text-primary" />검토중 2</span>
              <span className="flex items-center gap-1"><Pencil className="h-3 w-3 text-muted" />조정 1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GrsScreens() {
  return (
    <div className="grid lg:grid-cols-2 gap-6 items-start">
      <UploadMappingScreen />
      <SettlementScreen />
    </div>
  );
}
