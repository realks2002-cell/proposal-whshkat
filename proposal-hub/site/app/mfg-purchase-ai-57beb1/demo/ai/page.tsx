"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { AlertTriangle, ArrowUp, FileDown, RotateCcw, Sparkles } from "lucide-react";
import { Button, Card, CardHead, PageTitle, Td, Th } from "@/components/demo-mfg/ui";
import { useToast } from "@/components/demo-mfg/toast";
import { BarList, ColumnChart, Donut, LineChart } from "@/components/demo-mfg/charts";
import { charts, suggestedQuestions, type AiChart } from "@/lib/demo-mfg/ai";
import { mcByModel, models, supplierMonthly, supplierMonths, suppliers } from "@/lib/demo-mfg/data";
import { num, won } from "@/lib/demo-mfg/format";

type Answer = {
  short: string;
  body: string;
  chartId: string | null;
};

type Msg =
  | { role: "user"; text: string }
  | { role: "ai"; answer: Answer; typed: boolean }
  | { role: "error"; text: string };

const KEY = "mpc-ai-log";

function ChartBlock({ chart }: { chart: AiChart }) {
  if (chart.type === "bar")
    return (
      <div>
        <p className="mb-2.5 text-[11px] text-[#6B7280]">{chart.unit}</p>
        <BarList
          data={chart.items}
          format={(v) => (chart.unit.includes("%") ? `+${v.toFixed(1)}%` : num(v))}
        />
      </div>
    );
  if (chart.type === "donut")
    return (
      <div>
        <p className="mb-2.5 text-[11px] text-[#6B7280]">{chart.unit}</p>
        <Donut items={chart.items} size={128} thickness={22} />
      </div>
    );
  return (
    <div>
      <p className="mb-1 text-[11px] text-[#6B7280]">{chart.unit}</p>
      <LineChart labels={chart.labels} series={chart.series} height={180} />
    </div>
  );
}

export default function AiPage() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw)
        setMsgs(
          (JSON.parse(raw) as Msg[]).map((m) =>
            m.role === "ai" ? { ...m, typed: false } : m
          )
        );
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(msgs));
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs]);

  const ask = async (q: string) => {
    const text = q.trim().slice(0, 300);
    if (!text || pending) return;
    setInput("");
    setPending(true);
    setMsgs((m) => [...m, { role: "user", text }]);

    try {
      const res = await fetch("/api/mfg-purchase-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setMsgs((m) => [
          ...m,
          { role: "error", text: data.error ?? "AI 응답을 가져오지 못했습니다." },
        ]);
      } else {
        setMsgs((m) => [
          ...m,
          {
            role: "ai",
            answer: { short: data.short, body: data.body, chartId: data.chartId },
            typed: true,
          },
        ]);
      }
    } catch {
      setMsgs((m) => [...m, { role: "error", text: "네트워크 오류가 발생했습니다." }]);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="AI 통계"
        right={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMsgs([]);
                localStorage.removeItem(KEY);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              대화 초기화
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("월간 구매분석 AI 리포트 PDF가 생성되었습니다.")}
            >
              <FileDown className="h-3.5 w-3.5" />
              AI 리포트
            </Button>
          </>
        }
      />

      <Card className="flex h-[600px] flex-col">
        <CardHead
          title="자연어 질의"
          right={
            <span className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              구매·원가 데이터 연결됨
            </span>
          }
        />

        <div className="flex flex-wrap gap-1.5 border-b border-[#D7D7D7] bg-[#F5F5F5] px-4 py-2.5">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => ask(q)}
              disabled={pending}
              className="rounded-full border border-[#D7D7D7] bg-white px-3 py-1 text-[11px] text-[#091413] transition-colors duration-150 hover:border-[#447D9B] hover:bg-[#447D9B]/8 focus-visible:ring-2 focus-visible:ring-[#447D9B] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {msgs.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F5]">
                <Sparkles className="h-5 w-5 text-[#447D9B]" />
              </div>
              <p className="text-[13px] text-[#9CA3AF]">
                구매·원가 데이터에 대해 질문해 보세요
              </p>
            </div>
          )}

          {msgs.map((m, i) => {
            if (m.role === "user")
              return (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[70%] rounded-[5px] bg-[#447D9B] px-3.5 py-2 text-[13px] text-white">
                    {m.text}
                  </div>
                </div>
              );

            if (m.role === "error")
              return (
                <div key={i} className="fade-up flex gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] bg-[#F5F5F5]">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                  <div className="rounded-[5px] border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-800">
                    {m.text}
                  </div>
                </div>
              );

            const chart = m.answer.chartId ? charts[m.answer.chartId] : undefined;
            return (
              <div key={i} className="fade-up flex gap-2.5">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] bg-[#273F4F]">
                  <Sparkles className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="min-w-0 flex-1 space-y-3 rounded-[5px] border border-[#D7D7D7] bg-white p-4">
                  {m.answer.short && (
                    <p className="text-[14px] font-semibold text-[#091413]">
                      {m.answer.short}
                    </p>
                  )}
                  {m.answer.body && <Typed text={m.answer.body} animate={m.typed} />}
                  {chart && (
                    <div className="rounded-[5px] border border-[#EDEDED] bg-[#FBFBFB] p-3.5">
                      <ChartBlock chart={chart} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {pending && (
            <div className="flex gap-2.5">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] bg-[#273F4F]">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <div className="flex items-center gap-1.5 rounded-[5px] border border-[#D7D7D7] bg-white px-3.5 py-2.5">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-[#9CA3AF]"
                    style={{
                      animation: "blink 1.2s infinite",
                      animationDelay: `${d * 0.18}s`,
                    }}
                  />
                ))}
                <span className="ml-1 text-[12px] text-[#6B7280]">
                  구매·원가 데이터 분석 중
                </span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2 border-t border-[#D7D7D7] px-4 py-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 300))}
            maxLength={300}
            placeholder="자재·모델·기간을 포함해 질문하세요"
            className="h-[36px] flex-1 rounded-[5px] border border-[#D7D7D7] bg-white px-3 text-[13px] text-[#091413] outline-none placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#447D9B]"
          />
          <Button type="submit" disabled={!input.trim() || pending} className="px-3">
            <ArrowUp className="h-4 w-4" />
          </Button>
        </form>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Card className="col-span-2">
          <CardHead title="공급업체별 구매 실적" sub="단위: 백만원" />
          <div className="px-4 pt-4 pb-3">
            <LineChart
              labels={supplierMonths}
              series={supplierMonthly.map((s, i) => ({
                name: s.name,
                values: s.amounts,
                color: ["#447D9B", "#FE7743", "#273F4F", "#9CB8C8", "#C7D4DC"][i],
              }))}
              height={200}
            />
          </div>
        </Card>

        <Card>
          <CardHead title="모델별 실행 MC" sub="2026년 8월" />
          <div className="px-4 pt-4 pb-3">
            <ColumnChart
              data={models.map((m) => ({
                label: m.code.split("-")[0],
                value: mcByModel(m.code).actual,
              }))}
              height={200}
              format={(v) => num(v)}
              highlightLast={false}
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardHead title="질의 유형 분포" sub="최근 30일" />
          <div className="px-4 py-4">
            <BarList
              data={[
                { label: "자재 단가 변동", value: 148 },
                { label: "모델별 MC 분해", value: 96 },
                { label: "공급사 실적", value: 71 },
                { label: "재고 소요", value: 54 },
                { label: "발주 이력", value: 38 },
              ]}
              format={(v) => `${v}건`}
            />
          </div>
        </Card>

        <Card className="col-span-2">
          <CardHead title="공급업체 평가" sub={`${suppliers.length}개사`} />
          <div className="max-h-[260px] overflow-y-auto">
            <table className="w-full">
              <thead className="sticky top-0">
                <tr>
                  <Th>공급업체</Th>
                  <Th>품목군</Th>
                  <Th className="text-right">누적 구매액</Th>
                  <Th className="text-right">납기준수율</Th>
                  <Th className="text-right">불량률</Th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((s) => (
                  <tr key={s.code} className="hover:bg-[#F5F5F5]">
                    <Td className="font-medium">{s.name}</Td>
                    <Td className="text-[#6B7280]">{s.category}</Td>
                    <Td className="text-right font-semibold tabular-nums">
                      {won(s.ytdAmount)}
                    </Td>
                    <Td
                      className={clsx(
                        "text-right tabular-nums",
                        s.onTimeRate < 90 && "font-semibold text-amber-700"
                      )}
                    >
                      {s.onTimeRate.toFixed(1)}%
                    </Td>
                    <Td
                      className={clsx(
                        "text-right tabular-nums",
                        s.defectRate > 1 && "font-semibold text-red-600"
                      )}
                    >
                      {s.defectRate.toFixed(2)}%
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

function Typed({ text, animate }: { text: string; animate: boolean }) {
  const [shown, setShown] = useState(animate ? "" : text);

  useEffect(() => {
    if (!animate) {
      setShown(text);
      return;
    }
    let i = 0;
    const step = Math.max(2, Math.round(text.length / 90));
    const id = setInterval(() => {
      i += step;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [text, animate]);

  return (
    <p className="text-[13px] leading-relaxed whitespace-pre-wrap text-[#091413]">
      {shown}
      {shown.length < text.length && <span className="caret ml-0.5" />}
    </p>
  );
}
