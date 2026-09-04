"use client";

import { useMemo, useState } from "react";
import { PackagePlus, Sparkles, Factory } from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import { useToast } from "../toast";
import {
  DEMO_TODAY,
  fmtWon,
  type PurchaseOrder,
} from "@/lib/demo-eden/data";
import {
  PageHeader,
  Card,
  SectionTitle,
  Field,
  Select,
  Button,
  Badge,
  StatusBadge,
  Table,
  Th,
  Td,
} from "../ui";

const STATUS_TONE = { 대기: "wait", 발주: "progress", 입고: "done" } as const;

export default function OrdersScreen() {
  const { state, addPO } = useDemo();
  const toast = useToast();
  const [projectId, setProjectId] = useState("");
  const [smId, setSmId] = useState("");

  const projectName = (id: string) => state.projects.find((p) => p.id === id)?.code ?? id;

  const project = state.projects.find((p) => p.id === projectId) ?? null;
  const sm = state.steelmakers.find((s) => s.id === smId) ?? null;

  const preview = useMemo(() => {
    if (!project || !sm) return null;
    const material = sm.unitPrice * project.tonnage * 1000;
    const freight = sm.freight * project.tonnage;
    return { tonnage: project.tonnage, material, freight, amount: material + freight };
  }, [project, sm]);

  const submit = () => {
    if (!project || !sm || !preview) return;
    const po: PurchaseOrder = {
      id: `PO-${project.code.replace("EDN-", "")}-${state.pos.length + 1}`,
      projectId: project.id,
      steelmaker: sm.name,
      tonnage: preview.tonnage,
      amount: preview.amount,
      status: "발주",
      date: DEMO_TODAY,
    };
    addPO(po);
    toast(`${sm.name} 발주서 생성 완료 · ${fmtWon(preview.amount)}`);
    setProjectId("");
    setSmId("");
  };

  return (
    <div className="space-y-5">
      <PageHeader title="발주 관리" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <SectionTitle right={<span className="text-[11px] text-muted">{state.pos.length}건</span>}>발주 목록</SectionTitle>
          <Table>
            <thead>
              <tr>
                <Th>PO번호</Th>
                <Th>프로젝트</Th>
                <Th>제강사</Th>
                <Th className="text-right">톤수</Th>
                <Th className="text-right">금액</Th>
                <Th>상태</Th>
                <Th>발주일</Th>
              </tr>
            </thead>
            <tbody>
              {state.pos.map((po) => (
                <tr key={po.id}>
                  <Td className="font-semibold text-primary">{po.id}</Td>
                  <Td>{projectName(po.projectId)}</Td>
                  <Td className="font-medium">{po.steelmaker}</Td>
                  <Td className="text-right tabular-nums">{po.tonnage}t</Td>
                  <Td className="text-right font-semibold tabular-nums">{fmtWon(po.amount)}</Td>
                  <Td>
                    <StatusBadge tone={STATUS_TONE[po.status]}>{po.status}</StatusBadge>
                  </Td>
                  <Td className="text-muted">{po.date}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>

        <Card>
          <SectionTitle>
            <span className="flex items-center gap-2">
              <PackagePlus className="h-4 w-4 text-primary" />
              발주서 자동생성
            </span>
          </SectionTitle>
          <div className="space-y-3">
            <Field label="프로젝트" required>
              <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
                <option value="">수주 확정 프로젝트 선택</option>
                {state.projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} · {p.name.slice(0, 16)} ({p.tonnage}t)
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="제강사" required hint="단가·운임 비교">
              <Select value={smId} onChange={(e) => setSmId(e.target.value)}>
                <option value="">제강사 선택</option>
                {state.steelmakers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {s.unitPrice.toLocaleString()}원/kg · 리드 {s.leadDays}일
                  </option>
                ))}
              </Select>
            </Field>

            <div className="rounded-[5px] border border-line bg-soft/50 p-3">
              {preview ? (
                <div className="space-y-1.5 text-[12px]">
                  <Row label="소요 톤수" value={`${preview.tonnage}t`} />
                  <Row label="원자재 (단가×톤×1,000)" value={fmtWon(preview.material)} />
                  <Row label="운임 (운임×톤)" value={fmtWon(preview.freight)} />
                  <div className="mt-1 flex items-center justify-between border-t border-line pt-2">
                    <span className="font-semibold text-ink">발주 금액</span>
                    <span className="text-[15px] font-bold tabular-nums text-primary">{fmtWon(preview.amount)}</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 py-2 text-[12px] text-muted">
                  <Factory className="h-4 w-4" /> 프로젝트와 제강사를 선택하면 금액이 자동 계산됩니다.
                </div>
              )}
            </div>

            {sm && (
              <div className="flex items-center gap-2">
                <Badge>{sm.note}</Badge>
              </div>
            )}

            <Button className="w-full" disabled={!preview} onClick={submit}>
              <PackagePlus className="h-4 w-4" /> 발주서 생성
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-medium tabular-nums text-ink">{value}</span>
    </div>
  );
}
