"use client";

import { useMemo, useState } from "react";
import {
  MapPin,
  Package,
  Search,
  Truck,
  CalendarDays,
  Images,
  ArrowRight,
} from "lucide-react";
import {
  ALL_GRADES,
  CURRENT_BUYER,
  GRADES_BY_ITEM,
  ITEMS,
  Listing,
  PAY_TERM_OPTIONS,
  REGIONS,
  TERMS_OPTIONS,
  fmt,
  fmtKg,
  fmtWon,
} from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  Badge,
  Button,
  Card,
  Empty,
  Field,
  Modal,
  SectionTitle,
  inputCls,
} from "./ui";
import { cn } from "@/lib/utils";

const WEIGHT_BANDS = [
  { label: "전체 중량", min: 0, max: Infinity },
  { label: "5톤 이하", min: 0, max: 5000 },
  { label: "5 ~ 10톤", min: 5000, max: 10000 },
  { label: "10 ~ 20톤", min: 10000, max: 20000 },
  { label: "20톤 이상", min: 20000, max: Infinity },
];

export function BuyerView() {
  const { state, addOffer } = useDemo();
  const [tab, setTab] = useState<"market" | "mine">("market");

  const [q, setQ] = useState("");
  const [item, setItem] = useState("");
  const [grade, setGrade] = useState("");
  const [region, setRegion] = useState("");
  const [band, setBand] = useState(0);

  const [detail, setDetail] = useState<Listing | null>(null);
  const [offerFor, setOfferFor] = useState<Listing | null>(null);

  const myOffers = useMemo(
    () => state.offers.filter((o) => o.buyer === CURRENT_BUYER),
    [state.offers]
  );

  const market = useMemo(() => {
    const b = WEIGHT_BANDS[band];
    return state.listings.filter((l) => {
      if (l.status === "승인대기") return false;
      if (item && l.item !== item) return false;
      if (grade && l.grade !== grade) return false;
      if (region && l.region !== region) return false;
      if (l.weightKg < b.min || l.weightKg >= b.max) return false;
      if (q.trim()) {
        const k = q.trim().toLowerCase();
        const hay = `${l.code} ${l.seller} ${l.item} ${l.grade} ${l.region} ${l.memo}`.toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    });
  }, [state.listings, item, grade, region, band, q]);

  const gradeOptions = item ? GRADES_BY_ITEM[item] ?? ALL_GRADES : ALL_GRADES;

  const myOfferOn = (listingId: string) =>
    myOffers.find((o) => o.listingId === listingId && o.status !== "거절됨");

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">거래시장</h1>
          <p className="mt-1 text-[13px] text-muted">{CURRENT_BUYER}</p>
        </div>
        <div className="flex rounded-[5px] border border-line bg-white p-0.5">
          {[
            { k: "market", label: `판매 물량 ${market.length}` },
            { k: "mine", label: `내 제안 ${myOffers.length}` },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as "market" | "mine")}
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
      </div>

      {tab === "market" ? (
        <>
          <Card className="mb-5 p-3">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-6">
              <div className="relative lg:col-span-2">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="물량번호 · 업체명 · 품목 검색"
                  className={cn(inputCls, "pl-8")}
                />
              </div>
              <select
                value={item}
                onChange={(e) => {
                  setItem(e.target.value);
                  setGrade("");
                }}
                className={inputCls}
              >
                <option value="">전체 품목</option>
                {ITEMS.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className={inputCls}
              >
                <option value="">전체 등급</option>
                {gradeOptions.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={inputCls}
              >
                <option value="">전체 지역</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <select
                value={band}
                onChange={(e) => setBand(Number(e.target.value))}
                className={inputCls}
              >
                {WEIGHT_BANDS.map((b, i) => (
                  <option key={b.label} value={i}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
            {(q || item || grade || region || band) ? (
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-2">
                <span className="text-[12px] text-muted">
                  {market.length}건 조회
                </span>
                <button
                  onClick={() => {
                    setQ("");
                    setItem("");
                    setGrade("");
                    setRegion("");
                    setBand(0);
                  }}
                  className="text-[12px] font-semibold text-primary hover:underline"
                >
                  조건 초기화
                </button>
              </div>
            ) : null}
          </Card>

          {market.length === 0 ? (
            <Empty>조건에 맞는 판매 물량이 없습니다.</Empty>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {market.map((l) => {
                const mine = myOfferOn(l.id);
                return (
                  <button
                    key={l.id}
                    onClick={() => setDetail(l)}
                    className="group rounded-[5px] border border-line bg-white p-4 text-left transition-all duration-150 hover:-translate-y-[2px] hover:border-primary/40 hover:shadow-[0_6px_20px_-8px_rgba(29,78,216,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold tracking-wide text-muted">
                          {l.code}
                        </div>
                        <div className="mt-1 text-[15px] font-bold text-ink">
                          {l.item}
                        </div>
                      </div>
                      {mine ? (
                        <Badge tone={mine.status === "수락됨" ? "done" : "soft"}>
                          내 제안 {mine.status}
                        </Badge>
                      ) : l.status === "거래확정" ? (
                        <Badge tone="done">거래확정</Badge>
                      ) : l.status === "제안검토" ? (
                        <Badge tone="prog">제안검토</Badge>
                      ) : (
                        <Badge tone="wait">판매중</Badge>
                      )}
                    </div>

                    <div className="mb-3 flex flex-wrap gap-1.5">
                      <Badge tone="soft">{l.grade}</Badge>
                      <Badge tone="wait">
                        <MapPin size={11} /> {l.region}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-t border-line pt-3">
                      <div>
                        <div className="text-[11px] text-muted">예상 중량</div>
                        <div className="text-[15px] font-bold text-ink">
                          {fmtKg(l.weightKg)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-muted">희망 단가</div>
                        <div className="text-[15px] font-bold text-primary">
                          {fmt(l.askPrice)}
                          <span className="text-[11px] font-semibold text-muted">
                            {" "}
                            원/kg
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={11} /> 출고 {l.shipDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Images size={11} /> {l.photos}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <MyOffers />
      )}

      <ListingDetail
        listing={detail}
        onClose={() => setDetail(null)}
        onOffer={(l) => {
          setDetail(null);
          setOfferFor(l);
        }}
        existing={detail ? myOfferOn(detail.id) : undefined}
      />

      <OfferModal
        key={offerFor?.id ?? "none"}
        listing={offerFor}
        onClose={() => setOfferFor(null)}
        onSubmit={(payload) => {
          addOffer(payload);
          setOfferFor(null);
          setTab("mine");
        }}
      />
    </div>
  );
}

function ListingDetail({
  listing,
  onClose,
  onOffer,
  existing,
}: {
  listing: Listing | null;
  onClose: () => void;
  onOffer: (l: Listing) => void;
  existing?: { status: string; unitPrice: number; qtyKg: number };
}) {
  if (!listing) return null;
  const l = listing;
  const rows: [string, string][] = [
    ["품목", l.item],
    ["등급", l.grade],
    ["소재지", l.region],
    ["예상 중량", fmtKg(l.weightKg)],
    ["희망 단가", `${fmt(l.askPrice)}원/kg`],
    ["예상 거래금액", fmtWon(l.weightKg * l.askPrice)],
    ["출고 가능일", l.shipDate],
    ["판매자", l.seller],
    ["등록일", l.createdAt],
  ];
  return (
    <Modal
      open
      onClose={onClose}
      title={l.item}
      subtitle={`${l.code} · ${l.seller}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            닫기
          </Button>
          {l.status === "거래확정" ? (
            <Button disabled>거래 확정된 물량</Button>
          ) : existing && existing.status !== "거절됨" ? (
            <Button disabled>제안 {existing.status}</Button>
          ) : (
            <Button onClick={() => onOffer(l)}>
              구매 제안 <ArrowRight size={14} />
            </Button>
          )}
        </>
      }
    >
      <div className="mb-4 grid grid-cols-3 gap-2">
        {Array.from({ length: Math.min(3, Math.max(1, l.photos)) }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-[4/3] items-center justify-center rounded-[5px] bg-gradient-to-br from-[#E9EEFB] to-[#DDE7F7] text-[#8F9BB8]"
          >
            <Package size={20} />
          </div>
        ))}
      </div>
      <dl className="divide-y divide-line rounded-[5px] border border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 px-3 py-2.5">
            <dt className="text-[12px] text-muted">{k}</dt>
            <dd className="text-[13px] font-semibold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {l.memo ? (
        <p className="mt-3 rounded-[5px] bg-soft px-3 py-2.5 text-[13px] text-ink">
          {l.memo}
        </p>
      ) : null}
    </Modal>
  );
}

function OfferModal({
  listing,
  onClose,
  onSubmit,
}: {
  listing: Listing | null;
  onClose: () => void;
  onSubmit: (p: {
    listingId: string;
    buyer: string;
    buyerPhone: string;
    qtyKg: number;
    unitPrice: number;
    terms: string;
    payTerm: string;
    memo: string;
  }) => void;
}) {
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [terms, setTerms] = useState(TERMS_OPTIONS[1]);
  const [payTerm, setPayTerm] = useState(PAY_TERM_OPTIONS[1]);
  const [memo, setMemo] = useState("");

  const l = listing;
  const qtyN = Number(qty.replace(/,/g, ""));
  const priceN = Number(price.replace(/,/g, ""));
  const valid = qtyN > 0 && priceN > 0 && (!l || qtyN <= l.weightKg);

  if (!l) return null;

  return (
    <Modal
      open
      onClose={onClose}
      title="구매 제안"
      subtitle={`${l.code} · ${l.item} ${l.grade} · ${l.seller}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button
            disabled={!valid}
            onClick={() =>
              onSubmit({
                listingId: l.id,
                buyer: CURRENT_BUYER,
                buyerPhone: "02-6402-1180",
                qtyKg: qtyN,
                unitPrice: priceN,
                terms,
                payTerm,
                memo,
              })
            }
          >
            제안 제출
          </Button>
        </>
      }
    >
      <div className="mb-4 grid grid-cols-3 gap-2 rounded-[5px] bg-soft px-3 py-2.5">
        <div>
          <div className="text-[11px] text-muted">등록 중량</div>
          <div className="text-[13px] font-bold text-ink">{fmtKg(l.weightKg)}</div>
        </div>
        <div>
          <div className="text-[11px] text-muted">희망 단가</div>
          <div className="text-[13px] font-bold text-ink">
            {fmt(l.askPrice)}원/kg
          </div>
        </div>
        <div>
          <div className="text-[11px] text-muted">출고 가능일</div>
          <div className="text-[13px] font-bold text-ink">{l.shipDate}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="제안 수량 (kg)"
          hint={
            qtyN > l.weightKg ? "등록 중량을 초과할 수 없습니다." : undefined
          }
        >
          <input
            value={qty}
            onChange={(e) => setQty(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder={String(l.weightKg)}
            className={cn(
              inputCls,
              qtyN > l.weightKg && "border-[#B42318] focus:border-[#B42318]"
            )}
          />
        </Field>
        <Field label="제안 단가 (원/kg)">
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder={String(l.askPrice)}
            className={inputCls}
          />
        </Field>
        <Field label="인수도 조건">
          <select
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
            className={inputCls}
          >
            {TERMS_OPTIONS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="결제 조건">
          <select
            value={payTerm}
            onChange={(e) => setPayTerm(e.target.value)}
            className={inputCls}
          >
            {PAY_TERM_OPTIONS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="요청 사항" className="sm:col-span-2">
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            rows={2}
            className={cn(inputCls, "resize-none")}
            placeholder="검수 기준, 출고 일정 등"
          />
        </Field>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-[5px] border border-line bg-[#FAFAFC] px-3 py-3">
        <span className="text-[12px] font-semibold text-muted">예상 거래금액</span>
        <span className="text-[20px] font-bold tracking-tight text-primary">
          {valid ? fmtWon(qtyN * priceN) : "—"}
        </span>
      </div>
    </Modal>
  );
}

function MyOffers() {
  const { state } = useDemo();
  const offers = state.offers.filter((o) => o.buyer === CURRENT_BUYER);
  const listingOf = (id: string) => state.listings.find((l) => l.id === id);
  const tradeOf = (offerId: string) =>
    state.trades.find((t) => t.offerId === offerId);

  if (offers.length === 0) return <Empty>제출한 구매 제안이 없습니다.</Empty>;

  return (
    <>
      <SectionTitle>내 제안</SectionTitle>
      <div className="hidden overflow-hidden rounded-[5px] border border-line md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line bg-[#FAFAFC] text-left text-[11px] font-semibold text-muted">
              <th className="px-3 py-2.5">제안번호</th>
              <th className="px-3 py-2.5">물량 / 판매자</th>
              <th className="px-3 py-2.5 text-right">수량</th>
              <th className="px-3 py-2.5 text-right">단가</th>
              <th className="px-3 py-2.5 text-right">제안금액</th>
              <th className="px-3 py-2.5">조건</th>
              <th className="px-3 py-2.5">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-[12px]">
            {offers.map((o) => {
              const l = listingOf(o.listingId);
              const t = tradeOf(o.id);
              return (
                <tr key={o.id} className="transition-colors hover:bg-[#FAFAFC]">
                  <td className="px-3 py-2.5 font-semibold text-ink">{o.code}</td>
                  <td className="px-3 py-2.5">
                    <div className="font-semibold text-ink">
                      {l ? `${l.item} · ${l.grade}` : o.listingId}
                    </div>
                    <div className="text-[11px] text-muted">
                      {l?.seller} · {l?.region}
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
                  <td className="px-3 py-2.5 text-muted">
                    {o.terms}
                    <br />
                    {o.payTerm}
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
                    {t ? (
                      <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-accent">
                        <Truck size={11} /> {t.code}
                      </div>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {offers.map((o) => {
          const l = listingOf(o.listingId);
          const t = tradeOf(o.id);
          return (
            <Card key={o.id} className="p-3.5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] text-muted">{o.code}</div>
                  <div className="text-[14px] font-bold text-ink">
                    {l ? `${l.item} · ${l.grade}` : o.listingId}
                  </div>
                  <div className="text-[11px] text-muted">{l?.seller}</div>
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
              <div className="grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[12px]">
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
                  <div className="text-[11px] text-muted">제안금액</div>
                  <div className="font-semibold text-primary">
                    {fmtWon(o.qtyKg * o.unitPrice)}
                  </div>
                </div>
              </div>
              {t ? (
                <div className="mt-2 flex items-center gap-1 border-t border-line pt-2 text-[11px] font-semibold text-accent">
                  <Truck size={11} /> {t.code}
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>
    </>
  );
}
