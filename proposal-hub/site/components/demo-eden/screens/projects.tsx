"use client";

import { useMemo, useState } from "react";
import { FolderKanban, X, Layers, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-eden/store";
import {
  C,
  STAGES,
  projectFinance,
  fmtEok,
  fmtCur,
  type Project,
  type Stage,
} from "@/lib/demo-eden/data";
import {
  PageHeader,
  Card,
  SectionTitle,
  Badge,
  ProgressBar,
  Select,
  Table,
  Th,
  Td,
  Button,
} from "../ui";

const STAGE_COLOR: Record<Stage, string> = {
  견적: C.slate,
  수주: C.primary,
  생산: C.sky,
  품질: C.emerald,
  출하: C.amber,
  수금완료: C.dark,
};

const COST_META: { key: keyof Project["cost"]; label: string; color: string }[] = [
  { key: "material", label: "원자재비", color: C.primary },
  { key: "manufacturing", label: "제조원가(가공)", color: C.sky },
  { key: "overhead", label: "간접비", color: C.slate },
  { key: "outsourcing", label: "외주비", color: C.amber },
  { key: "logistics", label: "물류비", color: C.accent },
];

export default function ProjectsScreen() {
  const { state } = useDemo();
  const [country, setCountry] = useState("전체");
  const [stage, setStage] = useState("전체");
  const [selected, setSelected] = useState<string | null>(null);

  const clientName = (id: string) => state.clients.find((c) => c.id === id)?.name ?? id;

  const rows = useMemo(
    () =>
      state.projects.filter(
        (p) => (country === "전체" || p.country === country) && (stage === "전체" || p.stage === stage),
      ),
    [state.projects, country, stage],
  );

  const active = state.projects.find((p) => p.id === selected) ?? null;

  return (
    <div className="space-y-5">
      <PageHeader
        title="프로젝트"
        right={
          <div className="flex items-center gap-2">
            <Select value={country} onChange={(e) => setCountry(e.target.value)} className="w-28">
              <option value="전체">전체 국가</option>
              <option value="국내">국내</option>
              <option value="일본">일본</option>
              <option value="호주">호주</option>
            </Select>
            <Select value={stage} onChange={(e) => setStage(e.target.value)} className="w-28">
              <option value="전체">전체 단계</option>
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
        }
      />

      <Card>
        <SectionTitle right={<span className="text-[11px] text-muted">{rows.length}건 · 행 클릭 시 상세</span>}>
          프로젝트 목록
        </SectionTitle>
        <Table>
          <thead>
            <tr>
              <Th>코드</Th>
              <Th>프로젝트명</Th>
              <Th>거래처</Th>
              <Th>국가</Th>
              <Th>단계</Th>
              <Th className="w-40">진행</Th>
              <Th className="text-right">매출</Th>
              <Th className="text-right">예상손익</Th>
              <Th className="text-right">이익률</Th>
              <Th />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const f = projectFinance(p, state.fx);
              return (
                <tr
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className={cn("cursor-pointer transition-colors hover:bg-soft/60", selected === p.id && "bg-soft/80")}
                >
                  <Td className="font-semibold text-primary">{p.code}</Td>
                  <Td className="max-w-[220px] truncate font-medium">{p.name}</Td>
                  <Td className="text-muted">{clientName(p.clientId)}</Td>
                  <Td>
                    <Badge>{p.country}</Badge>
                  </Td>
                  <Td>
                    <Badge color={STAGE_COLOR[p.stage]}>{p.stage}</Badge>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <ProgressBar value={p.progress} className="w-24" />
                      <span className="w-8 text-right tabular-nums text-muted">{p.progress}%</span>
                    </div>
                  </Td>
                  <Td className="text-right font-semibold tabular-nums">{fmtEok(f.revenue)}</Td>
                  <Td className={cn("text-right font-semibold tabular-nums", f.profit >= 0 ? "text-emerald-600" : "text-rose-600")}>
                    {fmtEok(f.profit)}
                  </Td>
                  <Td className={cn("text-right font-semibold tabular-nums", f.margin >= 0 ? "text-ink" : "text-rose-600")}>
                    {f.margin.toFixed(1)}%
                  </Td>
                  <Td className="text-right">
                    <ChevronRight className="h-4 w-4 text-muted" />
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card>

      {active && <DetailPanel p={active} fx={state.fx} clientName={clientName(active.clientId)} onClose={() => setSelected(null)} />}
    </div>
  );
}

function DetailPanel({
  p,
  fx,
  clientName,
  onClose,
}: {
  p: Project;
  fx: ReturnType<typeof useDemo>["state"]["fx"];
  clientName: string;
  onClose: () => void;
}) {
  const f = projectFinance(p, fx);
  const stageIdx = STAGES.indexOf(p.stage);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <SectionTitle
          right={
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-3.5 w-3.5" /> 닫기
            </Button>
          }
        >
          <span className="flex items-center gap-2">
            <FolderKanban className="h-4 w-4 text-primary" />
            {p.code} · 원가 구성
          </span>
        </SectionTitle>

        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-1.5 rounded-[5px] bg-soft/50 px-3 py-2.5 text-[12px]">
          <span className="text-muted">거래처 <b className="text-ink">{clientName}</b></span>
          <span className="text-muted">계약 <b className="tabular-nums text-ink">{fmtCur(p.contractAmount, p.currency)}</b></span>
          <span className="text-muted">톤수 <b className="tabular-nums text-ink">{p.tonnage}t</b></span>
          <span className="text-muted">담당 <b className="text-ink">{p.owner}</b></span>
        </div>

        <div className="space-y-2.5">
          {COST_META.map((m) => {
            const v = p.cost[m.key];
            const pct = f.cost > 0 ? (v / f.cost) * 100 : 0;
            return (
              <div key={m.key} className="flex items-center gap-3">
                <span className="w-28 shrink-0 text-[12px] text-muted">{m.label}</span>
                <ProgressBar value={pct} color={m.color} className="flex-1" />
                <span className="w-20 shrink-0 text-right text-[12px] font-semibold tabular-nums text-ink">{fmtEok(v)}</span>
                <span className="w-10 shrink-0 text-right text-[11px] tabular-nums text-muted">{pct.toFixed(0)}%</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
          <Metric label="매출(KRW)" value={fmtEok(f.revenue)} />
          <Metric label="총원가" value={fmtEok(f.cost)} />
          <Metric label="예상손익" value={fmtEok(f.profit)} tone={f.profit >= 0 ? "up" : "down"} sub={`${f.margin.toFixed(1)}%`} />
        </div>
      </Card>

      <Card>
        <SectionTitle>
          <span className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            수주 → 수금 단계 타임라인
          </span>
        </SectionTitle>
        <ol className="relative ml-3 space-y-4 border-l border-line pl-6">
          {STAGES.map((s, i) => {
            const done = i < stageIdx;
            const current = i === stageIdx;
            return (
              <li key={s} className="relative">
                <span
                  className={cn(
                    "absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border-2 text-[10px] font-bold",
                    done && "border-emerald-500 bg-emerald-500 text-white",
                    current && "border-primary bg-primary text-white",
                    !done && !current && "border-line bg-surface text-muted",
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex items-center justify-between">
                  <span className={cn("text-[13px] font-medium", current ? "text-ink" : done ? "text-ink" : "text-muted")}>{s}</span>
                  {current && <Badge color={C.primary}>진행중</Badge>}
                  {done && <span className="text-[11px] text-emerald-600">완료</span>}
                </div>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}

function Metric({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "up" | "down" }) {
  return (
    <div>
      <p className="text-[11px] text-muted">{label}</p>
      <p className={cn("mt-0.5 text-[16px] font-bold tabular-nums", tone === "up" ? "text-emerald-600" : tone === "down" ? "text-rose-600" : "text-ink")}>
        {value}
      </p>
      {sub && <p className="text-[11px] tabular-nums text-muted">{sub}</p>}
    </div>
  );
}
