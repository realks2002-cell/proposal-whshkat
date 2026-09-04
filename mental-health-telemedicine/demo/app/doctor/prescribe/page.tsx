"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Search, Plus, Trash2, Lock, FileSignature, CheckCircle2 } from "lucide-react";
import { PageHead, Panel } from "@/components/demo/desk/shell";
import { Badge, Button, inputCls } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { DRUG_CATALOG, FREQ_OPTIONS, type PrescriptionItem } from "@/lib/demo/data";
import { uid, iso, TODAY, korDate } from "@/lib/demo/util";

const ME = "d1";
const HOSPITAL = "마음결정신건강의학과의원";
const DOCTOR = "김서윤";

export default function PrescribePage() {
  const { bookings, ingredients, prescriptions, addPrescription, notify } = useDemo();

  const targets = useMemo(
    () => bookings.filter((b) => b.doctorId === ME && (b.status === "완료" || b.date === iso(TODAY))).sort((a, b) => b.date.localeCompare(a.date)),
    [bookings],
  );
  const [sel, setSel] = useState(targets[0]?.id ?? "");
  const target = targets.find((t) => t.id === sel) ?? targets[0];

  const [q, setQ] = useState("");
  const [items, setItems] = useState<PrescriptionItem[]>([]);
  const [note, setNote] = useState("");
  const [issued, setIssued] = useState<string | null>(null);

  const enabled = (ing: string) => ingredients.find((i) => i.name === ing)?.enabled ?? false;
  const blocked = ingredients.filter((i) => !i.enabled).map((i) => i.name);

  const results = DRUG_CATALOG.filter(
    (d) => !q.trim() || d.product.includes(q.trim()) || d.ingredient.includes(q.trim()),
  );

  const add = (ingredient: string, product: string) => {
    if (!enabled(ingredient)) return;
    if (items.some((i) => i.product === product)) return;
    setItems([...items, { ingredient, product, dose: "1정", freq: FREQ_OPTIONS[0], days: 14 }]);
  };

  const issue = () => {
    if (!target || items.length === 0) return;
    const id = uid("rx");
    addPrescription({
      id,
      bookingId: target.id,
      doctorName: DOCTOR,
      hospital: HOSPITAL,
      patientName: target.patientName,
      issuedAt: iso(TODAY),
      items,
      note: note.trim(),
    });
    setIssued(id);
    setItems([]);
    setNote("");
    notify(`${target.patientName}님에게 처방전을 발급했습니다`);
  };

  if (!target) {
    return (
      <>
        <PageHead title="처방전 발급" />
        <Panel><p className="px-5 py-16 text-center text-[14px] text-muted">발급 대상 상담이 없습니다</p></Panel>
      </>
    );
  }

  const already = prescriptions.filter((p) => p.bookingId === target.id);

  return (
    <>
      <PageHead
        title="처방전 발급"
        desc={`${target.patientName}님 · ${korDate(target.date)} ${target.type}`}
        right={
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {targets.slice(0, 5).map((b) => (
              <button
                key={b.id}
                onClick={() => { setSel(b.id); setItems([]); setIssued(null); }}
                className={clsx(
                  "press shrink-0 rounded-[10px] border px-3 py-2 text-[13px] font-semibold",
                  b.id === target.id ? "border-primary bg-primary text-white" : "border-line bg-surface text-muted hover:border-primary",
                )}
              >
                {b.patientName} · {b.date.slice(5)}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Panel title="약제 검색">
          <div className="border-b border-line px-5 py-3">
            <div className="flex items-center gap-2 rounded-[12px] border border-line px-3 py-2 focus-within:border-primary">
              <Search className="h-4 w-4 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="제품명 또는 성분명"
                className="w-full bg-transparent text-[14px] focus:outline-none"
              />
            </div>
            <p className="mt-2 text-[12px] text-muted">
              비대면 처방 제한 성분 {blocked.length}종은 선택할 수 없습니다
            </p>
          </div>
          <ul className="no-scrollbar max-h-[420px] divide-y divide-line overflow-y-auto">
            {results.map((d) => {
              const ok = enabled(d.ingredient);
              const added = items.some((i) => i.product === d.product);
              return (
                <li key={d.product}>
                  <button
                    onClick={() => add(d.ingredient, d.product)}
                    disabled={!ok || added}
                    className={clsx(
                      "press flex w-full items-center gap-3 px-5 py-3 text-left disabled:cursor-not-allowed",
                      ok ? "hover:bg-page" : "bg-danger-soft/40",
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className={clsx("block text-[14px] font-semibold", !ok && "text-muted line-through")}>{d.product}</span>
                      <span className="block text-[12px] text-muted">{d.ingredient}</span>
                    </span>
                    {ok ? (
                      added ? <Badge tone="success">추가됨</Badge> : <Plus className="h-4 w-4 text-primary" />
                    ) : (
                      <Badge tone="danger"><Lock className="h-3 w-3" />처방 불가</Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel title={`처방 내역 ${items.length}건`}>
            {items.length === 0 ? (
              <p className="px-5 py-10 text-center text-[14px] text-muted">왼쪽에서 약제를 선택해 주세요</p>
            ) : (
              <ul className="divide-y divide-line">
                {items.map((it, idx) => (
                  <li key={it.product} className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-bold">{it.product}</span>
                        <span className="block text-[12px] text-muted">{it.ingredient}</span>
                      </span>
                      <button
                        onClick={() => setItems(items.filter((_, i) => i !== idx))}
                        aria-label="삭제"
                        className="press flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-danger-soft hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2.5 grid grid-cols-[80px_1fr_88px] gap-2">
                      <input
                        value={it.dose}
                        onChange={(e) => setItems(items.map((x, i) => (i === idx ? { ...x, dose: e.target.value } : x)))}
                        className={clsx(inputCls, "py-2 text-[13px]")}
                        aria-label="1회 용량"
                      />
                      <select
                        value={it.freq}
                        onChange={(e) => setItems(items.map((x, i) => (i === idx ? { ...x, freq: e.target.value } : x)))}
                        className={clsx(inputCls, "py-2 text-[13px]")}
                        aria-label="용법"
                      >
                        {FREQ_OPTIONS.map((f) => <option key={f}>{f}</option>)}
                      </select>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={1}
                          max={90}
                          value={it.days}
                          onChange={(e) => setItems(items.map((x, i) => (i === idx ? { ...x, days: Number(e.target.value) } : x)))}
                          className={clsx(inputCls, "py-2 text-[13px]")}
                          aria-label="투약일수"
                        />
                        <span className="text-[13px] text-muted">일</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="복약 안내">
            <div className="px-5 py-4">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="환자에게 함께 전달할 안내를 적습니다."
                className={clsx(inputCls, "resize-none leading-relaxed")}
              />
              <Button full size="lg" className="mt-3" disabled={items.length === 0} onClick={issue}>
                <FileSignature className="h-4 w-4" />처방전 발급
              </Button>
              {issued && (
                <p className="mt-3 flex items-center gap-2 rounded-[12px] bg-success-soft px-3 py-2.5 text-[13px] font-semibold text-success">
                  <CheckCircle2 className="h-4 w-4" />{target.patientName}님 앱으로 전송되었습니다
                </p>
              )}
              {already.length > 0 && (
                <p className="mt-3 text-[13px] text-muted">
                  이 상담 건에 발급된 처방전 {already.length}건
                </p>
              )}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
