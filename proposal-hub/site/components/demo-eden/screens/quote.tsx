"use client";

import { useMemo, useState } from "react";
import { Calculator, Check, Trophy, ArrowRight, Coins } from "lucide-react";
import { useDemo } from "@/lib/demo-eden/store";
import { useToast } from "../toast";
import {
  toKRW,
  fmtWon,
  fmtEok,
  C,
  type Currency,
  type Steelmaker,
} from "@/lib/demo-eden/data";
import {
  Card,
  SectionTitle,
  PageHeader,
  Field,
  Input,
  Select,
  Button,
  Donut,
  Badge,
  Table,
  Th,
  Td,
} from "../ui";
import { cn } from "@/lib/utils";

const CUR_BY_COUNTRY: Record<string, Currency> = { 국내: "KRW", 일본: "JPY", 호주: "AUD" };

export default function Quote() {
  const { state, addProject, addPO } = useDemo();
  const toast = useToast();
  const customers = state.clients.filter((c) => c.type === "고객사");

  const [name, setName] = useState("신규 H형강 프로젝트");
  const [clientId, setClientId] = useState(customers[0].id);
  const [contract, setContract] = useState(1_200_000_000);
  const [ton, setTon] = useState(250);
  const [mfgUnit, setMfgUnit] = useState(860_000); // 제조단가/톤
  const [overheadPct, setOverheadPct] = useState(8);
  const [outsourcing, setOutsourcing] = useState(45_000_000);
  const [logistics, setLogistics] = useState(35_000_000);
  const [smId, setSmId] = useState(state.steelmakers[0].id);

  const client = state.clients.find((c) => c.id === clientId)!;
  const currency = CUR_BY_COUNTRY[client.country];

  // 제강사별 원가·손익 계산
  const contractKRW = toKRW(contract, currency, state.fx);
  const calc = (sm: Steelmaker) => {
    const material = sm.unitPrice * ton * 1000 + sm.freight * ton;
    const manufacturing = mfgUnit * ton;
    const overhead = Math.round((material + manufacturing) * (overheadPct / 100));
    const total = material + manufacturing + overhead + outsourcing + logistics;
    const profit = contractKRW - total;
    const margin = contractKRW > 0 ? (profit / contractKRW) * 100 : 0;
    return { material, manufacturing, overhead, total, profit, margin };
  };

  const comparison = useMemo(
    () => state.steelmakers.map((sm) => ({ sm, ...calc(sm) })).sort((a, b) => b.profit - a.profit),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.steelmakers, ton, mfgUnit, overheadPct, outsourcing, logistics, contract, currency, state.fx],
  );
  const best = comparison[0];
  const selected = state.steelmakers.find((s) => s.id === smId)!;
  const cur = calc(selected);

  const confirm = () => {
    const now = Date.now();
    const code = `EDN-${String(now).slice(-4)}`;
    const material = selected.unitPrice * ton * 1000 + selected.freight * ton;
    addProject({
      id: `P${now % 100000}`,
      code,
      name,
      clientId,
      country: client.country,
      currency,
      contractAmount: contract,
      stage: "수주",
      progress: 15,
      tonnage: ton,
      owner: "김영업",
      createdAt: "2026-07-15",
      dueDate: "2026-11-30",
      cost: { material, manufacturing: mfgUnit * ton, overhead: cur.overhead, outsourcing, logistics },
      billedRatio: 0,
      receivedRatio: 0,
    });
    addPO({
      id: `PO-${String(now).slice(-4)}`,
      projectId: `P${now % 100000}`,
      steelmaker: selected.name,
      tonnage: ton,
      amount: material,
      status: "발주",
      date: "2026-07-15",
    });
    toast(`${code} 수주 등록 · ${selected.name} 발주서 자동 생성 완료`);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="견적 · 원가 자동산출"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* 입력 */}
        <Card className="lg:col-span-3">
          <SectionTitle right={<Badge>1차 · 수주 파이프라인</Badge>}>견적 입력</SectionTitle>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="프로젝트명" required>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
            </div>
            <Field label="거래처(고객사)" required>
              <Select value={clientId} onChange={(e) => setClientId(e.target.value)}>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} ({c.country})</option>
                ))}
              </Select>
            </Field>
            <Field label="계약금액" hint={`통화: ${currency}`} required>
              <Input type="number" value={contract} onChange={(e) => setContract(+e.target.value)} />
            </Field>
            <Field label="물량(톤)" required>
              <Input type="number" value={ton} onChange={(e) => setTon(+e.target.value)} />
            </Field>
            <Field label="제조단가 (원/톤)">
              <Input type="number" value={mfgUnit} onChange={(e) => setMfgUnit(+e.target.value)} />
            </Field>
            <Field label="간접비율 (%)">
              <Input type="number" value={overheadPct} onChange={(e) => setOverheadPct(+e.target.value)} />
            </Field>
            <Field label="제강사(원자재)">
              <Select value={smId} onChange={(e) => setSmId(e.target.value)}>
                {state.steelmakers.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} · {s.unitPrice}원/kg</option>
                ))}
              </Select>
            </Field>
            <Field label="외주비 (원)">
              <Input type="number" value={outsourcing} onChange={(e) => setOutsourcing(+e.target.value)} />
            </Field>
            <Field label="물류비 (원)">
              <Input type="number" value={logistics} onChange={(e) => setLogistics(+e.target.value)} />
            </Field>
          </div>
          {currency !== "KRW" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-[5px] bg-[#EAF1F5] px-3 py-2 text-[11px] text-primary">
              <Coins className="h-3.5 w-3.5" />
              해외 계약: {currency} {contract.toLocaleString()} → 실시간 환율로 <b className="mx-1">{fmtWon(contractKRW)}</b> 환산 적용
            </p>
          )}
        </Card>

        {/* 실시간 원가·손익 */}
        <Card className="lg:col-span-2">
          <SectionTitle right={<span className="flex items-center gap-1 text-[11px] text-emerald-600"><Calculator className="h-3.5 w-3.5" />실시간</span>}>예상 손익</SectionTitle>
          <div className="flex flex-col items-center">
            <Donut value={cur.margin} label={`${cur.margin.toFixed(1)}%`} sub="예상 이익률" color={cur.margin >= 15 ? C.emerald : cur.margin >= 8 ? C.primary : C.accent} size={132} />
            <p className={cn("mt-2 text-[13px] font-semibold", cur.profit >= 0 ? "text-emerald-600" : "text-rose-600")}>예상 이익 {fmtEok(cur.profit)}</p>
          </div>
          <div className="mt-4 space-y-1.5 text-[12px]">
            <Row label="계약금액(원화 환산)" value={fmtWon(contractKRW)} strong />
            <div className="my-2 border-t border-dashed border-line" />
            <Row label="원자재비" value={fmtWon(cur.material)} />
            <Row label="제조원가" value={fmtWon(cur.manufacturing)} />
            <Row label={`간접비 (${overheadPct}%)`} value={fmtWon(cur.overhead)} />
            <Row label="외주비" value={fmtWon(outsourcing)} />
            <Row label="물류비" value={fmtWon(logistics)} />
            <div className="my-2 border-t border-line" />
            <Row label="예상 총원가" value={fmtWon(cur.total)} strong />
          </div>
          <Button className="mt-4 w-full" onClick={confirm}>
            <Check className="h-4 w-4" /> 견적 확정 · 수주 등록 <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Card>
      </div>

      {/* 제강사 비교 */}
      <Card>
        <SectionTitle right={<span className="text-[11px] text-muted">동일 물량·조건 기준 · 이익 높은 순</span>}>제강사별 최적 구매안 비교</SectionTitle>
        <Table>
          <thead>
            <tr>
              <Th>제강사</Th>
              <Th className="text-right">단가(원/kg)</Th>
              <Th className="text-right">운임(원/톤)</Th>
              <Th className="text-right">리드타임</Th>
              <Th className="text-right">원자재비</Th>
              <Th className="text-right">예상 총원가</Th>
              <Th className="text-right">예상 이익률</Th>
              <Th>추천</Th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => {
              const isBest = row.sm.id === best.sm.id;
              return (
                <tr key={row.sm.id} className={cn(isBest && "bg-emerald-50/50")}>
                  <Td className="font-semibold">{row.sm.name}<span className="ml-1.5 text-[10px] font-normal text-muted">{row.sm.note}</span></Td>
                  <Td className="text-right tabular-nums">{row.sm.unitPrice.toLocaleString()}</Td>
                  <Td className="text-right tabular-nums">{row.sm.freight.toLocaleString()}</Td>
                  <Td className="text-right tabular-nums">{row.sm.leadDays}일</Td>
                  <Td className="text-right tabular-nums">{fmtWon(row.material)}</Td>
                  <Td className="text-right tabular-nums">{fmtWon(row.total)}</Td>
                  <Td className="text-right font-semibold tabular-nums">{row.margin.toFixed(1)}%</Td>
                  <Td>{isBest && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700"><Trophy className="h-3 w-3" />최적</span>}</Td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn(strong ? "font-semibold text-ink" : "text-muted")}>{label}</span>
      <span className={cn("tabular-nums", strong ? "font-bold text-ink" : "text-ink")}>{value}</span>
    </div>
  );
}
