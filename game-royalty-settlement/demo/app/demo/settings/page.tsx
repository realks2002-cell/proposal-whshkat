"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Plus, Users, Coins, ListChecks } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import {
  FX_SOURCE, MENUS, QUARTERS, SEED_FX, STD_FIELDS, type Currency, type Template,
} from "@/lib/demo/data";
import { Badge, Button, Checkbox, Field, Modal, Panel, Select, Th, Td, Toggle, inputCls } from "@/components/demo/ui";
import { PageHead, Tabs } from "@/components/demo/shell";

type Tab = "accounts" | "templates" | "fx" | "fields";
const CURRENCIES: Currency[] = ["KRW", "USD", "JPY", "EUR"];

export default function SettingsPage() {
  const { accounts, templates, togglePerm, toggleConfirm, addTemplate, notify } = useDemo();
  const [tab, setTab] = useState<Tab>("accounts");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", region: "", currency: "USD" as Currency, file: "", columns: "", note: "" });

  const cols = form.columns.split(",").map((c) => c.trim()).filter(Boolean);
  const canAdd = form.name.trim().length > 1 && form.file.trim().length > 3 && cols.length >= 3;

  const create = () => {
    const t: Template = {
      id: `tpl_${Date.now().toString(36)}`,
      name: form.name.trim(),
      region: form.region.trim() || "기타",
      currency: form.currency,
      file: form.file.trim(),
      columns: cols,
      note: form.note.trim(),
    };
    addTemplate(t);
    setOpen(false);
    setForm({ name: "", region: "", currency: "USD", file: "", columns: "", note: "" });
    notify(`${t.name} 양식을 추가했습니다`);
  };

  return (
    <>
      <PageHead title="설정" meta={<span>계정 권한 · 보고서 양식 · 환율 · 표준 항목</span>} />

      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        items={[
          { k: "accounts", label: "계정 · 권한", count: accounts.length },
          { k: "templates", label: "보고서 양식", count: templates.length },
          { k: "fx", label: "환율", count: QUARTERS.length },
          { k: "fields", label: "표준 항목", count: STD_FIELDS.length },
        ]}
      />

      {tab === "accounts" && (
        <Panel title="계정 · 권한" desc="메뉴 접근 권한과 정산 확정 권한을 관리합니다" bodyClass="scroll-x">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr>
                <Th><span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />사용자</span></Th>
                <Th className="w-[112px]">역할</Th>
                {MENUS.map((m) => <Th key={m} align="center" className="w-[86px]">{m}</Th>)}
                <Th align="center" className="w-[96px]">정산 확정</Th>
                <Th className="w-[136px]">최근 접속</Th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((a) => (
                <tr key={a.id} className="hover:bg-page">
                  <Td>
                    <span className="block text-[12px] font-semibold">{a.name}</span>
                    <span className="block font-mono text-[11px] text-muted">{a.email}</span>
                  </Td>
                  <Td><Badge tone={a.role === "부서장" ? "primary" : "neutral"}>{a.role}</Badge></Td>
                  {MENUS.map((m) => (
                    <Td key={m} align="center">
                      <span className="inline-flex justify-center">
                        <Checkbox checked={a.view.includes(m)} label={`${a.name} ${m} 권한`} onChange={() => togglePerm(a.id, m)} />
                      </span>
                    </Td>
                  ))}
                  <Td align="center">
                    <span className="inline-flex justify-center">
                      <Toggle on={a.confirm} label={`${a.name} 정산 확정 권한`} onChange={() => toggleConfirm(a.id)} />
                    </span>
                  </Td>
                  <Td className="font-mono text-muted">{a.lastLogin}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}

      {tab === "templates" && (
        <Panel
          title="보고서 양식"
          desc="정산 대상이 요구하는 양식을 등록해 두면 보고서가 해당 서식으로 발행됩니다"
          right={<Button onClick={() => setOpen(true)}><Plus className="h-[14px] w-[14px]" />양식 추가</Button>}
          bodyClass="grid gap-px bg-line sm:grid-cols-2"
        >
          {templates.map((t) => (
            <div key={t.id} className="bg-surface p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{t.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">{t.file}</p>
                </div>
                <Badge tone="primary">{t.currency}</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {t.columns.map((c) => (
                  <span key={c} className="rounded-[5px] border border-line bg-page px-1.5 py-0.5 text-[11px] text-muted-strong">{c}</span>
                ))}
              </div>
              {t.note && <p className="mt-2.5 text-[11px] text-muted">{t.note}</p>}
            </div>
          ))}
        </Panel>
      )}

      {tab === "fx" && (
        <Panel title="분기 적용 환율" desc="분기별 고시 환율을 고정해 정산 결과가 재계산되지 않도록 합니다" bodyClass="scroll-x">
          <table className="w-full min-w-[620px] border-collapse">
            <thead>
              <tr>
                <Th className="w-[112px]"><span className="inline-flex items-center gap-1.5"><Coins className="h-3.5 w-3.5" />분기</span></Th>
                {CURRENCIES.map((c) => <Th key={c} align="right" className="w-[112px]">{c}</Th>)}
                <Th>적용 기준</Th>
              </tr>
            </thead>
            <tbody>
              {QUARTERS.map((q) => (
                <tr key={q} className="hover:bg-page">
                  <Td className="font-semibold">{q}</Td>
                  {CURRENCIES.map((c) => (
                    <Td key={c} align="right">{SEED_FX[q][c].toLocaleString("ko-KR", { maximumFractionDigits: 3 })}</Td>
                  ))}
                  <Td className="text-muted">{FX_SOURCE[q]}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}

      {tab === "fields" && (
        <Panel title="시스템 표준 항목" desc="모든 채널의 원본 열이 이 항목으로 변환되어 저장됩니다" bodyClass="divide-y divide-line">
          {STD_FIELDS.map((f) => (
            <div key={f.key} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <ListChecks className={clsx("h-4 w-4 shrink-0", f.required ? "text-primary" : "text-muted")} />
              <div className="min-w-[160px] flex-1">
                <p className="text-[13px] font-semibold">{f.label}</p>
                <p className="text-[11px] text-muted">{f.hint}</p>
              </div>
              <span className="font-mono text-[11px] text-muted">{f.key}</span>
              <Badge tone={f.required ? "danger" : "neutral"}>{f.required ? "필수" : "선택"}</Badge>
            </div>
          ))}
        </Panel>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="보고서 양식 추가" width={520}>
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="양식명" required>
              <input className={inputCls} value={form.name} placeholder="예: CN Developer Statement" onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field label="지역">
              <input className={inputCls} value={form.region} placeholder="예: 중국" onChange={(e) => setForm({ ...form, region: e.target.value })} />
            </Field>
            <Field label="지급 통화">
              <Select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as Currency })}>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="파일명" required>
              <input className={inputCls} value={form.file} placeholder="royalty_report_CN_v1.xlsx" onChange={(e) => setForm({ ...form, file: e.target.value })} />
            </Field>
          </div>
          <Field label="컬럼 구성" required hint="보고서에 출력할 열을 쉼표로 구분해 입력 (3개 이상)">
            <textarea
              rows={3}
              className={clsx(inputCls, "h-auto py-2 leading-relaxed")}
              placeholder="타이틀, 판매수량, 순매출, 요율, 로열티, 분기"
              value={form.columns}
              onChange={(e) => setForm({ ...form, columns: e.target.value })}
            />
          </Field>
          <Field label="비고">
            <input className={inputCls} value={form.note} placeholder="예: 원천세 10% 별도 표기" onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </Field>
          {cols.length > 0 && (
            <div className="flex flex-wrap gap-1.5 rounded-[5px] border border-line bg-page px-3 py-2.5">
              {cols.map((c) => <Badge key={c} tone="primary">{c}</Badge>)}
            </div>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" onClick={() => setOpen(false)}>취소</Button>
            <Button disabled={!canAdd} onClick={create}>양식 추가</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
