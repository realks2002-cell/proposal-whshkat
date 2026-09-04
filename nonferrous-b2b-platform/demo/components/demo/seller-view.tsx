"use client";

import { useMemo, useRef, useState } from "react";
import { Check, ImagePlus, MapPin, Plus, X } from "lucide-react";
import {
  CURRENT_SELLER,
  GRADES_BY_ITEM,
  ITEMS,
  REGIONS,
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

export function SellerView() {
  const { state, acceptOffer, rejectOffer } = useDemo();
  const [tab, setTab] = useState<"listings" | "new" | "offers">("listings");
  const [confirmed, setConfirmed] = useState<{ code: string; item: string } | null>(
    null
  );

  const myListings = useMemo(
    () => state.listings.filter((l) => l.seller === CURRENT_SELLER),
    [state.listings]
  );
  const myListingIds = useMemo(
    () => new Set(myListings.map((l) => l.id)),
    [myListings]
  );
  const incoming = useMemo(
    () => state.offers.filter((o) => myListingIds.has(o.listingId)),
    [state.offers, myListingIds]
  );
  const pending = incoming.filter((o) => o.status === "제안중");

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">
            판매 관리
          </h1>
          <p className="mt-1 text-[13px] text-muted">{CURRENT_SELLER}</p>
        </div>
        <div className="flex rounded-[5px] border border-line bg-white p-0.5">
          {[
            { k: "listings", label: `내 물량 ${myListings.length}` },
            { k: "offers", label: `받은 제안 ${pending.length}` },
            { k: "new", label: "물량 등록" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as typeof tab)}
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

      {tab === "listings" ? (
        myListings.length === 0 ? (
          <Empty>등록한 물량이 없습니다.</Empty>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {myListings.map((l) => {
              const cnt = incoming.filter(
                (o) => o.listingId === l.id && o.status === "제안중"
              ).length;
              return (
                <Card key={l.id} className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-muted">
                        {l.code}
                      </div>
                      <div className="mt-1 text-[15px] font-bold text-ink">
                        {l.item}
                      </div>
                    </div>
                    <Badge
                      tone={
                        l.status === "거래확정"
                          ? "done"
                          : l.status === "승인대기"
                          ? "wait"
                          : l.status === "제안검토"
                          ? "prog"
                          : "soft"
                      }
                    >
                      {l.status}
                    </Badge>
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
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[11px] text-muted">
                    <span>출고 {l.shipDate}</span>
                    {cnt > 0 ? (
                      <button
                        onClick={() => setTab("offers")}
                        className="font-semibold text-primary hover:underline"
                      >
                        제안 {cnt}건 확인
                      </button>
                    ) : (
                      <span>제안 없음</span>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )
      ) : null}

      {tab === "offers" ? (
        incoming.length === 0 ? (
          <Empty>들어온 구매 제안이 없습니다.</Empty>
        ) : (
          <>
            <SectionTitle>받은 구매 제안</SectionTitle>
            <div className="grid gap-3">
              {incoming.map((o) => {
                const l = state.listings.find((x) => x.id === o.listingId);
                const trade = state.trades.find((t) => t.offerId === o.id);
                return (
                  <Card key={o.id} className="p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-muted">
                            {o.code}
                          </span>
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
                        <div className="mt-1 text-[15px] font-bold text-ink">
                          {o.buyer}
                        </div>
                        <div className="text-[12px] text-muted">
                          {l ? `${l.code} · ${l.item} ${l.grade}` : o.listingId}
                        </div>
                      </div>
                      {o.status === "제안중" ? (
                        <div className="flex gap-2">
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => rejectOffer(o.id)}
                          >
                            <X size={13} /> 거절
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => {
                              const t = acceptOffer(o.id, `판매자 ${CURRENT_SELLER}`);
                              if (t)
                                setConfirmed({ code: t.code, item: t.item });
                            }}
                          >
                            <Check size={13} /> 수락
                          </Button>
                        </div>
                      ) : trade ? (
                        <Badge tone="done">거래번호 {trade.code}</Badge>
                      ) : null}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-3 sm:grid-cols-5">
                      <Cell label="제안 수량" value={fmtKg(o.qtyKg)} />
                      <Cell label="제안 단가" value={`${fmt(o.unitPrice)}원`} />
                      <Cell
                        label="제안 금액"
                        value={fmtWon(o.qtyKg * o.unitPrice)}
                        strong
                      />
                      <Cell label="인수도" value={o.terms} />
                      <Cell label="결제" value={o.payTerm} />
                    </div>
                    {o.memo ? (
                      <p className="mt-3 rounded-[5px] bg-soft px-3 py-2 text-[12px] text-ink">
                        {o.memo}
                      </p>
                    ) : null}
                  </Card>
                );
              })}
            </div>
          </>
        )
      ) : null}

      {tab === "new" ? <NewListingForm onDone={() => setTab("listings")} /> : null}

      <Modal
        open={!!confirmed}
        onClose={() => setConfirmed(null)}
        title="거래가 확정되었습니다"
        footer={
          <Button onClick={() => setConfirmed(null)}>확인</Button>
        }
      >
        <div className="rounded-[5px] border border-line bg-[#FAFAFC] px-4 py-5 text-center">
          <div className="text-[12px] text-muted">거래번호</div>
          <div className="mt-1 text-[25px] font-bold tracking-tight text-primary">
            {confirmed?.code}
          </div>
          <div className="mt-2 text-[13px] text-ink">{confirmed?.item}</div>
        </div>
        <p className="mt-3 text-[13px] text-muted">
          운영자 화면 · 거래 진행 관리 목록에서 배차부터 정산까지 이어서 처리됩니다.
        </p>
      </Modal>
    </div>
  );
}

function Cell({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div>
      <div className="text-[11px] text-muted">{label}</div>
      <div
        className={cn(
          "text-[13px] font-semibold",
          strong ? "text-primary" : "text-ink"
        )}
      >
        {value}
      </div>
    </div>
  );
}

function NewListingForm({ onDone }: { onDone: () => void }) {
  const { addListing } = useDemo();
  const fileRef = useRef<HTMLInputElement>(null);
  const [item, setItem] = useState("");
  const [grade, setGrade] = useState("");
  const [weight, setWeight] = useState("");
  const [region, setRegion] = useState("");
  const [price, setPrice] = useState("");
  const [shipDate, setShipDate] = useState("");
  const [memo, setMemo] = useState("");
  const [files, setFiles] = useState<string[]>([]);

  const grades = item ? GRADES_BY_ITEM[item] ?? [] : [];
  const wN = Number(weight);
  const pN = Number(price);
  const valid = !!item && !!grade && wN > 0 && !!region && pN > 0 && !!shipDate;

  return (
    <Card className="p-5">
      <SectionTitle>물량 등록</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="품목">
          <select
            value={item}
            onChange={(e) => {
              setItem(e.target.value);
              setGrade("");
            }}
            className={inputCls}
          >
            <option value="">선택</option>
            {ITEMS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </Field>
        <Field label="등급">
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            disabled={!item}
            className={inputCls}
          >
            <option value="">{item ? "선택" : "품목 먼저 선택"}</option>
            {grades.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field label="예상 중량 (kg)">
          <input
            value={weight}
            onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="12000"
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
        <Field label="희망 단가 (원/kg)">
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="10500"
            className={inputCls}
          />
        </Field>
        <Field label="출고 가능일">
          <input
            type="date"
            value={shipDate}
            onChange={(e) => setShipDate(e.target.value)}
            className={inputCls}
          />
        </Field>
        <Field label="사진" className="sm:col-span-2">
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) =>
              setFiles(Array.from(e.target.files ?? []).map((f) => f.name))
            }
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-dashed border-line bg-[#FAFAFC] px-3 py-2 text-[12px] font-semibold text-muted transition-colors hover:border-primary hover:text-primary"
            >
              <ImagePlus size={14} /> 파일 선택
            </button>
            {files.map((f) => (
              <Badge key={f} tone="soft">
                {f}
              </Badge>
            ))}
          </div>
        </Field>
        <Field label="비고" className="sm:col-span-2">
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            rows={2}
            className={cn(inputCls, "resize-none")}
            placeholder="피복 제거 여부, 적재 상태 등"
          />
        </Field>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        <div className="text-[12px] text-muted">
          예상 거래금액{" "}
          <span className="text-[15px] font-bold text-primary">
            {wN > 0 && pN > 0 ? fmtWon(wN * pN) : "—"}
          </span>
        </div>
        <Button
          disabled={!valid}
          onClick={() => {
            addListing({
              seller: CURRENT_SELLER,
              sellerPhone: "031-374-2280",
              item,
              grade,
              region,
              weightKg: wN,
              askPrice: pN,
              shipDate,
              status: "판매중",
              photos: files.length,
              memo,
              channel: "판매자 직접",
              member: true,
            });
            onDone();
          }}
        >
          <Plus size={14} /> 등록
        </Button>
      </div>
    </Card>
  );
}
