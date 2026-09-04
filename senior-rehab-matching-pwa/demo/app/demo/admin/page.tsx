"use client";

import { useMemo, useState } from "react";
import { Search, UserRound, CircleAlert } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { THERAPISTS, FUNNEL, SOURCES, DEPOSIT, won, type Lead, type Stage } from "@/lib/demo/data";
import { Panel, Stat, Th, Td, Badge, Button, Modal, Select } from "@/components/demo/ui";

const STAGES: Stage[] = ["신청", "확인", "배정", "계약"];

export default function AdminDemo() {
  const { leads, setStage, assign, setMemo, notify } = useDemo();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<Stage | "전체">("전체");
  const [openId, setOpenId] = useState<string | null>(null);
  const [assignFor, setAssignFor] = useState<Lead | null>(null);

  const rows = useMemo(() => leads.filter((l) => {
    if (tab !== "전체" && l.stage !== tab) return false;
    const s = q.trim();
    if (!s) return true;
    return l.senior.includes(s) || l.guardian.includes(s) || l.code.includes(s) || l.phone.includes(s);
  }), [leads, tab, q]);

  const paid = leads.filter((l) => l.pay === "결제완료").length;
  const failed = leads.filter((l) => l.pay === "결제실패").length;
  const waiting = leads.filter((l) => l.pay === "결제완료" && !l.therapistId).length;
  const unhandled = leads.filter((l) => l.stage === "신청").length;
  const cur = leads.find((l) => l.id === openId) ?? null;
  const maxFunnel = FUNNEL[0].v;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-5">
      {unhandled > 0 && (
        <div className="mb-4 flex items-center gap-2.5 rounded-[5px] border border-accent/40 bg-accent-soft px-4 py-3">
          <CircleAlert className="h-4 w-4 shrink-0 text-accent" />
          <p className="text-[13px] text-ink">확인하지 않은 신규 신청 <b className="text-accent">{unhandled}건</b>이 있습니다.</p>
          <button onClick={() => setTab("신청")} className="ml-auto rounded-[5px] bg-accent px-3 py-1.5 text-[12px] font-semibold text-white">바로 보기</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="전체 신청" value={`${leads.length}건`} />
        <Stat label="계약금 결제" value={`${paid}건`} sub={`${won(paid * DEPOSIT)}원`} tone="success" />
        <Stat label="결제 실패" value={`${failed}건`} sub="재시도 안내 발송됨" tone="danger" />
        <Stat label="배정 대기" value={`${waiting}건`} tone="warning" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        <Panel title="고객 관리" desc="신청 접수부터 계약까지 상태를 관리합니다"
          right={
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="이름 · 접수번호 · 연락처"
                className="w-56 rounded-[5px] border border-line bg-white py-1.5 pl-8 pr-3 text-[12px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          }>
          <div className="flex gap-1 border-b border-line px-3 pb-2 pt-2">
            {(["전체", ...STAGES] as const).map((s) => {
              const n = s === "전체" ? leads.length : leads.filter((l) => l.stage === s).length;
              return (
                <button key={s} onClick={() => setTab(s)}
                  className={`rounded-[5px] px-3 py-1.5 text-[12px] font-semibold transition-colors ${tab === s ? "bg-primary text-white" : "text-muted hover:bg-soft"}`}>
                  {s} <span className="opacity-70">{n}</span>
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line bg-soft">
                  <Th>접수번호</Th><Th>어르신</Th><Th>지역 · 질환</Th><Th>보호자</Th>
                  <Th>결제</Th><Th>상태</Th><Th>담당 선생님</Th><Th align="right">조치</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const t = THERAPISTS.find((x) => x.id === l.therapistId);
                  return (
                    <tr key={l.id} className="border-b border-line last:border-0 hover:bg-soft/60">
                      <Td><button onClick={() => setOpenId(l.id)} className="font-medium text-primary hover:underline">{l.code}</button></Td>
                      <Td><span className="font-medium text-ink">{l.senior}</span> <span className="text-muted">{l.age}세</span></Td>
                      <Td>{l.region} · {l.disease}</Td>
                      <Td>{l.guardian}<br /><span className="text-muted">{l.phone}</span></Td>
                      <Td><Badge tone={l.pay === "결제완료" ? "success" : l.pay === "결제실패" ? "danger" : "neutral"}>{l.pay}</Badge></Td>
                      <Td>
                        <Select value={l.stage} onChange={(e) => { setStage(l.id, e.target.value as Stage); notify(`${l.senior} 어르신 상태를 ${e.target.value}(으)로 변경했습니다`); }} className="w-[86px]">
                          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </Select>
                      </Td>
                      <Td>{t ? <span className="font-medium text-ink">{t.name}</span> : <span className="text-muted">—</span>}</Td>
                      <Td align="right"><Button variant={t ? "ghost" : "primary"} size="sm" onClick={() => setAssignFor(l)}>{t ? "변경" : "배정"}</Button></Td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr><Td colSpan={8} align="center"><span className="block py-10 text-muted">해당하는 신청 건이 없습니다</span></Td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="전환 퍼널" desc="최근 7일">
            <div className="space-y-2.5 p-4">
              {FUNNEL.map((f, i) => (
                <div key={f.k}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] text-muted">{f.k}</span>
                    <span className="text-[12px] font-bold tabular-nums text-ink">
                      {f.v.toLocaleString()}
                      {i > 0 && <span className="ml-1.5 font-medium text-muted">{Math.round((f.v / FUNNEL[i - 1].v) * 100)}%</span>}
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-soft">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(f.v / maxFunnel) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="광고 소재별 성과" desc="UTM 기준">
            <table className="w-full">
              <thead><tr className="border-b border-line bg-soft"><Th>소재</Th><Th align="right">방문</Th><Th align="right">결제</Th><Th align="right">전환율</Th></tr></thead>
              <tbody>
                {SOURCES.map((s) => (
                  <tr key={s.k} className="border-b border-line last:border-0">
                    <Td><span className="font-mono text-[11px]">{s.k}</span></Td>
                    <Td align="right">{s.visit.toLocaleString()}</Td>
                    <Td align="right">{s.pay}</Td>
                    <Td align="right"><span className="font-semibold text-primary">{((s.pay / s.visit) * 100).toFixed(1)}%</span></Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </div>

      <Modal open={!!cur} onClose={() => setOpenId(null)} title={cur ? `${cur.code} · ${cur.senior} 어르신` : ""}>
        {cur && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 rounded-[5px] border border-line bg-soft p-3.5">
              {[["보호자", `${cur.guardian} · ${cur.phone}`], ["어르신", `${cur.senior} (${cur.age}세)`],
                ["지역", cur.region], ["질환", cur.disease], ["재활 목적", cur.goal], ["거동", cur.mobility],
                ["유입 소재", cur.source], ["접수 시각", cur.createdAt]].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[11px] text-muted">{k}</p>
                  <p className="text-[12px] font-medium text-ink">{v}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-[12px] font-semibold text-ink">상담 메모</p>
              <textarea value={cur.memo} onChange={(e) => setMemo(cur.id, e.target.value)} rows={3}
                placeholder="통화·카톡으로 나눈 내용을 기록해 두면 다른 담당자도 맥락을 알 수 있습니다"
                className="w-full resize-none rounded-[5px] border border-line bg-white px-3 py-2 text-[12px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>

            <div>
              <p className="mb-1.5 text-[12px] font-semibold text-ink">변경 이력</p>
              <div className="max-h-48 overflow-y-auto rounded-[5px] border border-line">
                {cur.history.slice().reverse().map((h, i) => (
                  <div key={i} className="flex items-baseline gap-3 border-b border-line px-3 py-2 last:border-0">
                    <span className="shrink-0 font-mono text-[11px] text-muted">{h.at}</span>
                    <span className="flex-1 text-[12px] text-ink">{h.text}</span>
                    <span className="shrink-0 text-[11px] text-muted">{h.by}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!assignFor} onClose={() => setAssignFor(null)} title={assignFor ? `선생님 배정 · ${assignFor.senior} 어르신 (${assignFor.region})` : ""}>
        {assignFor && (
          <div className="space-y-2">
            {THERAPISTS.slice().sort((a, b) => {
              const am = a.regions.includes(assignFor.region) ? 0 : 1;
              const bm = b.regions.includes(assignFor.region) ? 0 : 1;
              return am - bm || a.load / a.capacity - b.load / b.capacity;
            }).map((t) => {
              const match = t.regions.includes(assignFor.region);
              const full = t.load >= t.capacity;
              return (
                <div key={t.id} className={`flex items-center gap-3 rounded-[5px] border p-3 ${match ? "border-primary-line bg-primary-soft/40" : "border-line bg-white"}`}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white"><UserRound className="h-4 w-4 text-muted" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-ink">{t.name} <span className="font-normal text-muted">{t.license} · 경력 {t.years}년</span></p>
                    <p className="mt-0.5 text-[11px] text-muted">담당 지역 {t.regions.join("·")} · 가능 시간 {t.slots.join("·")}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className={`text-[12px] font-bold tabular-nums ${full ? "text-danger" : "text-ink"}`}>{t.load} / {t.capacity}</p>
                    <p className="text-[10px] text-muted">담당 고객</p>
                  </div>
                  <Button size="sm" variant={match && !full ? "primary" : "ghost"} disabled={full}
                    onClick={() => { assign(assignFor.id, t.id); notify(`${assignFor.senior} 어르신에게 ${t.name} 선생님을 배정했습니다`); setAssignFor(null); }}>
                    {full ? "정원" : "배정"}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </Modal>
    </div>
  );
}
