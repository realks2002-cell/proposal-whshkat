"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { Download, FileSpreadsheet, Send, Trash2, Upload } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardHead,
  PageTitle,
  Select,
  Td,
  Th,
} from "@/components/demo-mfg/ui";
import { useToast } from "@/components/demo-mfg/toast";
import {
  materialByCode,
  orderQty,
  shortageQty,
  stocks,
  supplierByCode,
} from "@/lib/demo-mfg/data";
import { num, won } from "@/lib/demo-mfg/format";

const KEY = "mpc-draft-po";

type Draft = Record<string, number>;

export default function InventoryPage() {
  const [filter, setFilter] = useState<"all" | "short">("all");
  const [draft, setDraft] = useState<Draft>({});
  const [ready, setReady] = useState(false);
  const toast = useToast();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDraft(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(draft));
  }, [draft, ready]);

  const rows = useMemo(
    () =>
      stocks
        .map((s) => {
          const m = materialByCode(s.materialCode);
          const available = s.onHand + s.inbound - s.allocated;
          return {
            s,
            m,
            available,
            shortage: shortageQty(s),
            order: orderQty(s),
            rate: (available / s.safety) * 100,
          };
        })
        .sort((a, b) => a.rate - b.rate),
    []
  );

  const visible = filter === "short" ? rows.filter((r) => r.shortage > 0) : rows;
  const draftKeys = Object.keys(draft).filter((k) => draft[k] > 0);
  const draftAmount = draftKeys.reduce(
    (sum, k) => sum + draft[k] * materialByCode(k).curPrice,
    0
  );

  const addAll = () => {
    const next: Draft = { ...draft };
    rows.filter((r) => r.order > 0).forEach((r) => (next[r.m.code] = r.order));
    setDraft(next);
    toast(`부족자재 ${rows.filter((r) => r.order > 0).length}건이 발주 초안에 담겼습니다.`);
  };

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="발주 · 재고"
        right={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("재고 엑셀 업로드가 완료되었습니다. 10건 반영")}
            >
              <Upload className="h-3.5 w-3.5" />
              엑셀 업로드
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("재고 현황 엑셀 다운로드가 완료되었습니다.")}
            >
              <Download className="h-3.5 w-3.5" />
              다운로드
            </Button>
            <Button size="sm" onClick={addAll}>
              <FileSpreadsheet className="h-3.5 w-3.5" />
              부족분 일괄 담기
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-3">
        {[
          {
            l: "재고자산 평가액",
            v: won(
              stocks.reduce(
                (s, x) => s + x.onHand * materialByCode(x.materialCode).curPrice,
                0
              )
            ),
            f: `${stocks.length}개 자재`,
          },
          {
            l: "안전재고 미달",
            v: `${rows.filter((r) => r.shortage > 0).length}건`,
            f: "즉시 발주 대상",
            tone: "danger" as const,
          },
          {
            l: "산출 발주금액",
            v: won(
              rows.reduce((s, r) => s + r.order * r.m.curPrice, 0)
            ),
            f: "손실률·MOQ 반영",
          },
          {
            l: "평균 재고회전율",
            v:
              (
                stocks.reduce((s, x) => s + x.turnover, 0) / stocks.length
              ).toFixed(1) + "회",
            f: "최근 12개월",
          },
        ].map((k) => (
          <Card key={k.l} className="px-4 py-3">
            <p className="text-[11px] text-[#6B7280]">{k.l}</p>
            <p
              className={clsx(
                "mt-1.5 text-[22px] leading-none font-bold tabular-nums",
                k.tone === "danger" ? "text-red-600" : "text-[#091413]"
              )}
            >
              {k.v}
            </p>
            <p className="mt-1.5 text-[11px] text-[#9CA3AF]">{k.f}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Card className="col-span-3">
          <CardHead
            title="재고 현황 · 발주 소요량"
            right={
              <Select
                value={filter}
                onChange={(e) => setFilter(e.target.value as "all" | "short")}
              >
                <option value="all">전체 자재</option>
                <option value="short">부족 자재만</option>
              </Select>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>자재코드</Th>
                  <Th>품명</Th>
                  <Th>로케이션</Th>
                  <Th className="text-right">현재고</Th>
                  <Th className="text-right">할당</Th>
                  <Th className="text-right">입고예정</Th>
                  <Th className="text-right">가용</Th>
                  <Th className="text-right">안전재고</Th>
                  <Th className="w-[110px]">충족률</Th>
                  <Th className="text-right">발주 소요량</Th>
                  <Th />
                </tr>
              </thead>
              <tbody>
                {visible.map((r) => (
                  <tr key={r.m.code} className="hover:bg-[#F5F5F5]">
                    <Td className="font-mono text-[11px] text-[#447D9B]">
                      {r.m.code}
                    </Td>
                    <Td className="font-medium">{r.m.name}</Td>
                    <Td className="font-mono text-[11px] text-[#6B7280]">
                      {r.s.location}
                    </Td>
                    <Td className="text-right tabular-nums">{num(r.s.onHand)}</Td>
                    <Td className="text-right tabular-nums text-[#6B7280]">
                      -{num(r.s.allocated)}
                    </Td>
                    <Td className="text-right tabular-nums text-[#6B7280]">
                      {r.s.inbound ? `+${num(r.s.inbound)}` : "—"}
                    </Td>
                    <Td
                      className={clsx(
                        "text-right font-semibold tabular-nums",
                        r.shortage > 0 && "text-red-600"
                      )}
                    >
                      {num(r.available)}
                    </Td>
                    <Td className="text-right tabular-nums text-[#6B7280]">
                      {num(r.s.safety)}
                    </Td>
                    <Td>
                      <div className="flex items-center gap-1.5">
                        <div className="h-[5px] flex-1 rounded-full bg-[#F5F5F5]">
                          <div
                            className={clsx(
                              "h-full rounded-full",
                              r.rate >= 100
                                ? "bg-emerald-500"
                                : r.rate >= 50
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                            )}
                            style={{ width: `${Math.min(100, Math.max(2, r.rate))}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-[10px] tabular-nums text-[#6B7280]">
                          {r.rate.toFixed(0)}%
                        </span>
                      </div>
                    </Td>
                    <Td className="text-right font-semibold tabular-nums">
                      {r.order > 0 ? (
                        <span className="text-[#091413]">{num(r.order)}</span>
                      ) : (
                        <span className="text-[#9CA3AF]">—</span>
                      )}
                    </Td>
                    <Td>
                      {r.order > 0 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setDraft((d) => ({ ...d, [r.m.code]: r.order }));
                            toast(`${r.m.name} ${num(r.order)}EA 담김`);
                          }}
                        >
                          담기
                        </Button>
                      )}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="self-start">
          <CardHead
            title="발주 초안"
            sub={`${draftKeys.length}건`}
            right={
              draftKeys.length > 0 && (
                <button
                  onClick={() => setDraft({})}
                  className="rounded-[5px] p-1 text-[#9CA3AF] hover:bg-[#F5F5F5] hover:text-red-600"
                  aria-label="비우기"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )
            }
          />
          {draftKeys.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
              <FileSpreadsheet className="h-7 w-7 text-[#D7D7D7]" />
              <p className="text-[12px] text-[#9CA3AF]">담긴 자재가 없습니다</p>
            </div>
          ) : (
            <>
              <ul className="max-h-[420px] divide-y divide-[#EDEDED] overflow-y-auto">
                {draftKeys.map((code) => {
                  const m = materialByCode(code);
                  return (
                    <li key={code} className="px-4 py-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-medium text-[#091413]">
                            {m.name}
                          </p>
                          <p className="text-[10px] text-[#9CA3AF]">
                            {supplierByCode(m.supplierCode).name} · LT {m.leadTime}일
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setDraft((d) => {
                              const n = { ...d };
                              delete n[code];
                              return n;
                            })
                          }
                          className="shrink-0 rounded-[5px] p-0.5 text-[#9CA3AF] hover:text-red-600"
                          aria-label="삭제"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-[11px] tabular-nums text-[#6B7280]">
                          {num(draft[code])} {m.unit} × {num(m.curPrice)}
                        </span>
                        <span className="text-[12px] font-semibold tabular-nums text-[#091413]">
                          {won(draft[code] * m.curPrice)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-[#D7D7D7] bg-[#F5F5F5] px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12px] text-[#4B5563]">발주 예정액</span>
                  <span className="text-[16px] font-bold tabular-nums text-[#091413]">
                    {won(draftAmount)}
                  </span>
                </div>
                <Button
                  className="mt-2.5 w-full"
                  onClick={() => {
                    toast(`발주서 ${draftKeys.length}건이 생성되어 결재 상신되었습니다.`);
                    setDraft({});
                  }}
                >
                  <Send className="h-3.5 w-3.5" />
                  발주서 생성
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>

      <Card>
        <CardHead title="공급업체별 발주 집계" sub="초안 기준" />
        {draftKeys.length === 0 ? (
          <p className="px-4 py-8 text-center text-[12px] text-[#9CA3AF]">
            담긴 자재가 없습니다
          </p>
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                <Th>공급업체</Th>
                <Th>담당</Th>
                <Th>결제조건</Th>
                <Th className="text-right">품목수</Th>
                <Th className="text-right">발주액</Th>
                <Th>납기예정</Th>
                <Th>등급</Th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(
                draftKeys.reduce<Record<string, { cnt: number; amt: number; lt: number }>>(
                  (acc, code) => {
                    const m = materialByCode(code);
                    const cur = acc[m.supplierCode] ?? { cnt: 0, amt: 0, lt: 0 };
                    acc[m.supplierCode] = {
                      cnt: cur.cnt + 1,
                      amt: cur.amt + draft[code] * m.curPrice,
                      lt: Math.max(cur.lt, m.leadTime),
                    };
                    return acc;
                  },
                  {}
                )
              ).map(([code, v]) => {
                const sup = supplierByCode(code);
                const due = new Date("2026-08-14T00:00:00");
                due.setDate(due.getDate() + v.lt);
                return (
                  <tr key={code} className="hover:bg-[#F5F5F5]">
                    <Td className="font-medium">{sup.name}</Td>
                    <Td>{sup.manager}</Td>
                    <Td className="text-[#6B7280]">{sup.payTerm}</Td>
                    <Td className="text-right tabular-nums">{v.cnt}</Td>
                    <Td className="text-right font-semibold tabular-nums">
                      {won(v.amt)}
                    </Td>
                    <Td className="tabular-nums">
                      {due.toISOString().slice(0, 10)}
                    </Td>
                    <Td>
                      <Badge
                        tone={
                          sup.grade === "A"
                            ? "success"
                            : sup.grade === "B"
                              ? "primary"
                              : "warn"
                        }
                      >
                        {sup.grade}등급
                      </Badge>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
