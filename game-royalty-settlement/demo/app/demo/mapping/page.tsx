"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { Plus, Link2, Save, CircleCheck, CircleDashed, ArrowRight, Trash2 } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import {
  STD_FIELDS, columnsOf, type Channel, type Currency, type Mapping, type StdField,
} from "@/lib/demo/data";
import { Badge, Button, Field, Modal, Panel, Select, inputCls } from "@/components/demo/ui";
import { PageHead } from "@/components/demo/shell";

const CURRENCIES: Currency[] = ["KRW", "USD", "JPY", "EUR"];

export default function MappingPage() {
  const { channels, mappings, saveMapping, addChannel, notify } = useDemo();
  const [channelId, setChannelId] = useState(channels[0]?.id ?? "");
  const [draft, setDraft] = useState<Mapping>({});
  const [open, setOpen] = useState(false);

  const channel = channels.find((c) => c.id === channelId);
  const cols = channel ? columnsOf(channel) : [];

  useEffect(() => { setDraft(mappings[channelId] ?? {}); }, [channelId, mappings]);

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(mappings[channelId] ?? {}),
    [draft, mappings, channelId],
  );
  const missingRequired = STD_FIELDS.filter((f) => f.required && !draft[f.key]);
  const usedBy = (col: string) => STD_FIELDS.find((f) => draft[f.key] === col);

  const [form, setForm] = useState({ name: "", short: "", currency: "USD" as Currency, format: "CSV", columns: "" });
  const newCols = form.columns.split(",").map((c) => c.trim()).filter(Boolean);
  const canCreate = form.name.trim().length > 1 && form.short.trim().length > 1 && newCols.length >= 3;

  const create = () => {
    const id = `ch_${Date.now().toString(36)}`;
    const ch: Channel = {
      id,
      name: form.name.trim(),
      short: form.short.trim().toUpperCase(),
      currency: form.currency,
      auto: "excel",
      feeRate: 0.3,
      format: form.format,
      account: "정산팀 메일 수신",
      color: "var(--dark)",
      columns: newCols,
    };
    const auto: Mapping = {};
    const guess: Record<StdField, string[]> = {
      gameTitle: ["title", "게임", "제품", "商品", "name", "offer"],
      units: ["unit", "qty", "수량", "販売"],
      gross: ["revenue", "amount", "매출", "금액", "proceeds", "売上"],
      currency: ["currency", "curr", "통화"],
      soldAt: ["date", "일자", "판매일", "月", "기간"],
    };
    for (const f of STD_FIELDS) {
      const hit = newCols.find((c) => guess[f.key].some((k) => c.toLowerCase().includes(k.toLowerCase())));
      if (hit) auto[f.key] = hit;
    }
    addChannel(ch, auto, newCols);
    setChannelId(id);
    setOpen(false);
    setForm({ name: "", short: "", currency: "USD", format: "CSV", columns: "" });
    notify(`${ch.name} 채널이 추가되었습니다`);
  };

  return (
    <>
      <PageHead
        title="채널 양식 매핑"
        meta={<span>채널 원본 열 이름을 시스템 표준 항목에 연결합니다 · 등록 채널 {channels.length}개</span>}
        right={<Button onClick={() => setOpen(true)}><Plus className="h-[14px] w-[14px]" />채널 추가</Button>}
      />

      <div className="grid gap-4 xl:grid-cols-[248px_1fr]">
        <Panel title="채널" bodyClass="p-2">
          <ul className="space-y-1">
            {channels.map((c) => {
              const m = mappings[c.id] ?? {};
              const done = STD_FIELDS.filter((f) => f.required).every((f) => m[f.key]);
              const active = c.id === channelId;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => setChannelId(c.id)}
                    aria-pressed={active}
                    className={clsx(
                      "press flex w-full items-center gap-2 rounded-[5px] border px-2.5 py-2 text-left",
                      active ? "border-primary bg-primary-soft" : "border-transparent hover:bg-page",
                    )}
                  >
                    {done ? <CircleCheck className="h-[15px] w-[15px] shrink-0 text-success" /> : <CircleDashed className="h-[15px] w-[15px] shrink-0 text-muted" />}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-semibold">{c.name}</span>
                      <span className="block text-[11px] text-muted">{columnsOf(c).length}개 열 · {c.currency}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        {channel && (
          <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
            <Panel title="채널 원본 열" desc={`${channel.name} · ${channel.format}`} bodyClass="p-2">
              <ul className="space-y-1">
                {cols.map((c) => {
                  const f = usedBy(c);
                  return (
                    <li
                      key={c}
                      className={clsx(
                        "flex items-center gap-2 rounded-[5px] border px-2.5 py-2",
                        f ? "border-primary-line bg-primary-soft" : "border-line bg-page",
                      )}
                    >
                      <span className="min-w-0 flex-1 truncate font-mono text-[12px]">{c}</span>
                      {f ? (
                        <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-primary">
                          <ArrowRight className="h-3 w-3" />
                          {f.label}
                        </span>
                      ) : (
                        <span className="shrink-0 text-[11px] text-muted">미사용</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Panel>

            <Panel
              title="시스템 표준 항목"
              desc="필수 항목이 모두 연결되어야 업로드가 가능합니다"
              right={
                <Button
                  disabled={!dirty || missingRequired.length > 0}
                  onClick={() => { saveMapping(channelId, draft); notify(`${channel.name} 매핑 규칙을 저장했습니다`); }}
                >
                  <Save className="h-[14px] w-[14px] " />
                  {missingRequired.length > 0 ? `필수 ${missingRequired.length}개 미연결` : "매핑 저장"}
                </Button>
              }
              bodyClass="divide-y divide-line"
            >
              {STD_FIELDS.map((f) => {
                const val = draft[f.key] ?? "";
                const bad = f.required && !val;
                return (
                  <div key={f.key} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="min-w-[132px] flex-1">
                      <p className="text-[13px] font-semibold">
                        {f.label}
                        {f.required && <span className="ml-0.5 text-danger">*</span>}
                      </p>
                      <p className="text-[11px] text-muted">{f.hint}</p>
                    </div>
                    <Link2 className={clsx("h-3.5 w-3.5 shrink-0", val ? "text-primary" : "text-line-strong")} />
                    <div className="flex min-w-[196px] flex-1 items-center gap-2">
                      <Select
                        value={val}
                        aria-label={`${f.label} 연결 열`}
                        className={clsx(bad && "border-danger")}
                        onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value || undefined }))}
                      >
                        <option value="">— 연결 안 함 —</option>
                        {cols.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </Select>
                      {val && (
                        <button
                          onClick={() => setDraft((d) => ({ ...d, [f.key]: undefined }))}
                          aria-label={`${f.label} 연결 해제`}
                          className="press shrink-0 rounded-[5px] border border-line p-1.5 text-muted hover:bg-page hover:text-danger"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <Badge tone={val ? "success" : f.required ? "danger" : "neutral"}>
                      {val ? "연결됨" : f.required ? "필수" : "선택"}
                    </Badge>
                  </div>
                );
              })}
            </Panel>
          </div>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="채널 추가" width={520}>
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="채널명" required>
              <input className={inputCls} value={form.name} placeholder="예: Humble Store" onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field label="약칭" required hint="파일명·차트 라벨에 사용">
              <input className={inputCls} value={form.short} placeholder="예: HMB" onChange={(e) => setForm({ ...form, short: e.target.value })} />
            </Field>
            <Field label="정산 통화">
              <Select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as Currency })}>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="파일 형식">
              <Select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}>
                {["CSV", "XLSX", "TSV"].map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="원본 열 이름" required hint="채널 리포트 헤더를 쉼표로 구분해 입력 (3개 이상)">
            <textarea
              rows={3}
              className={clsx(inputCls, "h-auto py-2 leading-relaxed")}
              placeholder="Product, Units, Net Revenue, Currency, Period"
              value={form.columns}
              onChange={(e) => setForm({ ...form, columns: e.target.value })}
            />
          </Field>
          {newCols.length > 0 && (
            <div className="flex flex-wrap gap-1.5 rounded-[5px] border border-line bg-page px-3 py-2.5">
              {newCols.map((c) => <Badge key={c} tone="primary">{c}</Badge>)}
            </div>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" onClick={() => setOpen(false)}>취소</Button>
            <Button disabled={!canCreate} onClick={create}>추가하고 매핑하기</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
