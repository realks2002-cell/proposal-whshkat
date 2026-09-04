"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";
import { Building2, CreditCard, Smartphone } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Button, Card, Divider, Field, Input, Select } from "@/components/demo/ui";
import { hallById, roomOf } from "@/lib/demo/data";
import { labelFromKey, orderNo, won } from "@/lib/demo/format";
import { useDemo } from "@/lib/demo/store";

const METHODS = [
  { id: "card", label: "신용·체크카드", desc: "일시불 / 할부 가능", icon: CreditCard },
  { id: "transfer", label: "계좌이체", desc: "실시간 이체", icon: Building2 },
  { id: "easy", label: "간편결제", desc: "카카오페이 · 네이버페이 · 토스", icon: Smartphone },
];

const RELATIONS = ["배우자", "장남", "차남", "장녀", "차녀", "며느리", "사위", "손자·손녀", "기타"];

export default function BookingPage() {
  const router = useRouter();
  const { ready, draft, addBooking, setDraft } = useDemo();

  const [applicant, setApplicant] = useState("");
  const [relation, setRelation] = useState("장남");
  const [phone, setPhone] = useState("");
  const [deceased, setDeceased] = useState("");
  const [payType, setPayType] = useState<"deposit" | "full">("deposit");
  const [method, setMethod] = useState("card");
  const [stage, setStage] = useState<"idle" | "processing" | "done">("idle");

  useEffect(() => {
    if (ready && !draft) router.replace("/");
  }, [ready, draft, router]);

  const info = useMemo(() => {
    if (!draft) return null;
    const hall = hallById(draft.hallId);
    if (!hall) return null;
    const room = roomOf(hall, draft.roomId);
    if (!room) return null;
    const total = room.dailyFee * draft.days + room.parlorFee;
    const deposit = Math.round((total * 0.15) / 10000) * 10000;
    return { hall, room, total, deposit };
  }, [draft]);

  if (!ready || !draft || !info) {
    return (
      <Page back title="예약 신청">
        <Card className="px-6 py-16 text-center text-[15px] text-muted">예약 정보를 불러오는 중입니다.</Card>
      </Page>
    );
  }

  const payAmount = payType === "deposit" ? info.deposit : info.total;
  const valid = applicant.trim().length > 0 && phone.trim().length >= 9 && deceased.trim().length > 0;

  const pay = () => {
    if (!valid) return;
    setStage("processing");
    window.setTimeout(() => {
      setStage("done");
      window.setTimeout(() => {
        addBooking({
          no: orderNo(),
          hallId: info.hall.id,
          hallName: info.hall.name,
          roomName: info.room.name,
          startKey: draft.startKey,
          days: draft.days,
          applicant,
          relation,
          phone,
          deceased,
          method: METHODS.find((m) => m.id === method)?.label ?? "",
          payType,
          paid: payAmount,
          total: info.total,
          createdAt: Date.now(),
        });
        setDraft(null);
        router.push("/booking/done");
      }, 1100);
    }, 1500);
  };

  return (
    <Page back title="예약 신청">
      <Card className="p-5 sm:p-6">
        <h2 className="text-[17px] font-semibold">{info.hall.name}</h2>
        <dl className="mt-4 space-y-2 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">빈소</dt>
            <dd className="font-medium">
              {info.room.name} · {info.room.pyeong}평
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">입실</dt>
            <dd className="font-medium">{labelFromKey(draft.startKey)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">장례 일정</dt>
            <dd className="font-medium">{draft.days}일장</dd>
          </div>
        </dl>
        <Divider className="my-4" />
        <dl className="space-y-2 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">빈소 사용료 · {draft.days}일</dt>
            <dd className="num">{won(info.room.dailyFee * draft.days)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">안치·시설 이용료</dt>
            <dd className="num">{won(info.room.parlorFee)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-2 text-[16px] font-semibold">
            <dt>예약 금액</dt>
            <dd className="num">{won(info.total)}</dd>
          </div>
        </dl>
      </Card>

      <section className="mt-8">
        <h3 className="mb-3 text-[17px] font-semibold">신청자 정보</h3>
        <Card className="space-y-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="신청자 성함">
              <Input value={applicant} onChange={(e) => setApplicant(e.target.value)} placeholder="김성호" />
            </Field>
            <Field label="고인과의 관계">
              <Select value={relation} onChange={(e) => setRelation(e.target.value)}>
                {RELATIONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </Select>
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="연락처" hint="예약 확정 안내 발송">
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                placeholder="010-0000-0000"
                className="num"
              />
            </Field>
            <Field label="고인 성함">
              <Input value={deceased} onChange={(e) => setDeceased(e.target.value)} placeholder="김철수" />
            </Field>
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <h3 className="mb-3 text-[17px] font-semibold">결제 금액</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { id: "deposit", title: "예약금 결제", amount: info.deposit, sub: "잔액은 발인 전 현장 정산" },
              { id: "full", title: "전액 결제", amount: info.total, sub: "빈소 사용료 전액" },
            ] as const
          ).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setPayType(o.id)}
              className={clsx(
                "rounded-[12px] border bg-surface p-5 text-left transition-colors duration-150",
                payType === o.id ? "border-primary ring-1 ring-primary" : "border-line hover:border-line-strong"
              )}
            >
              <span className="block text-[15px] font-semibold">{o.title}</span>
              <span className="num mt-2 block text-[20px] font-semibold">{won(o.amount)}</span>
              <span className="mt-1 block text-[13px] text-muted">{o.sub}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h3 className="mb-3 text-[17px] font-semibold">결제 수단</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {METHODS.map((m) => {
            const Icon = m.icon;
            const active = method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={clsx(
                  "flex items-center gap-3 rounded-[12px] border bg-surface p-4 text-left transition-colors duration-150",
                  active ? "border-primary ring-1 ring-primary" : "border-line hover:border-line-strong"
                )}
              >
                <Icon size={20} className={active ? "text-primary" : "text-muted"} />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold">{m.label}</span>
                  <span className="block truncate text-[12px] text-muted">{m.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-[64px] z-20 border-t border-line bg-surface/95 backdrop-blur md:bottom-0">
        <div className="mx-auto flex max-w-[840px] items-center gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-muted">{payType === "deposit" ? "예약금" : "전액"} 결제</p>
            <p className="num text-[18px] font-semibold">{won(payAmount)}</p>
          </div>
          <Button size="lg" disabled={!valid} onClick={pay} className="w-[150px] sm:w-[220px]">
            결제하기
          </Button>
        </div>
      </div>

      {stage !== "idle" && <PayOverlay stage={stage} amount={payAmount} method={METHODS.find((m) => m.id === method)!.label} />}
    </Page>
  );
}

function PayOverlay({ stage, amount, method }: { stage: "processing" | "done"; amount: number; method: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-0 sm:items-center sm:p-6">
      <div className="sheet-up w-full max-w-[420px] rounded-t-[16px] bg-surface px-6 pb-10 pt-8 text-center sm:rounded-[16px] sm:pb-8">
        <div className="mx-auto flex h-[76px] w-[76px] items-center justify-center">
          {stage === "processing" ? (
            <svg viewBox="0 0 64 64" className="spin h-[52px] w-[52px]" aria-hidden>
              <circle cx="32" cy="32" r="28" fill="none" stroke="var(--line)" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="44 132"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 64 64" className="h-[64px] w-[64px]" aria-hidden>
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="var(--ok)"
                strokeWidth="4"
                strokeDasharray="176"
                style={{ animation: "ring-draw 480ms cubic-bezier(.22,1,.36,1) both" }}
              />
              <path
                d="M20 33.5L28.5 42L45 25"
                fill="none"
                stroke="var(--ok)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="48"
                style={{ animation: "check-draw 320ms cubic-bezier(.22,1,.36,1) 260ms both" }}
              />
            </svg>
          )}
        </div>
        <p className="mt-5 text-[18px] font-semibold">{stage === "processing" ? "결제를 진행하고 있습니다" : "결제가 완료되었습니다"}</p>
        <p className="num mt-2 text-[15px] text-ink-soft">
          {method} · {won(amount)}
        </p>
        {stage === "processing" && <p className="mt-1 text-[13px] text-muted">창을 닫지 마세요</p>}
      </div>
    </div>
  );
}
