"use client";

import { useMemo, useRef, useState } from "react";
import { ImagePlus, Lock, Paperclip, Plus, SquarePen, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ACTION_STATUS,
  ALERT_LEVELS,
  ENTRY_LABEL,
  GRADES,
  IRR_TYPES,
  MY_SITE,
  ROLE_USER,
  SUGGEST_STATUS,
  WORKSTOP_STATUS,
  type Entry,
  type EntryKind,
} from "@/lib/demo-safety/data";
import { useDemo } from "@/lib/demo-safety/store";
import { siteName } from "@/lib/demo-safety/normalize";
import {
  Btn,
  Card,
  EmptyState,
  Field,
  Input,
  Modal,
  NUM,
  PageHeader,
  Select,
  StatusPill,
  TD,
  TH,
  Textarea,
  fmt,
} from "@/components/demo-safety/ui";

const KINDS: EntryKind[] = ["irrational", "suggestion", "alert", "workstop"];

function statusList(kind: EntryKind): readonly string[] {
  if (kind === "irrational") return ACTION_STATUS;
  if (kind === "suggestion") return SUGGEST_STATUS;
  if (kind === "workstop") return WORKSTOP_STATUS;
  return ["발행", "해제"];
}

function gradeList(kind: EntryKind): readonly string[] {
  return kind === "alert" ? ALERT_LEVELS : GRADES;
}

function statusTone(kind: EntryKind, status: string) {
  if (status === "조치완료" || status === "채택" || status === "해제완료" || status === "해제") return "success" as const;
  if (status === "미조치" || status === "미채택") return "danger" as const;
  if (status === "경계" || status === "심각") return "danger" as const;
  return "warning" as const;
}

const today = new Date().toISOString().slice(0, 10);

type Draft = {
  siteCode: string;
  date: string;
  type: string;
  grade: string;
  title: string;
  status: string;
  owner: string;
  count: string;
};

function emptyDraft(kind: EntryKind, siteCode: string, owner: string): Draft {
  return {
    siteCode,
    date: today,
    type: IRR_TYPES[0],
    grade: gradeList(kind)[1] ?? gradeList(kind)[0],
    title: "",
    status: statusList(kind)[0],
    owner,
    count: "1",
  };
}

export default function EntryPage() {
  const { state, dispatch } = useDemo();
  const [kind, setKind] = useState<EntryKind>("irrational");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(() => emptyDraft("irrational", MY_SITE, ROLE_USER.site));
  const [touched, setTouched] = useState(false);
  const [photos, setPhotos] = useState<Array<{ name: string; url: string }>>([]);
  const photoInput = useRef<HTMLInputElement>(null);

  const canWrite = state.role !== "viewer";
  const locked = state.role === "site";
  const defaultSite = locked ? MY_SITE : state.sites[0].code;

  const rows = useMemo(
    () =>
      state.entries
        .filter((e) => e.kind === kind)
        .filter((e) => (locked ? e.siteCode === MY_SITE : true))
        .sort((a, b) => (a.date < b.date ? 1 : -1)),
    [state.entries, kind, locked],
  );

  function openForm() {
    setDraft(emptyDraft(kind, defaultSite, ROLE_USER[state.role]));
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setTouched(false);
    setOpen(true);
  }

  const invalid = !draft.title.trim() || !draft.date || (kind === "irrational" && !(Number(draft.count) > 0));

  function save() {
    setTouched(true);
    if (invalid) return;
    const entry: Entry = {
      id: `e-${Date.now()}`,
      kind,
      siteCode: locked ? MY_SITE : draft.siteCode,
      date: draft.date,
      type: draft.type,
      grade: draft.grade,
      title: draft.title.trim(),
      status: draft.status,
      owner: draft.owner,
      count: kind === "irrational" ? Number(draft.count) : 1,
      photos: photos.map((p) => p.name),
      createdBy: ROLE_USER[state.role],
    };
    dispatch({ type: "ADD_ENTRY", entry });
    setOpen(false);
  }

  return (
    <>
      <PageHeader
        title="현장 자료 직접 입력"
        right={
          <>
            {locked ? (
              <StatusPill tone="accent">
                <Lock className="mr-1 size-3" />
                {siteName(MY_SITE, state.sites)} 전용
              </StatusPill>
            ) : null}
            <Btn variant="primary" disabled={!canWrite} onClick={openForm}>
              <Plus className="size-3.5" />
              신규 등록
            </Btn>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap gap-1 rounded-[5px] border border-line bg-surface p-1">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={cn(
              "rounded-[5px] px-3 py-1.5 text-[12px] font-medium transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              kind === k ? "bg-primary text-white" : "text-muted hover:bg-soft hover:text-ink",
            )}
          >
            {ENTRY_LABEL[k]}
            <span className="ml-1.5 tabular-nums opacity-70">
              {state.entries.filter((e) => e.kind === k && (locked ? e.siteCode === MY_SITE : true)).length}
            </span>
          </button>
        ))}
      </div>

      <Card title={ENTRY_LABEL[kind]} bodyClassName="p-0">
        {rows.length === 0 ? (
          <EmptyState icon={SquarePen} text="등록된 자료가 없습니다." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse">
              <thead>
                <tr className="border-b border-line bg-soft/50 text-left">
                  <th className={TH}>일자</th>
                  <th className={TH}>현장</th>
                  <th className={TH}>유형</th>
                  <th className={TH}>{kind === "alert" ? "경보등급" : "위험등급"}</th>
                  <th className={TH}>내용</th>
                  {kind === "irrational" ? <th className={cn(TH, NUM)}>건수</th> : null}
                  <th className={TH}>상태</th>
                  <th className={TH}>담당자</th>
                  <th className={TH}>첨부</th>
                  <th className={cn(TH, "w-12")} />
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id} className="border-b border-line/70 last:border-0 hover:bg-soft/40">
                    <td className={cn(TD, "tabular-nums text-muted")}>{e.date}</td>
                    <td className={cn(TD, "font-medium")}>{siteName(e.siteCode, state.sites)}</td>
                    <td className={TD}>{e.type}</td>
                    <td className={TD}>
                      <StatusPill tone={e.grade === "상" || e.grade === "심각" ? "danger" : "neutral"}>{e.grade}</StatusPill>
                    </td>
                    <td className={cn(TD, "max-w-[340px] truncate whitespace-normal")}>{e.title}</td>
                    {kind === "irrational" ? <td className={cn(TD, NUM)}>{fmt(e.count)}</td> : null}
                    <td className={TD}>
                      <StatusPill tone={statusTone(kind, e.status)}>{e.status}</StatusPill>
                    </td>
                    <td className={cn(TD, "text-muted")}>{e.owner}</td>
                    <td className={TD}>
                      {e.photos.length ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                          <Paperclip className="size-3" />
                          {e.photos.length}
                        </span>
                      ) : (
                        <span className="text-[11px] text-muted/50">—</span>
                      )}
                    </td>
                    <td className={TD}>
                      <Btn
                        variant="ghost"
                        size="sm"
                        className="px-1.5"
                        aria-label="삭제"
                        disabled={!canWrite || (locked && e.siteCode !== MY_SITE)}
                        onClick={() => dispatch({ type: "DELETE_ENTRY", id: e.id })}
                      >
                        <Trash2 className="size-3.5" />
                      </Btn>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={open}
        title={`${ENTRY_LABEL[kind]} 신규 등록`}
        onClose={() => setOpen(false)}
        width="max-w-2xl"
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>취소</Btn>
            <Btn variant="primary" onClick={save}>
              등록
            </Btn>
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="현장" hint={locked ? "(권한 고정)" : undefined}>
            <Select
              value={locked ? MY_SITE : draft.siteCode}
              disabled={locked}
              onChange={(e) => setDraft((d) => ({ ...d, siteCode: e.target.value }))}
            >
              {state.sites.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="일자">
            <Input type="date" value={draft.date} onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))} />
          </Field>

          <Field label="유형">
            <Select value={draft.type} onChange={(e) => setDraft((d) => ({ ...d, type: e.target.value }))}>
              {IRR_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={kind === "alert" ? "경보등급" : "위험등급"}>
            <Select value={draft.grade} onChange={(e) => setDraft((d) => ({ ...d, grade: e.target.value }))}>
              {gradeList(kind).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="상태">
            <Select value={draft.status} onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))}>
              {statusList(kind).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </Field>

          {kind === "irrational" ? (
            <Field label="건수">
              <Input
                type="number"
                min={1}
                value={draft.count}
                onChange={(e) => setDraft((d) => ({ ...d, count: e.target.value }))}
              />
            </Field>
          ) : (
            <Field label="담당자">
              <Input value={draft.owner} onChange={(e) => setDraft((d) => ({ ...d, owner: e.target.value }))} />
            </Field>
          )}

          {kind === "irrational" ? (
            <Field label="담당자" className="sm:col-span-2">
              <Input value={draft.owner} onChange={(e) => setDraft((d) => ({ ...d, owner: e.target.value }))} />
            </Field>
          ) : null}

          <Field label="내용" className="sm:col-span-2">
            <Textarea
              value={draft.title}
              placeholder="현장에서 확인된 사항을 입력하세요"
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
            />
          </Field>

          {kind === "workstop" ? (
            <div className="sm:col-span-2">
              <span className="mb-1 block text-[11px] font-semibold text-muted">현장 사진</span>
              <input
                ref={photoInput}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  setPhotos((p) => [...p, ...files.map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))]);
                }}
              />
              <div className="flex flex-wrap items-center gap-2">
                {photos.map((p) => (
                  <figure key={p.url} className="w-24">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.url}
                      alt={p.name}
                      className="h-16 w-24 rounded-[5px] border border-line object-cover"
                    />
                    <figcaption className="mt-1 truncate text-[10px] text-muted">{p.name}</figcaption>
                  </figure>
                ))}
                <Btn variant="outline" className="h-16 w-24 flex-col gap-1" onClick={() => photoInput.current?.click()}>
                  <ImagePlus className="size-4" />
                  사진 추가
                </Btn>
              </div>
            </div>
          ) : null}
        </div>

        {touched && invalid ? (
          <p className="mt-3 text-[12px] font-medium text-red-600">일자 · 내용 · 건수를 확인해 주세요.</p>
        ) : null}
      </Modal>
    </>
  );
}
