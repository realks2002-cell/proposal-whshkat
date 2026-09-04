"use client";

import { useMemo, useState } from "react";
import { FileCheck2, ShieldCheck, AlertTriangle, ClipboardList, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-eden/store";
import { useToast } from "../toast";
import {
  C,
  DEMO_TODAY,
  type MtcStandard,
  type QualityRecord,
} from "@/lib/demo-eden/data";
import {
  PageHeader,
  Card,
  SectionTitle,
  KpiCard,
  Badge,
  StatusBadge,
  Field,
  Select,
  Input,
  Button,
  Table,
  Th,
  Td,
} from "../ui";

const STD_COLOR: Record<MtcStandard, string> = { KS: C.primary, JIS: C.sky, "AS/NZS": C.accent };
const RESULT_TONE = { 합격: "done", 재검: "wait", 불합격: "danger" } as const;
const CLAIM_TONE = { 접수: "wait", 조치중: "progress", 종결: "done" } as const;

// 판정 기준: 항복≥345 & 인장≥490 & 연신율≥21 → 합격
function judge(y: number, t: number, e: number): "합격" | "재검" {
  return y >= 345 && t >= 490 && e >= 21 ? "합격" : "재검";
}

export default function QualityScreen() {
  const { state, addQuality } = useDemo();
  const toast = useToast();

  const [projectId, setProjectId] = useState("");
  const [standard, setStandard] = useState<MtcStandard>("KS");
  const [heatNo, setHeatNo] = useState("");
  const [y, setY] = useState("");
  const [t, setT] = useState("");
  const [e, setE] = useState("");

  const projectCode = (id: string) => state.projects.find((p) => p.id === id)?.code ?? id;

  const kpi = useMemo(() => {
    const q = state.quality;
    const pass = q.filter((r) => r.result === "합격").length;
    const passRate = q.length > 0 ? (pass / q.length) * 100 : 0;
    const avgDefect = state.claims.length > 0 ? state.claims.reduce((s, c) => s + c.defectRate, 0) / state.claims.length : 0;
    const openClaims = state.claims.filter((c) => c.status !== "종결").length;
    return { issued: q.length, passRate, avgDefect, openClaims };
  }, [state.quality, state.claims]);

  const liveResult = useMemo(() => {
    const yn = Number(y), tn = Number(t), en = Number(e);
    if (!y || !t || !e) return null;
    return judge(yn, tn, en);
  }, [y, t, e]);

  const submit = () => {
    if (!projectId || !heatNo || !liveResult) return;
    const rec: QualityRecord = {
      id: `MTC-${projectCode(projectId).replace("EDN-", "")}-${state.quality.length + 1}`,
      projectId,
      standard,
      heatNo,
      yieldStrength: Number(y),
      tensile: Number(t),
      elongation: Number(e),
      result: liveResult,
      inspector: "박품질",
      date: DEMO_TODAY,
    };
    addQuality(rec);
    toast(`시험성적서 등록 · 판정 ${liveResult}`);
    setHeatNo("");
    setY("");
    setT("");
    setE("");
  };

  return (
    <div className="space-y-5">
      <PageHeader title="품질관리 (QMS)" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={FileCheck2} label="성적서 발행" value={`${kpi.issued}건`} sub="누적 MTC" />
        <KpiCard icon={ShieldCheck} label="합격률" value={`${kpi.passRate.toFixed(0)}%`} tone="accent" />
        <KpiCard icon={AlertTriangle} label="평균 불량률" value={`${kpi.avgDefect.toFixed(1)}%`} sub="클레임 기준" />
        <KpiCard icon={ClipboardList} label="진행 클레임" value={`${kpi.openClaims}건`} sub="종결 전" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <Card>
            <SectionTitle right={<span className="text-[11px] text-muted">{state.quality.length}건</span>}>
              시험성적서(MTC)
            </SectionTitle>
            <Table>
              <thead>
                <tr>
                  <Th>성적서번호</Th>
                  <Th>프로젝트</Th>
                  <Th>표준</Th>
                  <Th>Heat No.</Th>
                  <Th className="text-right">항복(MPa)</Th>
                  <Th className="text-right">인장(MPa)</Th>
                  <Th className="text-right">연신(%)</Th>
                  <Th>판정</Th>
                </tr>
              </thead>
              <tbody>
                {state.quality.map((r) => (
                  <tr key={r.id}>
                    <Td className="font-semibold text-primary">{r.id}</Td>
                    <Td>{projectCode(r.projectId)}</Td>
                    <Td>
                      <Badge color={STD_COLOR[r.standard]}>{r.standard}</Badge>
                    </Td>
                    <Td className="tabular-nums text-muted">{r.heatNo}</Td>
                    <Td className={cn("text-right tabular-nums", r.yieldStrength < 345 && "text-rose-600")}>{r.yieldStrength}</Td>
                    <Td className={cn("text-right tabular-nums", r.tensile < 490 && "text-rose-600")}>{r.tensile}</Td>
                    <Td className={cn("text-right tabular-nums", r.elongation < 21 && "text-rose-600")}>{r.elongation}</Td>
                    <Td>
                      <StatusBadge tone={RESULT_TONE[r.result]}>{r.result}</StatusBadge>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          <Card>
            <SectionTitle right={<span className="text-[11px] text-muted">{state.claims.length}건</span>}>
              불량 / 클레임
            </SectionTitle>
            <Table>
              <thead>
                <tr>
                  <Th>번호</Th>
                  <Th>공급처</Th>
                  <Th>불량 유형</Th>
                  <Th className="text-right">불량률</Th>
                  <Th>상태</Th>
                  <Th>접수일</Th>
                </tr>
              </thead>
              <tbody>
                {state.claims.map((c) => (
                  <tr key={c.id}>
                    <Td className="font-semibold text-primary">{c.id}</Td>
                    <Td className="font-medium">{c.supplier}</Td>
                    <Td className="text-muted">{c.type}</Td>
                    <Td className="text-right font-semibold tabular-nums text-rose-600">{c.defectRate}%</Td>
                    <Td>
                      <StatusBadge tone={CLAIM_TONE[c.status]}>{c.status}</StatusBadge>
                    </Td>
                    <Td className="text-muted">{c.date}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>

        <Card>
          <SectionTitle>
            <span className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-primary" />
              시험성적서 신규 등록
            </span>
          </SectionTitle>
          <div className="space-y-3">
            <Field label="프로젝트" required>
              <Select value={projectId} onChange={(ev) => setProjectId(ev.target.value)}>
                <option value="">프로젝트 선택</option>
                {state.projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} · {p.name.slice(0, 14)}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="표준" required>
                <Select value={standard} onChange={(ev) => setStandard(ev.target.value as MtcStandard)}>
                  <option value="KS">KS</option>
                  <option value="JIS">JIS</option>
                  <option value="AS/NZS">AS/NZS</option>
                </Select>
              </Field>
              <Field label="Heat No." required>
                <Input value={heatNo} onChange={(ev) => setHeatNo(ev.target.value)} placeholder="H24-0000" />
              </Field>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="항복" hint="≥345">
                <Input value={y} onChange={(ev) => setY(ev.target.value)} inputMode="numeric" placeholder="MPa" />
              </Field>
              <Field label="인장" hint="≥490">
                <Input value={t} onChange={(ev) => setT(ev.target.value)} inputMode="numeric" placeholder="MPa" />
              </Field>
              <Field label="연신율" hint="≥21">
                <Input value={e} onChange={(ev) => setE(ev.target.value)} inputMode="numeric" placeholder="%" />
              </Field>
            </div>

            <div
              className={cn(
                "flex items-center justify-between rounded-[5px] border px-3 py-2.5 text-[12px]",
                liveResult === "합격" && "border-emerald-200 bg-emerald-50",
                liveResult === "재검" && "border-amber-200 bg-amber-50",
                !liveResult && "border-line bg-soft/50",
              )}
            >
              <span className="text-muted">자동 판정</span>
              {liveResult ? (
                <StatusBadge tone={liveResult === "합격" ? "done" : "wait"}>{liveResult}</StatusBadge>
              ) : (
                <span className="text-muted">시험값 입력 대기</span>
              )}
            </div>

            <Button className="w-full" disabled={!projectId || !heatNo || !liveResult} onClick={submit}>
              <FileCheck2 className="h-4 w-4" /> 성적서 등록
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
