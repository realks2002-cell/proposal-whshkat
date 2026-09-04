"use client";

import { useRef, useState } from "react";
import {
  Plus, Trash2, Upload, FileDown, Boxes, Building2, Factory, Users, CheckCircle2, X,
} from "lucide-react";
import { useDemo, customerName, manufacturerName } from "@/lib/demo/store";
import {
  type Customer, type Manufacturer, type Project, type Currency, type Lang,
  langLabel, ROLE_LABEL, PERMISSIONS, ROLE_PERMS, type User,
} from "@/lib/demo/data";
import { importProjectsFile, exportProjectTemplate } from "@/lib/demo/excel";
import { Card, PageHeader, StatusPill, Btn, EmptyState } from "@/components/demo/ui";

type Tab = "projects" | "customers" | "manufacturers" | "users";
const TABS: { key: Tab; label: string; icon: typeof Boxes }[] = [
  { key: "projects", label: "선번(Project)", icon: Boxes },
  { key: "customers", label: "고객사", icon: Building2 },
  { key: "manufacturers", label: "제조사", icon: Factory },
  { key: "users", label: "사용자·권한", icon: Users },
];

export default function MastersPage() {
  const [tab, setTab] = useState<Tab>("projects");
  return (
    <div className="space-y-5">
      <PageHeader title="기준정보 관리" desc="고객이 직접 관리하는 마스터 데이터. 선번·고객사·제조사·사용자 등록/수정/삭제 + 엑셀 일괄 이관." />
      <div className="flex flex-wrap gap-1 border-b border-[#E2E2E2]">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key} onClick={() => setTab(t.key)}
              className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] font-medium transition-colors ${
                active ? "border-[#326891] text-[#326891]" : "border-transparent text-[#6B7280] hover:text-[#121212]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          );
        })}
      </div>
      {tab === "projects" && <ProjectsTab />}
      {tab === "customers" && <CustomersTab />}
      {tab === "manufacturers" && <ManufacturersTab />}
      {tab === "users" && <UsersTab />}
    </div>
  );
}

function Th({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-2.5 text-left font-semibold ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}
function DelBtn({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="rounded-[2px] p-1.5 text-[#9CA3AF] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>;
}
function Inp(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]" />;
}

// ── 선번 + 엑셀 업로드 ──
function ProjectsTab() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);
  const [importInfo, setImportInfo] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const projects = await importProjectsFile(f, state.customers, state.manufacturers);
      if (projects.length === 0) { setImportInfo("⚠ 유효한 행이 없습니다. 양식을 확인하세요."); return; }
      dispatch({ type: "IMPORT_PROJECTS", projects });
      setImportInfo(`✓ 엑셀에서 선번 ${projects.length}건을 일괄 등록했습니다.`);
    } catch {
      setImportInfo("⚠ 파일을 읽지 못했습니다. .xlsx 형식인지 확인하세요.");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-[#6B7280]">선번 = 무역 건별 관리번호(Project). 견적·발주·선적이 선번 단위로 묶입니다.</p>
        <div className="flex flex-wrap gap-2">
          <Btn variant="outline" size="sm" onClick={exportProjectTemplate}><FileDown className="h-3.5 w-3.5" /> 업로드 양식</Btn>
          <Btn variant="outline" size="sm" onClick={() => fileRef.current?.click()}><Upload className="h-3.5 w-3.5" /> 엑셀 일괄 업로드</Btn>
          <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={onFile} className="hidden" />
          <Btn size="sm" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 선번 등록</Btn>
        </div>
      </div>

      {importInfo && (
        <div className="flex items-center gap-2 rounded-[2px] border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12px] text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" /> {importInfo}
        </div>
      )}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead><tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>선번코드</Th><Th>프로젝트명</Th><Th>고객사</Th><Th>제조사</Th><Th>인코텀즈</Th><Th>통화</Th><Th>상태</Th><Th /></tr></thead>
            <tbody>
              {state.projects.map((p) => (
                <tr key={p.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                  <Td className="font-mono font-medium">{p.code}</Td>
                  <Td>{p.name}</Td>
                  <Td className="text-[#4B5563]">{customerName(state, p.customerId)}</Td>
                  <Td className="text-[#4B5563]">{manufacturerName(state, p.manufacturerId)}</Td>
                  <Td className="text-[#4B5563]">{p.incoterms}</Td>
                  <Td>{p.currency}</Td>
                  <Td><StatusPill tone={p.status === "active" ? "success" : "neutral"}>{p.status === "active" ? "진행" : "종료"}</StatusPill></Td>
                  <Td className="text-right"><DelBtn onClick={() => { if (confirm(`${p.code} 삭제?`)) dispatch({ type: "DELETE_PROJECT", id: p.id }); }} /></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {open && <ProjectForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function ProjectForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const [f, setF] = useState({
    code: "PJ-2607-010", name: "", customerId: state.customers[0]?.id ?? "",
    manufacturerId: state.manufacturers[0]?.id ?? "", incoterms: "FOB Busan", currency: "USD" as Currency,
  });
  function save() {
    if (!f.name.trim()) { alert("프로젝트명을 입력하세요."); return; }
    const p: Project = { id: "p" + Date.now(), ...f, status: "active" };
    dispatch({ type: "ADD_PROJECT", project: p });
    onClose();
  }
  return (
    <Modal title="선번 등록" onClose={onClose}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <L label="선번코드"><Inp value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} /></L>
          <L label="통화">
            <select value={f.currency} onChange={(e) => setF({ ...f, currency: e.target.value as Currency })} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
              {["USD", "JPY", "CNY", "KRW"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </L>
        </div>
        <L label="프로젝트명"><Inp value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="예: Sakura 정밀부품 2차" /></L>
        <div className="grid grid-cols-2 gap-3">
          <L label="고객사">
            <select value={f.customerId} onChange={(e) => setF({ ...f, customerId: e.target.value })} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
              {state.customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </L>
          <L label="제조사">
            <select value={f.manufacturerId} onChange={(e) => setF({ ...f, manufacturerId: e.target.value })} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
              {state.manufacturers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </L>
        </div>
        <L label="인코텀즈"><Inp value={f.incoterms} onChange={(e) => setF({ ...f, incoterms: e.target.value })} /></L>
      </div>
      <FormFooter onClose={onClose} onSave={save} />
    </Modal>
  );
}

// ── 고객사 ──
function CustomersTab() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex justify-end"><Btn size="sm" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 고객사 등록</Btn></div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead><tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>고객사명</Th><Th>국가</Th><Th>언어</Th><Th>담당자</Th><Th>이메일</Th><Th /></tr></thead>
            <tbody>
              {state.customers.map((c) => (
                <tr key={c.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                  <Td className="font-medium">{c.name}</Td><Td>{c.country}</Td><Td>{langLabel[c.lang]}</Td>
                  <Td className="text-[#4B5563]">{c.contact}</Td><Td className="font-mono text-[#4B5563]">{c.email}</Td>
                  <Td className="text-right"><DelBtn onClick={() => { if (confirm(`${c.name} 삭제?`)) dispatch({ type: "DELETE_CUSTOMER", id: c.id }); }} /></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {state.customers.length === 0 && <EmptyState title="고객사가 없습니다" />}
      </Card>
      {open && <CustomerForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function CustomerForm({ onClose }: { onClose: () => void }) {
  const { dispatch } = useDemo();
  const [f, setF] = useState({ name: "", country: "일본", lang: "ja" as Lang, contact: "", email: "" });
  function save() {
    if (!f.name.trim()) { alert("고객사명을 입력하세요."); return; }
    const c: Customer = { id: "c" + Date.now(), ...f };
    dispatch({ type: "ADD_CUSTOMER", customer: c });
    onClose();
  }
  return (
    <Modal title="고객사 등록" onClose={onClose}>
      <div className="space-y-3">
        <L label="고객사명"><Inp value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></L>
        <div className="grid grid-cols-2 gap-3">
          <L label="국가"><Inp value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} /></L>
          <L label="언어">
            <select value={f.lang} onChange={(e) => setF({ ...f, lang: e.target.value as Lang })} className="h-10 w-full rounded-[2px] border border-[#E2E2E2] bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#326891]">
              {(["ja", "en", "zh", "ko"] as Lang[]).map((l) => <option key={l} value={l}>{langLabel[l]}</option>)}
            </select>
          </L>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <L label="담당자"><Inp value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} /></L>
          <L label="이메일"><Inp value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></L>
        </div>
      </div>
      <FormFooter onClose={onClose} onSave={save} />
    </Modal>
  );
}

// ── 제조사 ──
function ManufacturersTab() {
  const { state, dispatch } = useDemo();
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex justify-end"><Btn size="sm" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" /> 제조사 등록</Btn></div>
      <Card>
        <table className="w-full text-[13px] whitespace-nowrap">
          <thead><tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>제조사명</Th><Th>국가</Th><Th>주력 품목</Th><Th /></tr></thead>
          <tbody>
            {state.manufacturers.map((m) => (
              <tr key={m.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                <Td className="font-medium">{m.name}</Td><Td>{m.country}</Td><Td className="text-[#4B5563]">{m.item}</Td>
                <Td className="text-right"><DelBtn onClick={() => { if (confirm(`${m.name} 삭제?`)) dispatch({ type: "DELETE_MANUFACTURER", id: m.id }); }} /></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {open && <ManufacturerForm onClose={() => setOpen(false)} />}
    </div>
  );
}

function ManufacturerForm({ onClose }: { onClose: () => void }) {
  const { dispatch } = useDemo();
  const [f, setF] = useState({ name: "", country: "한국", item: "" });
  function save() {
    if (!f.name.trim()) { alert("제조사명을 입력하세요."); return; }
    const m: Manufacturer = { id: "m" + Date.now(), ...f };
    dispatch({ type: "ADD_MANUFACTURER", manufacturer: m });
    onClose();
  }
  return (
    <Modal title="제조사 등록" onClose={onClose}>
      <div className="space-y-3">
        <L label="제조사명"><Inp value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></L>
        <div className="grid grid-cols-2 gap-3">
          <L label="국가"><Inp value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} /></L>
          <L label="주력 품목"><Inp value={f.item} onChange={(e) => setF({ ...f, item: e.target.value })} /></L>
        </div>
      </div>
      <FormFooter onClose={onClose} onSave={save} />
    </Modal>
  );
}

// ── 사용자·권한 ──
function UsersTab() {
  const { state, dispatch } = useDemo();
  const roles: User["role"][] = ["admin", "sales", "logistics", "finance"];
  const permTone = (v: string) => (v === "edit" ? "success" : v === "view" ? "info" : "neutral") as "success" | "info" | "neutral";
  const permLabel: Record<string, string> = { edit: "편집", view: "조회", none: "—" };
  return (
    <div className="space-y-5">
      <Card>
        <div className="border-b border-[#E2E2E2] px-4 py-2.5"><h2 className="text-sm font-semibold tracking-tight">사용자 계정</h2></div>
        <table className="w-full text-[13px] whitespace-nowrap">
          <thead><tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>이름</Th><Th>이메일</Th><Th>역할</Th><Th>상태</Th><Th /></tr></thead>
          <tbody>
            {state.users.map((u) => (
              <tr key={u.id} className="border-t border-[#E2E2E2] hover:bg-[#F7F7F5]/60">
                <Td className="font-medium">{u.name}</Td><Td className="font-mono text-[#4B5563]">{u.email}</Td>
                <Td><StatusPill tone="primary">{ROLE_LABEL[u.role]}</StatusPill></Td>
                <Td><StatusPill tone={u.active ? "success" : "neutral"}>{u.active ? "활성" : "비활성"}</StatusPill></Td>
                <Td className="text-right"><Btn size="sm" variant="outline" onClick={() => dispatch({ type: "TOGGLE_USER", id: u.id })}>{u.active ? "비활성화" : "활성화"}</Btn></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <div className="border-b border-[#E2E2E2] px-4 py-2.5"><h2 className="text-sm font-semibold tracking-tight">역할별 권한 매트릭스</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] whitespace-nowrap">
            <thead>
              <tr className="border-b-2 border-[#121212] text-[11px] font-bold text-[#121212]"><Th>역할</Th>{PERMISSIONS.map((p) => <Th key={p} className="text-center">{p}</Th>)}</tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r} className="border-t border-[#E2E2E2]">
                  <Td className="font-semibold">{ROLE_LABEL[r]}</Td>
                  {PERMISSIONS.map((p) => (
                    <Td key={p} className="text-center"><StatusPill tone={permTone(ROLE_PERMS[r][p])}>{permLabel[ROLE_PERMS[r][p]]}</StatusPill></Td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── 공용 모달/폼 ──
function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[#E2E2E2] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#E2E2E2] px-4 py-3">
          <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
          <button onClick={onClose} className="rounded-[2px] p-1 text-[#6B7280] hover:bg-[#F7F7F5]"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
function L({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1 block text-[12px] font-semibold text-[#121212]">{label}</span>{children}</label>;
}
function FormFooter({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  return <div className="mt-5 flex justify-end gap-2"><Btn variant="outline" onClick={onClose}>취소</Btn><Btn onClick={onSave}>저장</Btn></div>;
}
