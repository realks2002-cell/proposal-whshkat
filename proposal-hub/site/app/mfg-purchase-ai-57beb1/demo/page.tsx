"use client";

import Link from "next/link";
import {
  Wallet,
  TrendingUp,
  AlertTriangle,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Badge, Card, CardHead, Kpi, PageTitle, Td, Th } from "@/components/demo-mfg/ui";
import { BarList, ColumnChart, Donut, StackedBars } from "@/components/demo-mfg/charts";
import {
  alerts,
  mcByModel,
  mcFactors,
  mcTotalGap,
  materialByCode,
  models,
  monthlyPurchase,
  marketRates,
  purchaseOrders,
  riseTop5,
  shortageQty,
  stocks,
  supplierByCode,
  supplierMonthly,
  supplierMonths,
} from "@/lib/demo-mfg/data";
import { eok, num, pct, won } from "@/lib/demo-mfg/format";

const shortageCount = stocks.filter((s) => shortageQty(s) > 0).length;

const statusTone = {
  발주대기: "muted",
  발주완료: "primary",
  입고중: "warn",
  입고완료: "success",
} as const;

export default function Dashboard() {
  const thisMonth = monthlyPurchase[monthlyPurchase.length - 1].amount;
  const prevMonth = monthlyPurchase[monthlyPurchase.length - 2].amount;
  const mom = ((thisMonth - prevMonth) / prevMonth) * 100;

  const usdDelta =
    ((marketRates.usd.value - marketRates.usd.prev) / marketRates.usd.prev) * 100;
  const cuDelta =
    ((marketRates.copper.value - marketRates.copper.prev) /
      marketRates.copper.prev) *
    100;
  const alDelta =
    ((marketRates.aluminum.value - marketRates.aluminum.prev) /
      marketRates.aluminum.prev) *
    100;

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="대시보드"
        right={
          <span className="text-[11px] text-[#6B7280]">2026년 8월 · 누적 14일</span>
        }
      />

      <div className="grid grid-cols-4 gap-3">
        <Kpi
          label="이번 달 구매금액"
          value={`${(thisMonth / 100).toFixed(2)}억`}
          delta={pct(mom)}
          deltaTone={mom > 0 ? "danger" : "success"}
          foot="전월 대비"
          icon={<Wallet className="h-4 w-4" />}
        />
        <Kpi
          label="MC 차액 (표준 대비)"
          value={won(mcTotalGap)}
          delta="+3.6%"
          deltaTone="danger"
          foot="5개 모델 합산"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <Kpi
          label="부족재고 알림"
          value={`${shortageCount}건`}
          delta="즉시 발주 3건"
          deltaTone="warn"
          foot="안전재고 미달"
          icon={<AlertTriangle className="h-4 w-4" />}
        />
        <Kpi
          label="진행중 발주"
          value="23건"
          delta={won(524_530_000)}
          foot="미입고 잔액"
          icon={<FileText className="h-4 w-4" />}
          accent
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="col-span-2">
          <CardHead
            title="월별 구매금액"
            sub="단위: 백만원"
            right={
              <div className="flex items-center gap-3 text-[11px] text-[#6B7280]">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-[2px] bg-[#447D9B]" /> 확정
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-[2px] bg-[#FE7743]" /> 진행중
                </span>
              </div>
            }
          />
          <div className="px-4 pt-4 pb-3">
            <ColumnChart data={monthlyPurchase.map((m) => ({ label: m.month, value: m.amount }))} />
          </div>
        </Card>

        <Card>
          <CardHead title="MC 차액 요인" sub={won(mcTotalGap)} />
          <div className="px-4 py-4">
            <Donut
              items={mcFactors.map((f) => ({
                label: f.key,
                value: f.amount,
                color: f.color,
              }))}
              centerLabel="차이율"
              centerValue="+3.6%"
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardHead
            title="원가 상승 자재 TOP 5"
            right={
              <Link
                href="/mfg-purchase-ai-57beb1/demo/mc"
                className="text-[11px] font-medium text-[#447D9B] hover:underline"
              >
                분석
              </Link>
            }
          />
          <div className="px-4 py-4">
            <BarList
              data={riseTop5.map((r) => ({
                label: r.name,
                value: r.rate,
                sub: `${num(r.from)} → ${num(r.to)}원`,
              }))}
              format={(v) => `+${v.toFixed(1)}%`}
              color="#FE7743"
            />
          </div>
        </Card>

        <Card className="col-span-2">
          <CardHead title="공급업체별 월 구매금액" sub="단위: 백만원" />
          <div className="px-4 pt-4 pb-3">
            <StackedBars
              labels={supplierMonths}
              series={supplierMonthly.map((s, i) => ({
                name: s.name,
                values: s.amounts,
                color: ["#273F4F", "#447D9B", "#6E9CB5", "#9CB8C8", "#C7D4DC"][i],
              }))}
              format={(v) => num(v)}
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="col-span-2">
          <CardHead
            title="최근 발주"
            right={
              <Link
                href="/mfg-purchase-ai-57beb1/demo/inventory"
                className="text-[11px] font-medium text-[#447D9B] hover:underline"
              >
                전체
              </Link>
            }
          />
          <table className="w-full">
            <thead>
              <tr>
                <Th>발주번호</Th>
                <Th>공급업체</Th>
                <Th>자재</Th>
                <Th className="text-right">수량</Th>
                <Th className="text-right">금액</Th>
                <Th>납기</Th>
                <Th>상태</Th>
              </tr>
            </thead>
            <tbody>
              {purchaseOrders.map((p) => (
                <tr key={p.no} className="hover:bg-[#F5F5F5]">
                  <Td className="font-mono text-[11px]">{p.no}</Td>
                  <Td>{supplierByCode(p.supplierCode).name}</Td>
                  <Td className="max-w-[190px] truncate">
                    {materialByCode(p.materialCode).name}
                  </Td>
                  <Td className="text-right tabular-nums">{num(p.qty)}</Td>
                  <Td className="text-right font-semibold tabular-nums">
                    {won(p.amount)}
                  </Td>
                  <Td className="tabular-nums text-[#6B7280]">{p.dueDate}</Td>
                  <Td>
                    <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="space-y-3">
          <Card>
            <CardHead title="환율 · 원자재 시세" />
            <div className="divide-y divide-[#EDEDED]">
              {[
                {
                  k: "USD/KRW",
                  v: marketRates.usd.value.toFixed(1),
                  d: usdDelta,
                  s: marketRates.usd.updated,
                },
                {
                  k: "LME 구리",
                  v: num(marketRates.copper.value) + " USD/t",
                  d: cuDelta,
                  s: marketRates.copper.updated,
                },
                {
                  k: "LME 알루미늄",
                  v: num(marketRates.aluminum.value) + " USD/t",
                  d: alDelta,
                  s: marketRates.aluminum.updated,
                },
                {
                  k: "JPY/KRW(100)",
                  v: marketRates.jpy.value.toFixed(1),
                  d:
                    ((marketRates.jpy.value - marketRates.jpy.prev) /
                      marketRates.jpy.prev) *
                    100,
                  s: marketRates.jpy.updated,
                },
              ].map((r) => (
                <div
                  key={r.k}
                  className="flex items-center justify-between px-4 py-2.5"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#091413]">{r.k}</p>
                    <p className="text-[10px] text-[#9CA3AF]">{r.s}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-semibold tabular-nums text-[#091413]">
                      {r.v}
                    </p>
                    <p
                      className={`flex items-center justify-end gap-0.5 text-[11px] font-medium tabular-nums ${
                        r.d > 0 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {r.d > 0 ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {pct(r.d, 2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHead title="알림" sub={`${alerts.length}건`} />
            <ul className="divide-y divide-[#EDEDED]">
              {alerts.map((a) => (
                <li key={a.title} className="flex gap-2.5 px-4 py-2.5">
                  <span
                    className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                      a.level === "danger" ? "bg-red-600" : "bg-amber-500"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-[#091413]">
                      {a.title}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card>
        <CardHead title="모델별 생산·원가 요약" sub="2026년 8월" />
        <table className="w-full">
          <thead>
            <tr>
              <Th>모델</Th>
              <Th>구분</Th>
              <Th>BOM</Th>
              <Th className="text-right">월 생산계획</Th>
              <Th className="text-right">표준 MC</Th>
              <Th className="text-right">실행 MC</Th>
              <Th className="text-right">차액</Th>
              <Th className="text-right">월 원가영향</Th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => {
              const mc = mcByModel(m.code);
              const gap = mc.actual - mc.std;
              return (
                <tr key={m.code} className="hover:bg-[#F5F5F5]">
                  <Td className="font-medium">{m.name}</Td>
                  <Td className="text-[#6B7280]">{m.category}</Td>
                  <Td>
                    <Badge tone="muted">{m.rev}</Badge>
                  </Td>
                  <Td className="text-right tabular-nums">{num(m.monthlyQty)} EA</Td>
                  <Td className="text-right tabular-nums">{won(mc.std)}</Td>
                  <Td className="text-right font-semibold tabular-nums">
                    {won(mc.actual)}
                  </Td>
                  <Td className="text-right font-semibold tabular-nums text-red-600">
                    +{num(gap)} ({((gap / mc.std) * 100).toFixed(1)}%)
                  </Td>
                  <Td className="text-right tabular-nums text-[#6B7280]">
                    {eok(gap * m.monthlyQty)}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
