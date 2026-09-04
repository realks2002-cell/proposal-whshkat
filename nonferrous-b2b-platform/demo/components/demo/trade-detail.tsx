"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardCheck,
  FileUp,
  History,
  Scale,
  Truck,
  Wallet,
} from "lucide-react";
import {
  STAGES,
  Trade,
  calcFinal,
  fmt,
  fmtKg,
  fmtWon,
  stageBlockers,
} from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import { Badge, Button, Field, Modal, inputCls } from "./ui";
import { cn } from "@/lib/utils";

const ACTOR = "운영자 김수현";

export function stageTone(i: number) {
  if (i === STAGES.length - 1) return "done" as const;
  if (i <= 1) return "wait" as const;
  return "prog" as const;
}

export function Stepper({ stage }: { stage: number }) {
  return (
    <>
      <div className="hidden md:block">
        <div className="flex items-center">
          {STAGES.map((s, i) => {
            const done = i < stage;
            const cur = i === stage;
            return (
              <div key={s} className="flex min-w-0 flex-1 items-center last:flex-none">
                <div className="flex min-w-0 flex-col items-center">
                  <div
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-colors",
                      done && "border-accent bg-accent text-white",
                      cur && "border-primary bg-primary text-white ring-4 ring-primary/15",
                      !done && !cur && "border-line bg-white text-[#C2BFD0]"
                    )}
                  >
                    {done ? <Check size={12} /> : i + 1}
                  </div>
                  <span
                    className={cn(
                      "mt-1.5 max-w-[76px] text-center text-[10px] leading-tight",
                      cur
                        ? "font-bold text-primary"
                        : done
                        ? "font-semibold text-ink"
                        : "text-[#B7B4C4]"
                    )}
                  >
                    {s}
                  </span>
                </div>
                {i < STAGES.length - 1 ? (
                  <div
                    className={cn(
                      "mx-1 h-[2px] flex-1 rounded-full",
                      i < stage ? "bg-accent" : "bg-line"
                    )}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <ol className="md:hidden">
        {STAGES.map((s, i) => {
          const done = i < stage;
          const cur = i === stage;
          return (
            <li key={s} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[9px] font-bold",
                    done && "border-accent bg-accent text-white",
                    cur && "border-primary bg-primary text-white",
                    !done && !cur && "border-line bg-white text-[#C2BFD0]"
                  )}
                >
                  {done ? <Check size={10} /> : i + 1}
                </div>
                {i < STAGES.length - 1 ? (
                  <div
                    className={cn(
                      "w-[2px] flex-1",
                      i < stage ? "bg-accent" : "bg-line"
                    )}
                  />
                ) : null}
              </div>
              <span
                className={cn(
                  "pb-2.5 text-[12px]",
                  cur
                    ? "font-bold text-primary"
                    : done
                    ? "font-semibold text-ink"
                    : "text-[#B7B4C4]"
                )}
              >
                {s}
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Panel({
  icon,
  title,
  children,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-[5px] border border-line">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#FAFAFC] px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-[13px] font-bold text-ink">
          {icon}
          {title}
        </div>
        {action}
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  );
}

export function TradeDetail({
  trade,
  onClose,
}: {
  trade: Trade | null;
  onClose: () => void;
}) {
  const { advanceStage, setDispatch, setWeighing, setInspection, markPayment } =
    useDemo();

  const [truckNo, setTruckNo] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [carrier, setCarrier] = useState("");

  const [actualWeight, setActualWeight] = useState("");
  const [scaleName, setScaleName] = useState("");
  const [ticketFile, setTicketFile] = useState("");

  const [inspGrade, setInspGrade] = useState("");
  const [lossRate, setLossRate] = useState("");
  const [inspPhotos, setInspPhotos] = useState(0);
  const [inspNote, setInspNote] = useState("");

  const ticketRef = useRef<HTMLInputElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const id = trade?.id;

  useEffect(() => {
    if (!trade) return;
    setTruckNo(trade.dispatch?.truckNo ?? "");
    setDriverName(trade.dispatch?.driverName ?? "");
    setDriverPhone(trade.dispatch?.driverPhone ?? "");
    setCarrier(trade.dispatch?.carrier ?? "");
    setActualWeight(
      trade.weighing ? String(trade.weighing.actualWeightKg) : ""
    );
    setScaleName(trade.weighing?.scaleName ?? "");
    setTicketFile(trade.weighing?.ticketFile ?? "");
    setInspGrade(trade.inspection?.grade ?? "");
    setLossRate(
      trade.inspection && trade.inspection.lossRate != null
        ? String(trade.inspection.lossRate)
        : ""
    );
    setInspPhotos(trade.inspection?.photos ?? 0);
    setInspNote(trade.inspection?.note ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!trade) return null;
  const t = trade;
  const last = t.stage >= STAGES.length - 1;
  const target = last ? t.stage : t.stage + 1;
  const blockers = last ? [] : stageBlockers(t, target);

  const draftWeight = Number(actualWeight) || t.weighing?.actualWeightKg || null;
  const draftLoss =
    lossRate !== "" ? Number(lossRate) : t.inspection?.lossRate ?? null;

  const calc = calcFinal({
    contractWeightKg: t.contractWeightKg,
    unitPrice: t.unitPrice,
    weighing: draftWeight ? { actualWeightKg: draftWeight, ticketFile: "", scaleName: "" } : null,
    inspection:
      draftLoss != null
        ? { grade: inspGrade, lossRate: draftLoss, photos: 1, note: "" }
        : null,
  });

  return (
    <Modal
      open
      onClose={onClose}
      wide
      title={t.code}
      subtitle={`${t.item} · ${t.grade} · ${t.seller} → ${t.buyer}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            닫기
          </Button>
          {last ? (
            <Badge tone="done">거래 완료</Badge>
          ) : (
            <div className="flex items-center gap-3">
              {blockers.length > 0 ? (
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#B42318]">
                  <AlertTriangle size={13} />
                  {blockers.join(" · ")}
                </span>
              ) : null}
              <Button
                disabled={blockers.length > 0}
                onClick={() => advanceStage(t.id, ACTOR)}
              >
                다음 단계로 · {STAGES[target]} <ArrowRight size={14} />
              </Button>
            </div>
          )}
        </>
      }
    >
      <div className="mb-4 grid grid-cols-2 gap-3 rounded-[5px] bg-soft px-3.5 py-3 sm:grid-cols-4">
        <KV label="계약 중량" value={fmtKg(t.contractWeightKg)} />
        <KV label="계약 단가" value={`${fmt(t.unitPrice)}원/kg`} />
        <KV label="소재지" value={t.region} />
        <KV
          label="현재 단계"
          value={STAGES[t.stage]}
          badge={stageTone(t.stage)}
        />
      </div>

      <div className="mb-5 rounded-[5px] border border-line px-4 py-4">
        <Stepper stage={t.stage} />
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {t.stage >= 1 ? (
          <Panel
            icon={<Truck size={14} className="text-primary" />}
            title="배차 정보"
            action={
              t.dispatch ? <Badge tone="done">등록됨</Badge> : <Badge tone="wait">미등록</Badge>
            }
          >
            <div className="grid grid-cols-2 gap-3">
              <Field label="차량번호">
                <input
                  value={truckNo}
                  onChange={(e) => setTruckNo(e.target.value)}
                  placeholder="경기 32바 9081"
                  className={inputCls}
                />
              </Field>
              <Field label="기사 연락처">
                <input
                  value={driverPhone}
                  onChange={(e) => setDriverPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className={inputCls}
                />
              </Field>
              <Field label="기사명">
                <input
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="운송사">
                <input
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="mt-3 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                disabled={!truckNo || !driverPhone}
                onClick={() =>
                  setDispatch(
                    t.id,
                    { truckNo, driverName, driverPhone, carrier },
                    ACTOR
                  )
                }
              >
                배차 저장
              </Button>
            </div>
          </Panel>
        ) : null}

        {t.stage >= 4 ? (
          <Panel
            icon={<Scale size={14} className="text-primary" />}
            title="계근 정보"
            action={
              t.weighing ? <Badge tone="done">등록됨</Badge> : <Badge tone="wait">미등록</Badge>
            }
          >
            <div className="grid grid-cols-2 gap-3">
              <Field label="실중량 (kg)">
                <input
                  value={actualWeight}
                  onChange={(e) =>
                    setActualWeight(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  inputMode="numeric"
                  placeholder={String(t.contractWeightKg)}
                  className={inputCls}
                />
              </Field>
              <Field label="계근 장소">
                <input
                  value={scaleName}
                  onChange={(e) => setScaleName(e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="계근표 첨부" className="col-span-2">
                <input
                  ref={ticketRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) =>
                    setTicketFile(e.target.files?.[0]?.name ?? "")
                  }
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => ticketRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-[5px] border border-dashed border-line bg-[#FAFAFC] px-3 py-2 text-[12px] font-semibold text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    <FileUp size={13} /> 파일 선택
                  </button>
                  {ticketFile ? (
                    <Badge tone="soft">{ticketFile}</Badge>
                  ) : (
                    <span className="text-[11px] text-[#B42318]">미첨부</span>
                  )}
                </div>
              </Field>
            </div>
            <div className="mt-3 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                disabled={!actualWeight || !ticketFile}
                onClick={() =>
                  setWeighing(
                    t.id,
                    {
                      actualWeightKg: Number(actualWeight),
                      ticketFile,
                      scaleName,
                    },
                    "계근담당 이민아"
                  )
                }
              >
                계근 저장
              </Button>
            </div>
          </Panel>
        ) : null}

        {t.stage >= 6 ? (
          <Panel
            icon={<ClipboardCheck size={14} className="text-primary" />}
            title="검수 정보"
            action={
              t.inspection ? (
                <Badge tone="done">등록됨</Badge>
              ) : (
                <Badge tone="wait">미등록</Badge>
              )
            }
          >
            <div className="grid grid-cols-2 gap-3">
              <Field label="등급 판정">
                <input
                  value={inspGrade}
                  onChange={(e) => setInspGrade(e.target.value)}
                  placeholder={`${t.grade} 확정`}
                  className={inputCls}
                />
              </Field>
              <Field label="감량률 (%)">
                <input
                  value={lossRate}
                  onChange={(e) =>
                    setLossRate(e.target.value.replace(/[^0-9.]/g, ""))
                  }
                  inputMode="decimal"
                  placeholder="2.5"
                  className={inputCls}
                />
              </Field>
              <Field label="검수 사진" className="col-span-2">
                <input
                  ref={photoRef}
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setInspPhotos(e.target.files?.length ?? 0)}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => photoRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-[5px] border border-dashed border-line bg-[#FAFAFC] px-3 py-2 text-[12px] font-semibold text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    <FileUp size={13} /> 파일 선택
                  </button>
                  {inspPhotos > 0 ? (
                    <Badge tone="soft">{inspPhotos}장 첨부</Badge>
                  ) : (
                    <span className="text-[11px] text-[#B42318]">미첨부</span>
                  )}
                </div>
              </Field>
              <Field label="검수 소견" className="col-span-2">
                <input
                  value={inspNote}
                  onChange={(e) => setInspNote(e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="mt-3 flex justify-end">
              <Button
                size="sm"
                variant="outline"
                disabled={!inspGrade || lossRate === "" || inspPhotos === 0}
                onClick={() =>
                  setInspection(
                    t.id,
                    {
                      grade: inspGrade,
                      lossRate: Number(lossRate),
                      photos: inspPhotos,
                      note: inspNote,
                    },
                    "검수담당 정태식"
                  )
                }
              >
                검수 저장
              </Button>
            </div>
          </Panel>
        ) : null}

        {t.stage >= 5 ? (
          <Panel
            icon={<Wallet size={14} className="text-primary" />}
            title="최종금액 산출"
            action={
              calc.ready ? (
                <Badge tone="done">산출 가능</Badge>
              ) : (
                <Badge tone="wait">계근·검수 대기</Badge>
              )
            }
          >
            <ol className="space-y-2 text-[12px]">
              <CalcRow label="계약 중량" value={fmtKg(calc.contractWeightKg)} />
              <CalcRow
                label="계근 실중량"
                value={
                  calc.actualWeightKg != null
                    ? fmtKg(calc.actualWeightKg)
                    : "계근 대기"
                }
                muted={calc.actualWeightKg == null}
                delta={
                  calc.actualWeightKg != null
                    ? `${calc.actualWeightKg - calc.contractWeightKg > 0 ? "+" : ""}${fmt(
                        calc.actualWeightKg - calc.contractWeightKg
                      )}kg`
                    : undefined
                }
              />
              <CalcRow
                label="검수 감량"
                value={
                  calc.lossRate != null
                    ? `${calc.lossRate}% (-${fmt(calc.lossKg)}kg)`
                    : "검수 대기"
                }
                muted={calc.lossRate == null}
              />
              <CalcRow
                label="정산 중량"
                value={fmtKg(calc.settleWeightKg)}
                strong
              />
              <CalcRow label="계약 단가" value={`${fmt(calc.unitPrice)}원/kg`} />
            </ol>
            <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
              <span className="text-[12px] font-semibold text-muted">
                최종 정산금액
              </span>
              <span
                className={cn(
                  "text-[25px] font-bold tracking-tight tabular-nums",
                  calc.ready ? "text-primary" : "text-[#B7B4C4]"
                )}
              >
                {fmtWon(calc.amount)}
              </span>
            </div>
            <p className="mt-1.5 text-right text-[11px] text-muted tabular-nums">
              {fmt(calc.settleWeightKg)}kg × {fmt(calc.unitPrice)}원
            </p>
          </Panel>
        ) : null}

        {t.stage >= 8 ? (
          <Panel
            icon={<Wallet size={14} className="text-accent" />}
            title="정산 처리"
            action={
              t.settlement.sellerPaid ? (
                <Badge tone="done">지급 완료</Badge>
              ) : t.settlement.buyerPaid ? (
                <Badge tone="prog">입금 확인</Badge>
              ) : (
                <Badge tone="wait">입금 대기</Badge>
              )
            }
          >
            <div className="space-y-2">
              <PayRow
                label={`구매자 입금 · ${t.buyer}`}
                checked={t.settlement.buyerPaid}
                at={t.settlement.buyerPaidAt}
                onToggle={(v) => markPayment(t.id, "buyer", v, "정산담당 한지우")}
              />
              <PayRow
                label={`판매자 지급 · ${t.seller}`}
                checked={t.settlement.sellerPaid}
                at={t.settlement.sellerPaidAt}
                disabled={!t.settlement.buyerPaid}
                onToggle={(v) => markPayment(t.id, "seller", v, "정산담당 한지우")}
              />
            </div>
          </Panel>
        ) : null}
      </div>

      <div className="mt-5">
        <div className="mb-2.5 flex items-center gap-2 text-[13px] font-bold text-ink">
          <History size={14} className="text-primary" /> 변경이력
          <span className="text-[11px] font-semibold text-muted">
            {t.history.length}건
          </span>
        </div>
        <ol className="rounded-[5px] border border-line">
          {[...t.history].reverse().map((h, i) => (
            <li
              key={`${h.at}-${i}`}
              className="flex flex-col gap-1 border-b border-line px-3.5 py-2.5 last:border-b-0 sm:flex-row sm:items-center sm:gap-4"
            >
              <span className="w-[112px] shrink-0 text-[11px] tabular-nums text-muted">
                {h.at}
              </span>
              <span className="w-[104px] shrink-0 text-[11px] font-semibold text-ink">
                {h.actor}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted">
                {h.from === h.to ? (
                  <Badge tone="soft">{h.to}</Badge>
                ) : (
                  <>
                    <span>{h.from}</span>
                    <ArrowRight size={10} />
                    <span className="font-semibold text-primary">{h.to}</span>
                  </>
                )}
              </span>
              <span className="text-[12px] text-ink">{h.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </Modal>
  );
}

function KV({
  label,
  value,
  badge,
}: {
  label: string;
  value: string;
  badge?: "wait" | "prog" | "done";
}) {
  return (
    <div>
      <div className="text-[11px] text-muted">{label}</div>
      {badge ? (
        <div className="mt-0.5">
          <Badge tone={badge}>{value}</Badge>
        </div>
      ) : (
        <div className="text-[13px] font-bold text-ink">{value}</div>
      )}
    </div>
  );
}

function CalcRow({
  label,
  value,
  strong,
  muted,
  delta,
}: {
  label: string;
  value: string;
  strong?: boolean;
  muted?: boolean;
  delta?: string;
}) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className="flex items-center gap-2">
        {delta ? (
          <span className="text-[11px] font-semibold text-[#B42318] tabular-nums">
            {delta}
          </span>
        ) : null}
        <span
          className={cn(
            "tabular-nums",
            muted ? "text-[#B7B4C4]" : strong ? "font-bold text-ink" : "font-semibold text-ink"
          )}
        >
          {value}
        </span>
      </span>
    </li>
  );
}

function PayRow({
  label,
  checked,
  at,
  disabled,
  onToggle,
}: {
  label: string;
  checked: boolean;
  at: string;
  disabled?: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 rounded-[5px] border border-line px-3 py-2.5 transition-colors",
        disabled && "cursor-not-allowed opacity-50",
        checked && "border-accent/40 bg-[#F2FBF7]"
      )}
    >
      <span className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onToggle(e.target.checked)}
          className="h-4 w-4 accent-[#0F766E]"
        />
        <span className="text-[13px] font-semibold text-ink">{label}</span>
      </span>
      <span className="text-[11px] tabular-nums text-muted">{at || "—"}</span>
    </label>
  );
}
