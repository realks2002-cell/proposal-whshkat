"use client";

import { useMemo, useState } from "react";
import { Link2, Plus, Search, ShieldAlert, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROLE_LABEL, type Site, type SiteKind } from "@/lib/demo-safety/data";
import { useDemo } from "@/lib/demo-safety/store";
import { normalizeKey, siteName } from "@/lib/demo-safety/normalize";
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
  fmt,
} from "@/components/demo-safety/ui";

export default function MasterPage() {
  const { state, dispatch } = useDemo();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Site | null>(null);
  const [creating, setCreating] = useState(false);
  const [newSite, setNewSite] = useState({ code: "", name: "", kind: "일반현장" as SiteKind });
  const [aliasRaw, setAliasRaw] = useState("");
  const [aliasCode, setAliasCode] = useState("");
  const [unmappedTarget, setUnmappedTarget] = useState<Record<string, string>>({});

  const sites = useMemo(
    () =>
      state.sites.filter(
        (s) => !q.trim() || s.name.includes(q.trim()) || s.code.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [state.sites, q],
  );

  if (state.role !== "admin") {
    return (
      <>
        <PageHeader title="기준값 관리" />
        <Card>
          <EmptyState
            icon={ShieldAlert}
            text={`기준값 관리는 관리자 권한에서만 사용할 수 있습니다. (현재 권한: ${ROLE_LABEL[state.role]})`}
          />
        </Card>
      </>
    );
  }

  const codeTaken = state.sites.some((s) => s.code.toUpperCase() === newSite.code.trim().toUpperCase());
  const newSiteInvalid = !newSite.code.trim() || !newSite.name.trim() || codeTaken;

  return (
    <>
      <PageHeader
        title="기준값 관리"
        right={
          <>
            <StatusPill tone="neutral">표준코드 {fmt(state.sites.length)}</StatusPill>
            <StatusPill tone="accent">별칭 {fmt(state.aliases.length)}</StatusPill>
            <StatusPill tone={state.unmapped.length ? "danger" : "success"}>미매핑 {fmt(state.unmapped.length)}</StatusPill>
          </>
        }
      />

      <Card
        title="표준코드 — 현장 목록"
        bodyClassName="p-0"
        right={
          <span className="flex items-center gap-2">
            <span className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
              <Input
                className="h-7 w-48 pl-7 text-[11px]"
                placeholder="현장명 · 코드 검색"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </span>
            <Btn size="sm" variant="primary" onClick={() => setCreating(true)}>
              <Plus className="size-3" />
              현장 추가
            </Btn>
          </span>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse">
            <thead>
              <tr className="border-b border-line bg-soft/50 text-left">
                <th className={TH}>코드</th>
                <th className={TH}>현장명</th>
                <th className={TH}>정규화 키</th>
                <th className={TH}>구분</th>
                <th className={cn(TH, NUM)}>별칭</th>
                <th className={TH}>상태</th>
                <th className={cn(TH, "w-20")} />
              </tr>
            </thead>
            <tbody>
              {sites.map((s) => (
                <tr key={s.code} className="border-b border-line/70 last:border-0 hover:bg-soft/40">
                  <td className={cn(TD, "font-mono text-[11px] text-muted")}>{s.code}</td>
                  <td className={cn(TD, "font-medium")}>{s.name}</td>
                  <td className={cn(TD, "font-mono text-[11px] text-muted")}>{normalizeKey(s.name)}</td>
                  <td className={TD}>
                    <Select
                      className="h-7 w-28 text-[11px]"
                      value={s.kind}
                      onChange={(e) =>
                        dispatch({ type: "UPDATE_SITE", code: s.code, patch: { kind: e.target.value as SiteKind } })
                      }
                    >
                      <option value="일반현장">일반현장</option>
                      <option value="하이테크">하이테크</option>
                    </Select>
                  </td>
                  <td className={cn(TD, NUM)}>{fmt(state.aliases.filter((a) => a.code === s.code).length)}</td>
                  <td className={TD}>
                    <Btn
                      size="sm"
                      variant="ghost"
                      onClick={() => dispatch({ type: "UPDATE_SITE", code: s.code, patch: { active: !s.active } })}
                    >
                      <StatusPill tone={s.active ? "success" : "muted"}>{s.active ? "사용중" : "사용중지"}</StatusPill>
                    </Btn>
                  </td>
                  <td className={TD}>
                    <Btn size="sm" onClick={() => setEditing(s)}>
                      편집
                    </Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {sites.length === 0 ? <EmptyState icon={Search} text="검색 결과가 없습니다." /> : null}
        </div>
      </Card>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <Card title="별칭 매핑" bodyClassName="p-0">
          <div className="flex flex-wrap items-end gap-2 border-b border-line px-4 py-3">
            <Field label="이형 표기" className="min-w-40 flex-1">
              <Input
                className="h-7 text-[11px]"
                placeholder="예: 평택 HT2 신축현장"
                value={aliasRaw}
                onChange={(e) => setAliasRaw(e.target.value)}
              />
            </Field>
            <Field label="표준 현장" className="min-w-44 flex-1">
              <Select className="h-7 text-[11px]" value={aliasCode} onChange={(e) => setAliasCode(e.target.value)}>
                <option value="">선택</option>
                {state.sites.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Btn
              size="sm"
              variant="primary"
              disabled={!aliasRaw.trim() || !aliasCode}
              onClick={() => {
                dispatch({ type: "ADD_ALIAS", raw: aliasRaw.trim(), code: aliasCode, source: "수동 등록" });
                setAliasRaw("");
                setAliasCode("");
              }}
            >
              <Link2 className="size-3" />
              연결
            </Btn>
          </div>
          <div className="max-h-[420px] overflow-auto">
            <table className="w-full min-w-[520px] border-collapse">
              <thead className="sticky top-0 bg-soft/90 backdrop-blur">
                <tr className="border-b border-line text-left">
                  <th className={TH}>이형 표기</th>
                  <th className={TH}>표준 현장</th>
                  <th className={TH}>등록 경로</th>
                  <th className={TH}>등록일</th>
                  <th className={cn(TH, "w-10")} />
                </tr>
              </thead>
              <tbody>
                {state.aliases.map((a) => (
                  <tr key={a.id} className="border-b border-line/70 last:border-0 hover:bg-soft/40">
                    <td className={cn(TD, "text-muted")}>{a.raw}</td>
                    <td className={cn(TD, "font-medium")}>→ {siteName(a.code, state.sites)}</td>
                    <td className={TD}>
                      <StatusPill tone={a.source === "업로드 등록" ? "primary" : "neutral"}>{a.source}</StatusPill>
                    </td>
                    <td className={cn(TD, "tabular-nums text-muted")}>{a.createdAt}</td>
                    <td className={TD}>
                      <Btn
                        size="sm"
                        variant="ghost"
                        className="px-1.5"
                        aria-label="별칭 삭제"
                        onClick={() => dispatch({ type: "REMOVE_ALIAS", id: a.id })}
                      >
                        <Trash2 className="size-3.5" />
                      </Btn>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {state.aliases.length === 0 ? <EmptyState icon={Link2} text="등록된 별칭이 없습니다." /> : null}
          </div>
        </Card>

        <Card title="미매핑 값" bodyClassName="p-0">
          {state.unmapped.length === 0 ? (
            <EmptyState icon={ShieldAlert} text="표준코드에 연결되지 않은 표기가 없습니다." />
          ) : (
            <ul className="divide-y divide-line">
              {state.unmapped.map((u) => (
                <li key={u} className="flex flex-wrap items-center gap-2 px-4 py-3">
                  <span className="min-w-40 flex-1 text-[12px] font-medium text-ink">{u}</span>
                  <span className="font-mono text-[10px] text-muted">{normalizeKey(u)}</span>
                  <Select
                    className="h-7 w-52 text-[11px]"
                    value={unmappedTarget[u] ?? ""}
                    onChange={(e) => setUnmappedTarget((p) => ({ ...p, [u]: e.target.value }))}
                  >
                    <option value="">표준 현장 선택</option>
                    {state.sites.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                  </Select>
                  <Btn
                    size="sm"
                    variant="soft"
                    disabled={!unmappedTarget[u]}
                    onClick={() => dispatch({ type: "ADD_ALIAS", raw: u, code: unmappedTarget[u], source: "수동 등록" })}
                  >
                    연결
                  </Btn>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Modal
        open={!!editing}
        title="현장 정보 편집"
        onClose={() => setEditing(null)}
        width="max-w-md"
        footer={
          <>
            <Btn onClick={() => setEditing(null)}>취소</Btn>
            <Btn
              variant="primary"
              disabled={!editing?.name.trim()}
              onClick={() => {
                if (!editing) return;
                dispatch({
                  type: "UPDATE_SITE",
                  code: editing.code,
                  patch: { name: editing.name.trim(), kind: editing.kind, active: editing.active },
                });
                setEditing(null);
              }}
            >
              저장
            </Btn>
          </>
        }
      >
        {editing ? (
          <div className="grid gap-3">
            <Field label="표준코드">
              <Input value={editing.code} disabled />
            </Field>
            <Field label="현장명">
              <Input
                value={editing.name}
                onChange={(e) => setEditing((s) => (s ? { ...s, name: e.target.value } : s))}
              />
            </Field>
            <Field label="정규화 키">
              <Input value={normalizeKey(editing.name)} disabled />
            </Field>
            <Field label="구분">
              <Select
                value={editing.kind}
                onChange={(e) => setEditing((s) => (s ? { ...s, kind: e.target.value as SiteKind } : s))}
              >
                <option value="일반현장">일반현장</option>
                <option value="하이테크">하이테크</option>
              </Select>
            </Field>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={creating}
        title="현장 추가"
        onClose={() => setCreating(false)}
        width="max-w-md"
        footer={
          <>
            <Btn onClick={() => setCreating(false)}>취소</Btn>
            <Btn
              variant="primary"
              disabled={newSiteInvalid}
              onClick={() => {
                dispatch({
                  type: "ADD_SITE",
                  site: {
                    code: newSite.code.trim().toUpperCase(),
                    name: newSite.name.trim(),
                    kind: newSite.kind,
                    active: true,
                  },
                });
                setNewSite({ code: "", name: "", kind: "일반현장" });
                setCreating(false);
              }}
            >
              추가
            </Btn>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label="표준코드" hint="(영문·숫자·하이픈)">
            <Input
              value={newSite.code}
              placeholder="예: PT-HT4"
              onChange={(e) => setNewSite((s) => ({ ...s, code: e.target.value }))}
            />
          </Field>
          <Field label="현장명">
            <Input
              value={newSite.name}
              placeholder="예: 평택 하이테크 4현장"
              onChange={(e) => setNewSite((s) => ({ ...s, name: e.target.value }))}
            />
          </Field>
          <Field label="구분">
            <Select
              value={newSite.kind}
              onChange={(e) => setNewSite((s) => ({ ...s, kind: e.target.value as SiteKind }))}
            >
              <option value="일반현장">일반현장</option>
              <option value="하이테크">하이테크</option>
            </Select>
          </Field>
          {codeTaken ? <p className="text-[12px] font-medium text-red-600">이미 사용 중인 표준코드입니다.</p> : null}
        </div>
      </Modal>
    </>
  );
}
