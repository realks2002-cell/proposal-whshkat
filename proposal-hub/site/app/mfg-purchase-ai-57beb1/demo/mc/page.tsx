"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { FileDown } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardHead,
  PageTitle,
  Td,
  Th,
} from "@/components/demo-mfg/ui";
import { useToast } from "@/components/demo-mfg/toast";
import { Donut, LineChart, Waterfall } from "@/components/demo-mfg/charts";
import {
  materialByCode,
  mcByModel,
  modelByCode,
  models,
} from "@/lib/demo-mfg/data";
import { eok, num, pct, won } from "@/lib/demo-mfg/format";

const factorMeta = [
  { key: "단가" as const, label: "단가 상승", color: "#447D9B" },
  { key: "환율" as const, label: "환율·원자재", color: "#FE7743" },
  { key: "공급사" as const, label: "공급업체 변경", color: "#273F4F" },
  { key: "BOM" as const, label: "BOM 변경", color: "#9CB8C8" },
];

export default function McPage() {
  const [code, setCode] = useState(models[0].code);
  const toast = useToast();

  const model = modelByCode(code);
  const mc = mcByModel(code);
  const gap = mc.actual - mc.std;

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="MC 원가 분석"
        right={
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast("MC 분석 리포트 PDF가 생성되었습니다.")}
          >
            <FileDown className="h-3.5 w-3.5" />
            리포트 생성
          </Button>
        }
      />

      <Card>
        <CardHead title="모델별 표준 MC vs 실행 MC" sub="2026년 8월" />
        <table className="w-full">
          <thead>
            <tr>
              <Th>모델</Th>
              <Th>BOM Rev.</Th>
              <Th className="text-right">표준 MC</Th>
              <Th className="text-right">실행 MC</Th>
              <Th className="text-right">차액</Th>
              <Th className="text-right">차이율</Th>
              <Th className="w-[220px]">요인 구성</Th>
              <Th className="text-right">월 원가영향</Th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => {
              const x = mcByModel(m.code);
              const g = x.actual - x.std;
              const total = Object.values(x.factors).reduce((s, v) => s + v, 0);
              const active = m.code === code;
              return (
                <tr
                  key={m.code}
                  onClick={() => setCode(m.code)}
                  className={clsx(
                    "cursor-pointer transition-colors duration-150",
                    active ? "bg-[#447D9B]/8" : "hover:bg-[#F5F5F5]"
                  )}
                >
                  <Td className="font-medium">{m.name}</Td>
                  <Td>
                    <Badge tone="muted">{m.rev}</Badge>
                  </Td>
                  <Td className="text-right tabular-nums">{won(x.std)}</Td>
                  <Td className="text-right font-semibold tabular-nums">
                    {won(x.actual)}
                  </Td>
                  <Td className="text-right font-semibold tabular-nums text-red-600">
                    +{num(g)}
                  </Td>
                  <Td className="text-right font-semibold tabular-nums text-red-600">
                    {pct((g / x.std) * 100)}
                  </Td>
                  <Td>
                    <div className="flex h-[7px] w-full overflow-hidden rounded-full">
                      {factorMeta.map((f) => (
                        <div
                          key={f.key}
                          style={{
                            width: `${(x.factors[f.key] / total) * 100}%`,
                            background: f.color,
                          }}
                        />
                      ))}
                    </div>
                  </Td>
                  <Td className="text-right tabular-nums text-[#6B7280]">
                    {eok(g * m.monthlyQty)}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-5 gap-3">
        <Card className="col-span-3">
          <CardHead
            title={`${model.name} 차액 분해`}
            sub={`${model.rev} · 표준 대비 +${num(gap)}원`}
          />
          <div className="px-4 pt-5 pb-3">
            <Waterfall
              base={{ label: "표준 MC", value: mc.std }}
              steps={factorMeta.map((f) => ({
                label: f.label,
                value: mc.factors[f.key],
                color: f.color,
              }))}
              total={{ label: "실행 MC", value: mc.actual }}
              format={(v) => num(v)}
            />
          </div>
        </Card>

        <Card className="col-span-2">
          <CardHead title="요인별 비중" sub={`+${num(gap)}원`} />
          <div className="px-4 py-5">
            <Donut
              items={factorMeta.map((f) => ({
                label: f.label,
                value: mc.factors[f.key],
                color: f.color,
              }))}
              centerLabel="차이율"
              centerValue={pct((gap / mc.std) * 100)}
            />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#D7D7D7] px-4 py-3">
            {factorMeta.map((f) => (
              <div key={f.key} className="flex items-baseline justify-between">
                <span className="text-[11px] text-[#6B7280]">{f.label}</span>
                <span className="text-[12px] font-semibold tabular-nums text-[#091413]">
                  +{num(mc.factors[f.key])}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-5 gap-3">
        <Card className="col-span-2">
          <CardHead title="월별 MC 추이" sub="단위: 원" />
          <div className="px-4 pt-4 pb-3">
            <LineChart
              labels={mc.monthly.map((m) => m.month)}
              series={[
                {
                  name: "실행 MC",
                  values: mc.monthly.map((m) => m.actual),
                  color: "#FE7743",
                },
                {
                  name: "표준 MC",
                  values: mc.monthly.map((m) => m.std),
                  color: "#447D9B",
                },
              ]}
              height={200}
            />
          </div>
        </Card>

        <Card className="col-span-3">
          <CardHead title="자재별 원가 기여" sub={`${model.bom.length}개 자재`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>자재</Th>
                  <Th className="text-right">소요</Th>
                  <Th className="text-right">표준</Th>
                  <Th className="text-right">실행</Th>
                  <Th className="text-right">차액</Th>
                  <Th>주 요인</Th>
                </tr>
              </thead>
              <tbody>
                {model.bom
                  .map((line) => {
                    const m = materialByCode(line.materialCode);
                    const f = 1 + line.loss / 100;
                    const s = m.stdPrice * line.qty * f;
                    const a = m.curPrice * line.qty * f;
                    const reason = m.currency === "USD"
                      ? "환율"
                      : m.lmeLinked
                        ? `원자재(${m.lmeLinked})`
                        : m.altSupplierCode
                          ? "단가 상승"
                          : "단가 상승";
                    return { m, line, s, a, d: a - s, reason };
                  })
                  .sort((x, y) => y.d - x.d)
                  .map(({ m, line, s, a, d, reason }) => (
                    <tr key={m.code} className="hover:bg-[#F5F5F5]">
                      <Td className="font-medium">
                        {m.name}
                        <span className="ml-1.5 font-mono text-[10px] text-[#9CA3AF]">
                          {m.code}
                        </span>
                      </Td>
                      <Td className="text-right tabular-nums">
                        {line.qty} {m.unit}
                      </Td>
                      <Td className="text-right tabular-nums">{num(s)}</Td>
                      <Td className="text-right font-semibold tabular-nums">
                        {num(a)}
                      </Td>
                      <Td
                        className={clsx(
                          "text-right font-semibold tabular-nums",
                          d > 0 ? "text-red-600" : "text-[#9CA3AF]"
                        )}
                      >
                        {d > 0 ? `+${num(d)}` : "—"}
                      </Td>
                      <Td>
                        {d > 0 ? (
                          <Badge
                            tone={
                              reason === "환율"
                                ? "accent"
                                : reason.startsWith("원자재")
                                  ? "warn"
                                  : "primary"
                            }
                          >
                            {reason}
                          </Badge>
                        ) : (
                          <span className="text-[#9CA3AF]">—</span>
                        )}
                      </Td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
