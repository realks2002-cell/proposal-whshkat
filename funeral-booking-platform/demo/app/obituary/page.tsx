"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Link2, MessageCircle, Plus, Send, Trash2, X } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Button, Card, Field, Input, Segmented } from "@/components/demo/ui";
import { useDemo, type Obituary } from "@/lib/demo/store";

const CHATS = [
  { id: "c1", name: "가족 단톡방", sub: "8명", initial: "가" },
  { id: "c2", name: "김성호 (직장 동료)", sub: "1:1 채팅", initial: "김" },
  { id: "c3", name: "성동고 32회 동창", sub: "24명", initial: "성" },
  { id: "c4", name: "이순옥 (어머니)", sub: "1:1 채팅", initial: "이" },
  { id: "c5", name: "본사 총무팀", sub: "12명", initial: "본" },
];

export default function ObituaryPage() {
  const { obituary, setObituary } = useDemo();
  const [tab, setTab] = useState<"form" | "preview">("form");
  const [shareOpen, setShareOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const set = <K extends keyof Obituary>(k: K, v: Obituary[K]) => setObituary({ ...obituary, [k]: v });

  const setChief = (i: number, key: "relation" | "name", v: string) => {
    const next = obituary.chiefs.map((c, idx) => (idx === i ? { ...c, [key]: v } : c));
    set("chiefs", next);
  };

  return (
    <Page title="부고장" wide>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-[22px] font-semibold sm:text-[25px]">모바일 부고장</h2>
      </div>

      <div className="mb-5 lg:hidden">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: "form", label: "작성" },
            { value: "preview", label: "미리보기" },
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className={clsx("space-y-5", tab === "preview" && "hidden lg:block")}>
          <Card className="space-y-4 p-5 sm:p-6">
            <h3 className="text-[15px] font-semibold">고인</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="성함">
                <Input value={obituary.deceased} onChange={(e) => set("deceased", e.target.value)} />
              </Field>
              <Field label="향년">
                <Input value={obituary.age} onChange={(e) => set("age", e.target.value)} inputMode="numeric" className="num" />
              </Field>
              <Field label="성별">
                <Input value={obituary.gender} onChange={(e) => set("gender", e.target.value)} />
              </Field>
            </div>
            <Field label="별세 일시">
              <Input value={obituary.passedAt} onChange={(e) => set("passedAt", e.target.value)} />
            </Field>
          </Card>

          <Card className="space-y-4 p-5 sm:p-6">
            <h3 className="text-[15px] font-semibold">빈소·일정</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="장례식장">
                <Input value={obituary.hallName} onChange={(e) => set("hallName", e.target.value)} />
              </Field>
              <Field label="빈소">
                <Input value={obituary.roomName} onChange={(e) => set("roomName", e.target.value)} />
              </Field>
            </div>
            <Field label="주소">
              <Input value={obituary.address} onChange={(e) => set("address", e.target.value)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="입관">
                <Input value={obituary.coffinAt} onChange={(e) => set("coffinAt", e.target.value)} />
              </Field>
              <Field label="발인">
                <Input value={obituary.funeralAt} onChange={(e) => set("funeralAt", e.target.value)} />
              </Field>
            </div>
            <Field label="장지">
              <Input value={obituary.burial} onChange={(e) => set("burial", e.target.value)} />
            </Field>
          </Card>

          <Card className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">상주</h3>
              <Button
                variant="soft"
                size="sm"
                onClick={() => set("chiefs", [...obituary.chiefs, { relation: "", name: "" }])}
              >
                <Plus size={15} />
                추가
              </Button>
            </div>
            <div className="space-y-2">
              {obituary.chiefs.map((c, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    value={c.relation}
                    onChange={(e) => setChief(i, "relation", e.target.value)}
                    placeholder="관계"
                    className="w-[112px] shrink-0"
                  />
                  <Input value={c.name} onChange={(e) => setChief(i, "name", e.target.value)} placeholder="성함" />
                  <button
                    onClick={() => set("chiefs", obituary.chiefs.filter((_, idx) => idx !== i))}
                    className="flex h-[50px] w-[46px] shrink-0 items-center justify-center rounded-[8px] border border-line text-muted hover:bg-surface-soft"
                    aria-label="삭제"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4 p-5 sm:p-6">
            <h3 className="text-[15px] font-semibold">연락·부의</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="대표 연락처">
                <Input value={obituary.contact} onChange={(e) => set("contact", e.target.value)} className="num" />
              </Field>
              <Field label="부의금 계좌" hint="선택">
                <Input value={obituary.account} onChange={(e) => set("account", e.target.value)} />
              </Field>
            </div>
            <Field label="인사말">
              <Input value={obituary.message} onChange={(e) => set("message", e.target.value)} />
            </Field>
          </Card>
        </div>

        <div className={clsx(tab === "form" && "hidden lg:block", "lg:sticky lg:top-[74px]")}>
          <ObituaryCard o={obituary} />

          <div className="mt-4 space-y-2">
            <Button size="lg" className="w-full bg-[#FEE500] text-[#191600] hover:bg-[#F2DA00]" onClick={() => setShareOpen(true)}>
              <MessageCircle size={18} />
              카카오톡으로 부고 전하기
            </Button>
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => setToast("부고장 링크가 복사되었습니다")}
            >
              <Link2 size={16} />
              링크 복사
            </Button>
          </div>
        </div>
      </div>

      {shareOpen && <ShareSheet onClose={() => setShareOpen(false)} onSent={(n) => setToast(`${n}곳에 부고장을 전송했습니다`)} o={obituary} />}

      {toast && (
        <div className="fixed inset-x-0 bottom-[88px] z-50 flex justify-center px-4 md:bottom-8">
          <div className="sheet-up rounded-[8px] bg-ink px-5 py-3 text-[14px] font-medium text-white shadow-lg">{toast}</div>
        </div>
      )}
    </Page>
  );
}

function ObituaryCard({ o }: { o: Obituary }) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-line bg-[#FBFAF7]">
      <div className="bg-primary px-6 py-5 text-center">
        <p className="text-[12px] tracking-[0.35em] text-white/60">訃 告</p>
        <p className="mt-2 text-[15px] text-white">삼가 고인의 명복을 빕니다</p>
      </div>

      <div className="px-6 py-7 text-center">
        <p className="text-[13px] text-muted">故</p>
        <h3 className="mt-1 text-[28px] font-semibold tracking-tight text-ink">{o.deceased || "－"}</h3>
        <p className="num mt-1 text-[13px] text-muted">
          {o.gender && `${o.gender} · `}향년 {o.age || "－"}세
        </p>
        <div className="mx-auto my-6 h-px w-14 bg-line-strong" />
        <p className="whitespace-pre-line text-[14px] leading-[1.8] text-ink-soft">{o.message}</p>
      </div>

      <div className="border-t border-line px-6 py-6">
        <dl className="space-y-3 text-[14px]">
          <ORow label="별세" value={o.passedAt} />
          <ORow label="빈소" value={`${o.hallName} ${o.roomName}`} />
          <ORow label="주소" value={o.address} />
          <ORow label="입관" value={o.coffinAt} />
          <ORow label="발인" value={o.funeralAt} />
          <ORow label="장지" value={o.burial} />
        </dl>
      </div>

      <div className="border-t border-line px-6 py-6">
        <p className="mb-3 text-[12px] font-semibold tracking-wider text-muted">상 주</p>
        <ul className="space-y-1.5 text-[14px]">
          {o.chiefs
            .filter((c) => c.name.trim())
            .map((c, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-[64px] shrink-0 text-muted">{c.relation}</span>
                <span className="font-medium">{c.name}</span>
              </li>
            ))}
        </ul>
      </div>

      {(o.contact || o.account) && (
        <div className="border-t border-line bg-surface-soft/60 px-6 py-5 text-[13px]">
          {o.contact && (
            <p className="flex gap-3">
              <span className="w-[64px] shrink-0 text-muted">연락처</span>
              <span className="num font-medium">{o.contact}</span>
            </p>
          )}
          {o.account && (
            <p className="mt-2 flex gap-3">
              <span className="w-[64px] shrink-0 text-muted">부의금</span>
              <span className="num font-medium">{o.account}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ORow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-[52px] shrink-0 text-muted">{label}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>
  );
}

function ShareSheet({ onClose, onSent, o }: { onClose: () => void; onSent: (n: number) => void; o: Obituary }) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 sm:items-center sm:p-6" onClick={onClose}>
      <div
        className="sheet-up flex max-h-[86vh] w-full max-w-[420px] flex-col overflow-hidden rounded-t-[16px] bg-surface sm:rounded-[16px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="text-[16px] font-semibold">공유 대상 선택</span>
          <button onClick={onClose} className="text-muted" aria-label="닫기">
            <X size={22} />
          </button>
        </div>

        <div className="border-b border-line bg-surface-soft/60 px-5 py-4">
          <div className="rounded-[10px] border border-line bg-surface px-4 py-3">
            <p className="text-[13px] font-semibold text-ink">[부고] 故 {o.deceased} 님</p>
            <p className="mt-1 text-[12px] text-muted">
              {o.hallName} {o.roomName} · 발인 {o.funeralAt}
            </p>
          </div>
        </div>

        <ul className="flex-1 overflow-y-auto px-2 py-2">
          {CHATS.map((c) => {
            const on = picked.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  onClick={() => toggle(c.id)}
                  className="flex w-full items-center gap-3 rounded-[8px] px-3 py-3 text-left hover:bg-surface-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-surface-soft text-[15px] font-semibold text-ink-soft">
                    {c.initial}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium">{c.name}</span>
                    <span className="block text-[12px] text-muted">{c.sub}</span>
                  </span>
                  <span
                    className={clsx(
                      "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border",
                      on ? "border-primary bg-primary" : "border-line-strong"
                    )}
                  >
                    {on && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-line p-4">
          <Button
            size="lg"
            className="w-full"
            disabled={picked.length === 0}
            onClick={() => {
              onSent(picked.length);
              onClose();
            }}
          >
            <Send size={17} />
            {picked.length > 0 ? `${picked.length}곳에 전송` : "전송"}
          </Button>
        </div>
      </div>
    </div>
  );
}
