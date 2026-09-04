"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronRight,
  PhoneCall,
  Search,
  UserPlus,
} from "lucide-react";
import {
  GRADES_BY_ITEM,
  Inquiry,
  ITEMS,
  Listing,
  Offer,
  RECENT_GRADES,
  RECENT_ITEMS,
  REGIONS,
  STAGES,
  Trade,
  calcFinal,
  fmt,
  fmtKg,
  fmtWon,
  nextAction,
} from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  Badge,
  Button,
  Card,
  Empty,
  Field,
  SectionTitle,
  inputCls,
} from "./ui";
import { TradeDetail, stageTone } from "./trade-detail";
import { cn } from "@/lib/utils";

type Nav = "dash" | "trades" | "supply" | "quick" | "settle";

const NAV: { k: Nav; label: string }[] = [
  { k: "dash", label: "현황판" },
  { k: "trades", label: "거래 진행" },
  { k: "supply", label: "물량 · 제안" },
  { k: "quick", label: "대행 등록" },
  { k: "settle", label: "정산 관리" },
];

type FocusKey =
  | "inquiry"
  | "pendingListing"
  | "activeListing"
  | "offer"
  | "confirmed"
  | "transit"
  | "inspect"
  | "settle";

export function AdminView() {
  const [nav, setNav] = useState<Nav>("dash");
  const [openTrade, setOpenTrade] = useState<string | null>(null);
  const { state } = useDemo();
  const trade = state.trades.find((t) => t.id === openTrade) ?? null;

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">
            운영 콘솔
          </h1>
          <p className="mt-1 text-[13px] text-muted">운영자 김수현</p>
        </div>
      </div>

      <nav className="mb-5 flex gap-1 overflow-x-auto border-b border-line">
        {NAV.map((n) => (
          <button
            key={n.k}
            onClick={() => setNav(n.k)}
            className={cn(
              "-mb-px whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] font-semibold transition-colors",
              nav === n.k
                ? "border-primary text-primary"
                : "border-transparent text-muted hover:text-ink"
            )}
          >
            {n.label}
          </button>
        ))}
      </nav>

      {nav === "dash" ? <Dashboard onOpenTrade={setOpenTrade} /> : null}
      {nav === "trades" ? <TradesPage onOpenTrade={setOpenTrade} /> : null}
      {nav === "supply" ? <SupplyPage /> : null}
      {nav === "quick" ? <QuickRegister onDone={() => setNav("supply")} /> : null}
      {nav === "settle" ? <SettlePage onOpenTrade={setOpenTrade} /> : null}

      <TradeDetail trade={trade} onClose={() => setOpenTrade(null)} />
    </div>
  );
}

/* ---------------- 현황판 ---------------- */

function Dashboard({ onOpenTrade }: { onOpenTrade: (id: string) => void }) {
  const { state, approveListing, setInquiryStatus } = useDemo();
  const [focus, setFocus] = useState<FocusKey>("confirmed");

  const inquiries = state.inquiries.filter((i) => i.status === "신규");
  const pendingListings = state.listings.filter((l) => l.status === "승인대기");
  const activeListings = state.listings.filter(
    (l) => l.status === "판매중" || l.status === "제안검토"
  );
  const openOffers = state.offers.filter((o) => o.status === "제안중");
  const confirmed = state.trades.filter((t) => t.stage <= 1);
  const transit = state.trades.filter((t) => t.stage >= 2 && t.stage <= 4);
  const inspect = state.trades.filter((t) => t.stage >= 5 && t.stage <= 6);
  const settle = state.trades.filter((t) => t.stage >= 7 && t.stage <= 10);

  const tiles: {
    k: FocusKey;
    label: string;
    value: number;
    tone: "wait" | "prog" | "done" | "alert";
  }[] = [
    { k: "inquiry", label: "신규 문의", value: inquiries.length, tone: "alert" },
    {
      k: "pendingListing",
      label: "승인 대기",
      value: pendingListings.length,
      tone: "wait",
    },
    {
      k: "activeListing",
      label: "판매중 물량",
      value: activeListings.length,
      tone: "prog",
    },
    { k: "offer", label: "구매 제안", value: openOffers.length, tone: "prog" },
    { k: "confirmed", label: "거래 확정", value: confirmed.length, tone: "wait" },
    { k: "transit", label: "운송중", value: transit.length, tone: "prog" },
    { k: "inspect", label: "검수 대기", value: inspect.length, tone: "alert" },
    { k: "settle", label: "정산 대기", value: settle.length, tone: "done" },
  ];

  const focusTrades: Record<string, Trade[]> = {
    confirmed,
    transit,
    inspect,
    settle,
  };

  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
        {tiles.map((t) => (
          <button
            key={t.k}
            onClick={() => setFocus(t.k)}
            className={cn(
              "rounded-[5px] border bg-white px-3.5 py-3 text-left transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0_6px_18px_-10px_rgba(26,23,38,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
              focus === t.k
                ? "border-primary ring-1 ring-primary/25"
                : "border-line"
            )}
          >
            <div className="text-[12px] font-semibold text-muted">{t.label}</div>
            <div
              className={cn(
                "mt-1 text-[30px] font-bold leading-none tracking-tight tabular-nums",
                t.value === 0
                  ? "text-[#C2BFD0]"
                  : t.tone === "alert"
                  ? "text-[#B42318]"
                  : t.tone === "done"
                  ? "text-accent"
                  : t.tone === "prog"
                  ? "text-primary"
                  : "text-ink"
              )}
            >
              {t.value}
            </div>
          </button>
        ))}
      </div>

      {focus in focusTrades ? (
        <>
          <SectionTitle>
            {tiles.find((t) => t.k === focus)?.label} · {focusTrades[focus].length}건
          </SectionTitle>
          <TradeTable trades={focusTrades[focus]} onOpen={onOpenTrade} />
        </>
      ) : null}

      {focus === "inquiry" ? (
        <>
          <SectionTitle>신규 문의 · {inquiries.length}건</SectionTitle>
          <InquiryList items={inquiries} onStatus={setInquiryStatus} />
        </>
      ) : null}

      {focus === "pendingListing" ? (
        <>
          <SectionTitle>승인 대기 물량 · {pendingListings.length}건</SectionTitle>
          <ListingTable items={pendingListings} onApprove={approveListing} />
        </>
      ) : null}

      {focus === "activeListing" ? (
        <>
          <SectionTitle>판매중 물량 · {activeListings.length}건</SectionTitle>
          <ListingTable items={activeListings} />
        </>
      ) : null}

      {focus === "offer" ? (
        <>
          <SectionTitle>접수된 구매 제안 · {openOffers.length}건</SectionTitle>
          <OfferTable items={openOffers} />
        </>
      ) : null}
    </>
  );
}

/* ---------------- 거래 목록 ---------------- */

function TradeTable({
  trades,
  onOpen,
}: {
  trades: Trade[];
  onOpen: (id: string) => void;
}) {
  if (trades.length === 0) return <Empty>해당 조건의 거래가 없습니다.</Empty>;
  return (
    <>
      <div className="hidden overflow-hidden rounded-[5px] border border-line lg:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-[#FAFAFC] text-left text-[11px] font-semibold text-muted">
              <th className="px-3 py-2.5">거래번호</th>
              <th className="px-3 py-2.5">품목 · 등급</th>
              <th className="px-3 py-2.5">판매자 → 구매자</th>
              <th className="px-3 py-2.5 text-right">계약중량</th>
              <th className="px-3 py-2.5 text-right">단가</th>
              <th className="px-3 py-2.5 text-right">정산금액</th>
              <th className="px-3 py-2.5">현재 단계</th>
              <th className="px-3 py-2.5">다음 조치사항</th>
              <th className="px-3 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-[12px]">
            {trades.map((t) => {
              const act = nextAction(t);
              const calc = calcFinal(t);
              return (
                <tr
                  key={t.id}
                  onClick={() => onOpen(t.id)}
                  className="cursor-pointer transition-colors hover:bg-[#FAFAFC]"
                >
                  <td className="px-3 py-2.5 font-semibold text-ink">{t.code}</td>
                  <td className="px-3 py-2.5">
                    <div className="font-semibold text-ink">{t.item}</div>
                    <div className="text-[11px] text-muted">
                      {t.grade} · {t.region}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-muted">
                    <span className="text-ink">{t.seller}</span> → {t.buyer}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmtKg(t.contractWeightKg)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmt(t.unitPrice)}원
                  </td>
                  <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-ink">
                    {calc.ready ? fmtWon(calc.amount) : "—"}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge tone={stageTone(t.stage)}>{STAGES[t.stage]}</Badge>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={cn(
                        "flex items-center gap-1",
                        act.alert
                          ? "font-semibold text-[#B42318]"
                          : "text-muted"
                      )}
                    >
                      {act.alert ? <AlertTriangle size={11} /> : null}
                      {act.text}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right text-muted">
                    <ChevronRight size={14} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 lg:hidden">
        {trades.map((t) => {
          const act = nextAction(t);
          return (
            <button
              key={t.id}
              onClick={() => onOpen(t.id)}
              className="rounded-[5px] border border-line bg-white p-3.5 text-left transition-colors hover:border-primary/40"
            >
              <div className="mb-1.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-muted">
                    {t.code}
                  </div>
                  <div className="text-[14px] font-bold text-ink">{t.item}</div>
                  <div className="text-[11px] text-muted">
                    {t.grade} · {t.seller} → {t.buyer}
                  </div>
                </div>
                <Badge tone={stageTone(t.stage)}>{STAGES[t.stage]}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-line pt-2 text-[12px]">
                <div>
                  <div className="text-[11px] text-muted">계약중량</div>
                  <div className="font-semibold text-ink">
                    {fmtKg(t.contractWeightKg)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-muted">단가</div>
                  <div className="font-semibold text-ink">
                    {fmt(t.unitPrice)}원
                  </div>
                </div>
              </div>
              <div
                className={cn(
                  "mt-2 flex items-center gap-1 border-t border-line pt-2 text-[11px]",
                  act.alert ? "font-semibold text-[#B42318]" : "text-muted"
                )}
              >
                {act.alert ? <AlertTriangle size={11} /> : null}
                {act.text}
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

function TradesPage({ onOpenTrade }: { onOpenTrade: (id: string) => void }) {
  const { state } = useDemo();
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("");

  const rows = useMemo(() => {
    return state.trades.filter((t) => {
      if (stage !== "" && t.stage !== Number(stage)) return false;
      if (q.trim()) {
        const k = q.trim().toLowerCase();
        const hay = `${t.code} ${t.item} ${t.grade} ${t.seller} ${t.buyer} ${t.region}`.toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    });
  }, [state.trades, q, stage]);

  return (
    <>
      <Card className="mb-4 p-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="relative sm:col-span-2">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="거래번호 · 업체 · 품목 검색"
              className={cn(inputCls, "pl-8")}
            />
          </div>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className={inputCls}
          >
            <option value="">전체 단계</option>
            {STAGES.map((s, i) => (
              <option key={s} value={i}>
                {i + 1}. {s}
              </option>
            ))}
          </select>
        </div>
      </Card>
      <SectionTitle>진행 거래 · {rows.length}건</SectionTitle>
      <TradeTable trades={rows} onOpen={onOpenTrade} />
    </>
  );
}

/* ---------------- 물량 · 제안 ---------------- */

function SupplyPage() {
  const { state, approveListing } = useDemo();
  const [tab, setTab] = useState<"listings" | "offers">("listings");
  const [q, setQ] = useState("");

  const listings = state.listings.filter((l) =>
    q.trim()
      ? `${l.code} ${l.seller} ${l.item} ${l.grade} ${l.region}`
          .toLowerCase()
          .includes(q.trim().toLowerCase())
      : true
  );
  const offers = state.offers.filter((o) =>
    q.trim()
      ? `${o.code} ${o.buyer} ${o.listingId}`
          .toLowerCase()
          .includes(q.trim().toLowerCase())
      : true
  );

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex rounded-[5px] border border-line bg-white p-0.5">
          {[
            { k: "listings", label: `물량 ${listings.length}` },
            { k: "offers", label: `제안 ${offers.length}` },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as "listings" | "offers")}
              className={cn(
                "rounded-[5px] px-3.5 py-1.5 text-[13px] font-semibold transition-colors",
                tab === t.k
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-soft hover:text-ink"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="검색"
            className={cn(inputCls, "pl-8")}
          />
        </div>
      </div>

      {tab === "listings" ? (
        <ListingTable items={listings} onApprove={approveListing} />
      ) : (
        <OfferTable items={offers} />
      )}
    </>
  );
}

function ListingTable({
  items,
  onApprove,
}: {
  items: Listing[];
  onApprove?: (id: string) => void;
}) {
  if (items.length === 0) return <Empty>물량이 없습니다.</Empty>;
  return (
    <>
      <div className="hidden overflow-hidden rounded-[5px] border border-line lg:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-[#FAFAFC] text-left text-[11px] font-semibold text-muted">
              <th className="px-3 py-2.5">물량번호</th>
              <th className="px-3 py-2.5">판매자</th>
              <th className="px-3 py-2.5">품목 · 등급</th>
              <th className="px-3 py-2.5">지역</th>
              <th className="px-3 py-2.5 text-right">예상중량</th>
              <th className="px-3 py-2.5 text-right">희망단가</th>
              <th className="px-3 py-2.5">출고일</th>
              <th className="px-3 py-2.5">경로</th>
              <th className="px-3 py-2.5">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-[12px]">
            {items.map((l) => (
              <tr key={l.id} className="transition-colors hover:bg-[#FAFAFC]">
                <td className="px-3 py-2.5 font-semibold text-ink">{l.code}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-ink">{l.seller}</span>
                    {!l.member ? <Badge tone="alert">미가입</Badge> : null}
                  </div>
                  <div className="text-[11px] text-muted">{l.sellerPhone}</div>
                </td>
                <td className="px-3 py-2.5">
                  <div className="text-ink">{l.item}</div>
                  <div className="text-[11px] text-muted">{l.grade}</div>
                </td>
                <td className="px-3 py-2.5 text-muted">{l.region}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">
                  {fmtKg(l.weightKg)}
                </td>
                <td className="px-3 py-2.5 text-right tabular-nums">
                  {fmt(l.askPrice)}원
                </td>
                <td className="px-3 py-2.5 tabular-nums text-muted">
                  {l.shipDate}
                </td>
                <td className="px-3 py-2.5 text-muted">{l.channel}</td>
                <td className="px-3 py-2.5">
                  {l.status === "승인대기" && onApprove ? (
                    <Button size="sm" onClick={() => onApprove(l.id)}>
                      <Check size={12} /> 승인
                    </Button>
                  ) : (
                    <Badge
                      tone={
                        l.status === "거래확정"
                          ? "done"
                          : l.status === "제안검토"
                          ? "prog"
                          : "wait"
                      }
                    >
                      {l.status}
                    </Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 lg:hidden">
        {items.map((l) => (
          <Card key={l.id} className="p-3.5">
            <div className="mb-1.5 flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold text-muted">
                  {l.code}
                </div>
                <div className="text-[14px] font-bold text-ink">{l.item}</div>
                <div className="flex items-center gap-1.5 text-[11px] text-muted">
                  {l.seller} · {l.region}
                  {!l.member ? <Badge tone="alert">미가입</Badge> : null}
                </div>
              </div>
              {l.status === "승인대기" && onApprove ? (
                <Button size="sm" onClick={() => onApprove(l.id)}>
                  승인
                </Button>
              ) : (
                <Badge
                  tone={
                    l.status === "거래확정"
                      ? "done"
                      : l.status === "제안검토"
                      ? "prog"
                      : "wait"
                  }
                >
                  {l.status}
                </Badge>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-line pt-2 text-[12px]">
              <div>
                <div className="text-[11px] text-muted">중량</div>
                <div className="font-semibold text-ink">{fmtKg(l.weightKg)}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted">단가</div>
                <div className="font-semibold text-ink">
                  {fmt(l.askPrice)}원
                </div>
              </div>
              <div>
                <div className="text-[11px] text-muted">출고일</div>
                <div className="font-semibold text-ink">{l.shipDate}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function OfferTable({ items }: { items: Offer[] }) {
  const { state } = useDemo();
  if (items.length === 0) return <Empty>구매 제안이 없습니다.</Empty>;
  const listingOf = (id: string) => state.listings.find((l) => l.id === id);
  return (
    <>
      <div className="hidden overflow-hidden rounded-[5px] border border-line lg:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-[#FAFAFC] text-left text-[11px] font-semibold text-muted">
              <th className="px-3 py-2.5">제안번호</th>
              <th className="px-3 py-2.5">구매자</th>
              <th className="px-3 py-2.5">대상 물량</th>
              <th className="px-3 py-2.5 text-right">수량</th>
              <th className="px-3 py-2.5 text-right">단가</th>
              <th className="px-3 py-2.5 text-right">제안금액</th>
              <th className="px-3 py-2.5">조건</th>
              <th className="px-3 py-2.5">접수</th>
              <th className="px-3 py-2.5">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-[12px]">
            {items.map((o) => {
              const l = listingOf(o.listingId);
              return (
                <tr key={o.id} className="transition-colors hover:bg-[#FAFAFC]">
                  <td className="px-3 py-2.5 font-semibold text-ink">{o.code}</td>
                  <td className="px-3 py-2.5">
                    <div className="font-semibold text-ink">{o.buyer}</div>
                    <div className="text-[11px] text-muted">{o.buyerPhone}</div>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="text-ink">{l ? l.item : o.listingId}</div>
                    <div className="text-[11px] text-muted">
                      {l ? `${l.code} · ${l.seller}` : ""}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmtKg(o.qtyKg)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmt(o.unitPrice)}원
                  </td>
                  <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-ink">
                    {fmtWon(o.qtyKg * o.unitPrice)}
                  </td>
                  <td className="px-3 py-2.5 text-[11px] text-muted">
                    {o.terms}
                    <br />
                    {o.payTerm}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums text-muted">
                    {o.createdAt}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge
                      tone={
                        o.status === "수락됨"
                          ? "done"
                          : o.status === "거절됨"
                          ? "alert"
                          : "prog"
                      }
                    >
                      {o.status}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 lg:hidden">
        {items.map((o) => {
          const l = listingOf(o.listingId);
          return (
            <Card key={o.id} className="p-3.5">
              <div className="mb-1.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-muted">
                    {o.code}
                  </div>
                  <div className="text-[14px] font-bold text-ink">{o.buyer}</div>
                  <div className="text-[11px] text-muted">
                    {l ? `${l.item} · ${l.seller}` : o.listingId}
                  </div>
                </div>
                <Badge
                  tone={
                    o.status === "수락됨"
                      ? "done"
                      : o.status === "거절됨"
                      ? "alert"
                      : "prog"
                  }
                >
                  {o.status}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-line pt-2 text-[12px]">
                <div>
                  <div className="text-[11px] text-muted">수량</div>
                  <div className="font-semibold text-ink">{fmtKg(o.qtyKg)}</div>
                </div>
                <div>
                  <div className="text-[11px] text-muted">단가</div>
                  <div className="font-semibold text-ink">
                    {fmt(o.unitPrice)}원
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-muted">금액</div>
                  <div className="font-semibold text-primary">
                    {fmtWon(o.qtyKg * o.unitPrice)}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}

function InquiryList({
  items,
  onStatus,
}: {
  items: Inquiry[];
  onStatus: (id: string, s: "신규" | "처리중" | "완료") => void;
}) {
  if (items.length === 0) return <Empty>신규 문의가 없습니다.</Empty>;
  return (
    <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((i) => (
        <Card key={i.id} className="p-3.5">
          <div className="mb-1.5 flex items-start justify-between gap-2">
            <div>
              <div className="text-[11px] font-semibold text-muted">{i.id}</div>
              <div className="text-[14px] font-bold text-ink">
                {i.name}
                <span className="ml-1.5 text-[12px] font-normal text-muted">
                  {i.company}
                </span>
              </div>
              <div className="flex items-center gap-1 text-[12px] text-muted">
                <PhoneCall size={11} /> {i.phone}
              </div>
            </div>
            <Badge tone={i.status === "신규" ? "alert" : i.status === "처리중" ? "prog" : "done"}>
              {i.status}
            </Badge>
          </div>
          <div className="border-t border-line pt-2 text-[12px]">
            <div className="font-semibold text-ink">{i.item}</div>
            <p className="mt-0.5 text-muted">{i.memo}</p>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line pt-2.5">
            <span className="text-[11px] tabular-nums text-muted">{i.at}</span>
            <div className="flex gap-1.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onStatus(i.id, "처리중")}
              >
                배정
              </Button>
              <Button size="sm" onClick={() => onStatus(i.id, "완료")}>
                완료
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------------- 대행 등록 ---------------- */

function QuickRegister({ onDone }: { onDone: () => void }) {
  const { state, addListing } = useDemo();
  const [member, setMember] = useState(false);
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [item, setItem] = useState("");
  const [grade, setGrade] = useState("");
  const [weight, setWeight] = useState("");
  const [region, setRegion] = useState("");
  const [price, setPrice] = useState("");
  const [shipDate, setShipDate] = useState("");
  const [memo, setMemo] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);

  const sellers = useMemo(
    () => Array.from(new Set(state.listings.map((l) => l.seller))),
    [state.listings]
  );
  const gradeOptions = item ? GRADES_BY_ITEM[item] ?? RECENT_GRADES : RECENT_GRADES;

  const wN = Number(weight);
  const pN = Number(price);
  const valid = !!company && !!phone && !!item && !!grade && wN > 0 && !!region;

  const reset = () => {
    setCompany("");
    setPhone("");
    setItem("");
    setGrade("");
    setWeight("");
    setRegion("");
    setPrice("");
    setShipDate("");
    setMemo("");
  };

  return (
    <Card className="p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SectionTitle>대행 물량 등록</SectionTitle>
        <div className="flex rounded-[5px] border border-line bg-white p-0.5">
          <button
            onClick={() => setMember(true)}
            className={cn(
              "rounded-[5px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
              member ? "bg-primary text-white" : "text-muted hover:text-ink"
            )}
          >
            회원 거래처
          </button>
          <button
            onClick={() => setMember(false)}
            className={cn(
              "flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
              !member ? "bg-primary text-white" : "text-muted hover:text-ink"
            )}
          >
            <UserPlus size={12} /> 미가입 거래처
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4">
        <Field label={member ? "거래처명" : "거래처명 (미가입)"}>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            list={member ? "seller-list" : undefined}
            placeholder={member ? "업체 검색" : "통화 중 들은 상호"}
            className={inputCls}
            onKeyDown={(e) => {
              if (e.key === "Enter") phoneRef.current?.focus();
            }}
          />
          <datalist id="seller-list">
            {sellers.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </Field>
        <Field label="연락처">
          <input
            ref={phoneRef}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-0000-0000"
            className={inputCls}
          />
        </Field>
        <Field label="소재지">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className={inputCls}
          >
            <option value="">선택</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="출고 가능일">
          <input
            type="date"
            value={shipDate}
            onChange={(e) => setShipDate(e.target.value)}
            className={inputCls}
          />
        </Field>

        <div className="col-span-2 lg:col-span-4">
          <Field label="품목">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {RECENT_ITEMS.map((i) => (
                <Chip
                  key={i}
                  active={item === i}
                  onClick={() => {
                    setItem(i);
                    setGrade("");
                  }}
                >
                  {i}
                </Chip>
              ))}
            </div>
            <input
              value={item}
              onChange={(e) => {
                setItem(e.target.value);
                setGrade("");
              }}
              list="item-list"
              placeholder="직접 입력 · 자동완성"
              className={inputCls}
            />
            <datalist id="item-list">
              {ITEMS.map((i) => (
                <option key={i} value={i} />
              ))}
            </datalist>
          </Field>
        </div>

        <div className="col-span-2 lg:col-span-4">
          <Field label="등급">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {gradeOptions.map((g) => (
                <Chip key={g} active={grade === g} onClick={() => setGrade(g)}>
                  {g}
                </Chip>
              ))}
            </div>
            <input
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              list="grade-list"
              placeholder="직접 입력 · 자동완성"
              className={inputCls}
            />
            <datalist id="grade-list">
              {gradeOptions.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </Field>
        </div>

        <Field label="예상 중량 (kg)">
          <input
            value={weight}
            onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="8000"
            className={inputCls}
          />
        </Field>
        <Field label="희망 단가 (원/kg)">
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="9000"
            className={inputCls}
          />
        </Field>
        <Field label="통화 메모" className="col-span-2">
          <input
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="피복 상태, 상차 가능 시간 등"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex items-center gap-3 text-[12px] text-muted">
          {!member ? <Badge tone="alert">미가입 거래처로 등록됩니다</Badge> : null}
          <span>
            예상 거래금액{" "}
            <span className="text-[15px] font-bold text-primary">
              {wN > 0 && pN > 0 ? fmtWon(wN * pN) : "—"}
            </span>
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={reset}>
            초기화
          </Button>
          <Button
            disabled={!valid}
            onClick={() => {
              addListing({
                seller: company,
                sellerPhone: phone,
                item,
                grade,
                region,
                weightKg: wN,
                askPrice: pN || 0,
                shipDate: shipDate || "협의",
                status: "판매중",
                photos: 0,
                memo,
                channel: "운영자 대행",
                member,
              });
              reset();
              onDone();
            }}
          >
            등록
          </Button>
        </div>
      </div>
    </Card>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-[5px] border px-2.5 py-1 text-[12px] font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-white"
          : "border-line bg-white text-muted hover:border-primary/50 hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- 정산 관리 ---------------- */

function SettlePage({ onOpenTrade }: { onOpenTrade: (id: string) => void }) {
  const { state, markPayment } = useDemo();
  const rows = state.trades.filter((t) => t.stage >= 8);

  if (rows.length === 0) return <Empty>정산 대상 거래가 없습니다.</Empty>;

  const total = rows.reduce((s, t) => s + calcFinal(t).amount, 0);
  const unpaid = rows
    .filter((t) => !t.settlement.buyerPaid)
    .reduce((s, t) => s + calcFinal(t).amount, 0);

  return (
    <>
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Card className="px-3.5 py-3">
          <div className="text-[12px] font-semibold text-muted">정산 대상</div>
          <div className="mt-1 text-[30px] font-bold leading-none tabular-nums text-ink">
            {rows.length}
          </div>
        </Card>
        <Card className="px-3.5 py-3 sm:col-span-2">
          <div className="text-[12px] font-semibold text-muted">확정 금액 합계</div>
          <div className="mt-1 text-[25px] font-bold leading-none tabular-nums text-primary">
            {fmtWon(total)}
          </div>
        </Card>
        <Card className="px-3.5 py-3">
          <div className="text-[12px] font-semibold text-muted">미입금</div>
          <div className="mt-1 text-[25px] font-bold leading-none tabular-nums text-[#B42318]">
            {fmtWon(unpaid)}
          </div>
        </Card>
      </div>

      <div className="hidden overflow-hidden rounded-[5px] border border-line lg:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-[#FAFAFC] text-left text-[11px] font-semibold text-muted">
              <th className="px-3 py-2.5">거래번호</th>
              <th className="px-3 py-2.5">판매자 / 구매자</th>
              <th className="px-3 py-2.5 text-right">정산중량</th>
              <th className="px-3 py-2.5 text-right">단가</th>
              <th className="px-3 py-2.5 text-right">최종금액</th>
              <th className="px-3 py-2.5 text-center">입금확인</th>
              <th className="px-3 py-2.5 text-center">지급완료</th>
              <th className="px-3 py-2.5">단계</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-[12px]">
            {rows.map((t) => {
              const c = calcFinal(t);
              return (
                <tr key={t.id} className="transition-colors hover:bg-[#FAFAFC]">
                  <td className="px-3 py-2.5">
                    <button
                      onClick={() => onOpenTrade(t.id)}
                      className="font-semibold text-primary hover:underline"
                    >
                      {t.code}
                    </button>
                    <div className="text-[11px] text-muted">
                      {t.item} · {t.grade}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-muted">
                    <div className="text-ink">{t.seller}</div>
                    {t.buyer}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmtKg(c.settleWeightKg)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {fmt(t.unitPrice)}원
                  </td>
                  <td className="px-3 py-2.5 text-right text-[13px] font-bold tabular-nums text-ink">
                    {fmtWon(c.amount)}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <input
                      type="checkbox"
                      checked={t.settlement.buyerPaid}
                      onChange={(e) =>
                        markPayment(t.id, "buyer", e.target.checked, "정산담당 한지우")
                      }
                      className="h-4 w-4 accent-[#0F766E]"
                    />
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <input
                      type="checkbox"
                      checked={t.settlement.sellerPaid}
                      disabled={!t.settlement.buyerPaid}
                      onChange={(e) =>
                        markPayment(t.id, "seller", e.target.checked, "정산담당 한지우")
                      }
                      className="h-4 w-4 accent-[#0F766E] disabled:opacity-40"
                    />
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge tone={stageTone(t.stage)}>{STAGES[t.stage]}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2.5 lg:hidden">
        {rows.map((t) => {
          const c = calcFinal(t);
          return (
            <Card key={t.id} className="p-3.5">
              <div className="mb-1.5 flex items-start justify-between gap-2">
                <div>
                  <button
                    onClick={() => onOpenTrade(t.id)}
                    className="text-[13px] font-bold text-primary"
                  >
                    {t.code}
                  </button>
                  <div className="text-[11px] text-muted">
                    {t.seller} → {t.buyer}
                  </div>
                </div>
                <Badge tone={stageTone(t.stage)}>{STAGES[t.stage]}</Badge>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-2">
                <span className="text-[11px] text-muted">
                  {fmtKg(c.settleWeightKg)} × {fmt(t.unitPrice)}원
                </span>
                <span className="text-[16px] font-bold tabular-nums text-ink">
                  {fmtWon(c.amount)}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-2">
                <label className="flex items-center gap-2 text-[12px] font-semibold text-ink">
                  <input
                    type="checkbox"
                    checked={t.settlement.buyerPaid}
                    onChange={(e) =>
                      markPayment(t.id, "buyer", e.target.checked, "정산담당 한지우")
                    }
                    className="h-4 w-4 accent-[#0F766E]"
                  />
                  입금확인
                </label>
                <label className="flex items-center gap-2 text-[12px] font-semibold text-ink">
                  <input
                    type="checkbox"
                    checked={t.settlement.sellerPaid}
                    disabled={!t.settlement.buyerPaid}
                    onChange={(e) =>
                      markPayment(t.id, "seller", e.target.checked, "정산담당 한지우")
                    }
                    className="h-4 w-4 accent-[#0F766E] disabled:opacity-40"
                  />
                  지급완료
                </label>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
