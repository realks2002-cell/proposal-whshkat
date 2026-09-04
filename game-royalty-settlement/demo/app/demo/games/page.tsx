"use client";

import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Search, Plus, Save, Gamepad2, Trash2, SlidersHorizontal } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import {
  CALC_TYPES, DEVELOPERS, devById,
  type CalcType, type Condition, type Game, type Tier,
} from "@/lib/demo/data";
import { buildLines, num, rateLabel, royaltyOf, won } from "@/lib/demo/calc";
import { Badge, Button, Checkbox, Empty, Field, Modal, Panel, Select, Th, Td, Toggle, inputCls } from "@/components/demo/ui";
import { PageHead } from "@/components/demo/shell";

const TYPE_TONE: Record<CalcType, "primary" | "success" | "warning" | "neutral"> = {
  rate: "primary", unit: "success", tier: "warning", advance: "neutral",
};

export default function GamesPage() {
  const { quarter, games, channels, collections, adjustments, templates, updateGame, addGame, notify } = useDemo();
  const [q, setQ] = useState("");
  const [devFilter, setDevFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Game | null>(null);

  const lines = useMemo(
    () => buildLines(games, quarter, collections[quarter] ?? {}, adjustments),
    [games, quarter, collections, adjustments],
  );
  const revOf = (id: string) => lines.find((l) => l.gameId === id)?.revenueKRW ?? 0;
  const unitsOf = (id: string) => lines.find((l) => l.gameId === id)?.units ?? 0;

  const filtered = games.filter((g) => {
    const dev = devById(g.devId);
    const hit = `${g.title} ${g.titleEn} ${dev?.name ?? ""}`.toLowerCase().includes(q.trim().toLowerCase());
    return hit && (!devFilter || g.devId === devFilter) && (!typeFilter || g.condition.type === typeFilter);
  });

  const open = (g: Game) => { setOpenId(g.id); setDraft(structuredClone(g)); };
  const close = () => { setOpenId(null); setDraft(null); };
  const patchCond = (p: Partial<Condition>) => setDraft((d) => (d ? { ...d, condition: { ...d.condition, ...p } } : d));

  const addNew = () => {
    const id = `g${String(games.length + 1).padStart(2, "0")}_${Date.now().toString(36).slice(-3)}`;
    const g: Game = {
      id,
      title: "신규 타이틀",
      titleEn: "New Title",
      devId: DEVELOPERS[0].id,
      platform: "Switch",
      releasedAt: "2026-09-01",
      channels: ["nintendo"],
      condition: { type: "rate", rate: 0.25, unitPrice: 4000, tiers: [{ upTo: 50_000_000, rate: 0.2 }, { upTo: null, rate: 0.3 }], advanceTotal: 0, recouped: 0, minGuarantee: 0 },
      templateId: DEVELOPERS[0].templateId,
      active: true,
    };
    addGame(g);
    open(g);
  };

  const preview = draft ? royaltyOf(draft.condition, revOf(draft.id), unitsOf(draft.id)) : 0;

  return (
    <>
      <PageHead
        title="게임 마스터 · 정산 조건"
        meta={<span>등록 {games.length}종 · 정산 조건은 게임별 데이터로 관리되며 코드 수정이 필요하지 않습니다</span>}
        right={<Button onClick={addNew}><Plus className="h-[14px] w-[14px]" />게임 등록</Button>}
      />

      <Panel
        title="등록 게임"
        desc={`${filtered.length}종 표시`}
        right={
          <div className="flex flex-wrap items-center gap-2">
            <span className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                className={clsx(inputCls, "w-[196px] pl-7")}
                placeholder="게임명 · 개발사 검색"
                value={q}
                aria-label="게임 검색"
                onChange={(e) => setQ(e.target.value)}
              />
            </span>
            <Select value={devFilter} onChange={(e) => setDevFilter(e.target.value)} className="w-[168px]" aria-label="개발사 필터">
              <option value="">개발사 전체</option>
              {DEVELOPERS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Select>
            <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-[148px]" aria-label="정산 방식 필터">
              <option value="">정산 방식 전체</option>
              {CALC_TYPES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </Select>
          </div>
        }
        bodyClass="scroll-x"
      >
        {filtered.length === 0 ? (
          <Empty icon={<Gamepad2 className="h-5 w-5" />} title="조건에 맞는 게임이 없습니다" desc="검색어나 필터를 바꿔 다시 조회해 보세요." />
        ) : (
          <table className="w-full min-w-[960px] border-collapse">
            <thead>
              <tr>
                <Th>게임</Th>
                <Th>개발사</Th>
                <Th className="w-[124px]">플랫폼</Th>
                <Th className="w-[168px]">판매 채널</Th>
                <Th className="w-[136px]">정산 방식</Th>
                <Th className="w-[124px]">요율 / 단가</Th>
                <Th align="right" className="w-[136px]">{quarter} 매출</Th>
                <Th className="w-[68px]" align="center">상태</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((g) => {
                const dev = devById(g.devId)!;
                return (
                  <tr
                    key={g.id}
                    tabIndex={0}
                    onClick={() => open(g)}
                    onKeyDown={(e) => { if (e.key === "Enter") open(g); }}
                    className="cursor-pointer hover:bg-page focus-visible:bg-page"
                  >
                    <Td>
                      <span className="block text-[12px] font-semibold">{g.title}</span>
                      <span className="block text-[11px] text-muted">{g.titleEn} · {g.releasedAt} 출시</span>
                    </Td>
                    <Td>
                      <span className="block">{dev.name}</span>
                      <span className="block text-[11px] text-muted">{dev.country} · {dev.currency}</span>
                    </Td>
                    <Td className="text-muted">{g.platform}</Td>
                    <Td>
                      <span className="flex flex-wrap gap-1">
                        {g.channels.map((cid) => (
                          <span key={cid} className="rounded-[5px] border border-line bg-page px-1 text-[10px] font-semibold text-muted-strong">
                            {channels.find((c) => c.id === cid)?.short ?? cid}
                          </span>
                        ))}
                      </span>
                    </Td>
                    <Td>
                      <Badge tone={TYPE_TONE[g.condition.type]}>{CALC_TYPES.find((t) => t.key === g.condition.type)!.label}</Badge>
                    </Td>
                    <Td className="tabular-nums">{rateLabel(g.condition)}</Td>
                    <Td align="right">{won(revOf(g.id))}</Td>
                    <Td align="center">
                      <Badge tone={g.active ? "success" : "neutral"}>{g.active ? "운영" : "중지"}</Badge>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Panel>

      <Modal open={!!openId && !!draft} onClose={close} title={draft ? `${draft.title} · 정산 조건` : ""} width={760}>
        {draft && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="게임명">
                <input className={inputCls} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
              </Field>
              <Field label="개발사 (정산 대상)">
                <Select
                  value={draft.devId}
                  onChange={(e) => {
                    const d = devById(e.target.value)!;
                    setDraft({ ...draft, devId: d.id, templateId: d.templateId });
                  }}
                >
                  {DEVELOPERS.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.country})</option>)}
                </Select>
              </Field>
              <Field label="보고서 양식" hint="정산 대상별 지정 양식">
                <Select value={draft.templateId} onChange={(e) => setDraft({ ...draft, templateId: e.target.value })}>
                  {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </Select>
              </Field>
            </div>

            <section className="rounded-[5px] border border-line">
              <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
                <h4 className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
                  분배 조건
                </h4>
                <span className="text-[11px] text-muted">지급 통화 {devById(draft.devId)!.currency}</span>
              </header>

              <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4">
                {CALC_TYPES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => patchCond({ type: t.key })}
                    aria-pressed={draft.condition.type === t.key}
                    className={clsx(
                      "press rounded-[5px] border px-3 py-2 text-left",
                      draft.condition.type === t.key ? "border-primary bg-primary-soft" : "border-line bg-surface hover:bg-page",
                    )}
                  >
                    <span className="block text-[12px] font-semibold">{t.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted">{t.desc}</span>
                  </button>
                ))}
              </div>

              <div className="border-t border-line p-3">
                {draft.condition.type === "rate" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="지급 요율 (%)">
                      <input
                        className={inputCls}
                        value={(draft.condition.rate * 100).toFixed(1)}
                        onChange={(e) => patchCond({ rate: (Number(e.target.value.replace(/[^\d.]/g, "")) || 0) / 100 })}
                      />
                    </Field>
                    <Field label="최소 보장액 (원)" hint="산정액이 이보다 낮으면 보장액 지급">
                      <input
                        className={inputCls}
                        value={draft.condition.minGuarantee}
                        onChange={(e) => patchCond({ minGuarantee: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Field>
                  </div>
                )}

                {draft.condition.type === "unit" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="개당 지급 단가 (원)">
                      <input
                        className={inputCls}
                        value={draft.condition.unitPrice}
                        onChange={(e) => patchCond({ unitPrice: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Field>
                    <Field label="최소 보장액 (원)">
                      <input
                        className={inputCls}
                        value={draft.condition.minGuarantee}
                        onChange={(e) => patchCond({ minGuarantee: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Field>
                  </div>
                )}

                {draft.condition.type === "tier" && (
                  <div>
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <Th>구간 상한 (원)</Th>
                          <Th className="w-[132px]">요율 (%)</Th>
                          <Th className="w-[52px]" align="center">삭제</Th>
                        </tr>
                      </thead>
                      <tbody>
                        {draft.condition.tiers.map((t, i) => (
                          <tr key={i}>
                            <Td>
                              <input
                                className={inputCls}
                                value={t.upTo === null ? "" : t.upTo}
                                placeholder="상한 없음 (초과 구간)"
                                aria-label={`${i + 1}구간 상한`}
                                onChange={(e) => {
                                  const raw = e.target.value.replace(/\D/g, "");
                                  const next: Tier[] = draft.condition.tiers.map((x, j) => (j === i ? { ...x, upTo: raw ? Number(raw) : null } : x));
                                  patchCond({ tiers: next });
                                }}
                              />
                            </Td>
                            <Td>
                              <input
                                className={clsx(inputCls, "text-right tabular-nums")}
                                value={(t.rate * 100).toFixed(1)}
                                aria-label={`${i + 1}구간 요율`}
                                onChange={(e) => {
                                  const v = (Number(e.target.value.replace(/[^\d.]/g, "")) || 0) / 100;
                                  patchCond({ tiers: draft.condition.tiers.map((x, j) => (j === i ? { ...x, rate: v } : x)) });
                                }}
                              />
                            </Td>
                            <Td align="center">
                              <button
                                disabled={draft.condition.tiers.length <= 1}
                                onClick={() => patchCond({ tiers: draft.condition.tiers.filter((_, j) => j !== i) })}
                                aria-label={`${i + 1}구간 삭제`}
                                className="press rounded-[5px] border border-line p-1.5 text-muted hover:bg-page hover:text-danger disabled:pointer-events-none disabled:opacity-40"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </Td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-2"
                      onClick={() => patchCond({ tiers: [...draft.condition.tiers, { upTo: null, rate: 0.3 }] })}
                    >
                      <Plus className="h-3.5 w-3.5" />구간 추가
                    </Button>
                  </div>
                )}

                {draft.condition.type === "advance" && (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <Field label="지급 요율 (%)">
                      <input
                        className={inputCls}
                        value={(draft.condition.rate * 100).toFixed(1)}
                        onChange={(e) => patchCond({ rate: (Number(e.target.value.replace(/[^\d.]/g, "")) || 0) / 100 })}
                      />
                    </Field>
                    <Field label="선급금 총액 (원)">
                      <input
                        className={inputCls}
                        value={draft.condition.advanceTotal}
                        onChange={(e) => patchCond({ advanceTotal: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Field>
                    <Field label="기회수액 (원)">
                      <input
                        className={inputCls}
                        value={draft.condition.recouped}
                        onChange={(e) => patchCond({ recouped: Number(e.target.value.replace(/\D/g, "")) || 0 })}
                      />
                    </Field>
                    <Field label="잔여 회수액 (원)">
                      <input className={clsx(inputCls, "bg-soft")} disabled value={Math.max(0, draft.condition.advanceTotal - draft.condition.recouped)} />
                    </Field>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-page px-3 py-2.5">
                <span className="text-[11px] text-muted">
                  {quarter} 매출 {won(revOf(draft.id))} · {num(unitsOf(draft.id))}개 기준 산정 결과
                </span>
                <span className="text-[15px] font-bold tabular-nums text-primary">{won(preview)}</span>
              </div>
            </section>

            <section className="rounded-[5px] border border-line">
              <header className="border-b border-line px-3 py-2">
                <h4 className="text-[13px] font-semibold">판매 채널 연결</h4>
              </header>
              <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3">
                {channels.map((c) => {
                  const on = draft.channels.includes(c.id);
                  return (
                    <label key={c.id} className="flex cursor-pointer items-center gap-2 rounded-[5px] border border-line px-2.5 py-2 hover:bg-page">
                      <Checkbox
                        checked={on}
                        label={`${c.name} 연결`}
                        onChange={() =>
                          setDraft({ ...draft, channels: on ? draft.channels.filter((x) => x !== c.id) : [...draft.channels, c.id] })
                        }
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-semibold">{c.name}</span>
                        <span className="block text-[11px] text-muted">{c.currency}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-[12px] font-semibold">
                <Toggle on={draft.active} label="정산 대상 여부" onChange={() => setDraft({ ...draft, active: !draft.active })} />
                정산 대상으로 운영
              </label>
              <div className="flex gap-2">
                <Button variant="outline" onClick={close}>취소</Button>
                <Button onClick={() => { updateGame(draft.id, draft); notify(`${draft.title} 정산 조건을 저장했습니다`); close(); }}>
                  <Save className="h-[14px] w-[14px]" />조건 저장
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
