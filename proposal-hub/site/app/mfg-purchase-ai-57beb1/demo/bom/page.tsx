"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Clock, Download, History, Package, X } from "lucide-react";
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
  bomAmount,
  marketRates,
  materialByCode,
  models,
  supplierByCode,
} from "@/lib/demo-mfg/data";
import { num, pct, won } from "@/lib/demo-mfg/format";

export default function BomPage() {
  const [modelCode, setModelCode] = useState(models[0].code);
  const [selected, setSelected] = useState<string | null>(null);
  const toast = useToast();

  const model = models.find((m) => m.code === modelCode)!;
  const std = bomAmount(model, "std");
  const cur = bomAmount(model, "cur");
  const mat = selected ? materialByCode(selected) : null;

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="BOM · 구매정보"
        right={
          <>
            <Select
              value={modelCode}
              onChange={(e) => {
                setModelCode(e.target.value);
                setSelected(null);
              }}
            >
              {models.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.name}
                </option>
              ))}
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("BOM 엑셀 다운로드가 완료되었습니다.")}
            >
              <Download className="h-3.5 w-3.5" />
              엑셀
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-3">
        <Card className="px-4 py-3">
          <p className="text-[11px] text-[#6B7280]">현재 리비전</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-[20px] font-bold text-[#091413]">{model.rev}</span>
            <Badge tone="success">적용중</Badge>
          </div>
          <p className="mt-1 text-[11px] tabular-nums text-[#9CA3AF]">
            {model.revDate} 승인
          </p>
        </Card>
        <Card className="px-4 py-3">
          <p className="text-[11px] text-[#6B7280]">BOM 표준 원가</p>
          <p className="mt-1.5 text-[20px] font-bold tabular-nums text-[#091413]">
            {won(std)}
          </p>
          <p className="mt-1 text-[11px] text-[#9CA3AF]">
            {model.bom.length}개 자재 · 손실률 반영
          </p>
        </Card>
        <Card className="px-4 py-3">
          <p className="text-[11px] text-[#6B7280]">BOM 실행 원가</p>
          <p className="mt-1.5 text-[20px] font-bold tabular-nums text-[#091413]">
            {won(cur)}
          </p>
          <div className="mt-1">
            <Badge tone="danger">{pct(((cur - std) / std) * 100)}</Badge>
          </div>
        </Card>
        <Card className="px-4 py-3">
          <p className="text-[11px] text-[#6B7280]">환율 · LME 연동</p>
          <div className="mt-1.5 space-y-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#4B5563]">USD/KRW</span>
              <span className="font-semibold tabular-nums">
                {marketRates.usd.value.toFixed(1)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#4B5563]">LME 구리</span>
              <span className="font-semibold tabular-nums">
                {num(marketRates.copper.value)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#4B5563]">LME 알루미늄</span>
              <span className="font-semibold tabular-nums">
                {num(marketRates.aluminum.value)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <div className={clsx("grid gap-3", selected ? "grid-cols-5" : "grid-cols-1")}>
        <Card className={selected ? "col-span-3" : ""}>
          <CardHead
            title={`${model.name} BOM`}
            sub={`${model.rev} · 월 생산계획 ${num(model.monthlyQty)} EA`}
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>자재코드</Th>
                  <Th>품명</Th>
                  {!selected && <Th>규격</Th>}
                  <Th className="text-right">소요</Th>
                  <Th className="text-right">Loss</Th>
                  <Th>주 공급업체</Th>
                  <Th className="text-right">표준단가</Th>
                  <Th className="text-right">실행단가</Th>
                  <Th className="text-right">변동</Th>
                </tr>
              </thead>
              <tbody>
                {model.bom.map((line) => {
                  const m = materialByCode(line.materialCode);
                  const diff = ((m.curPrice - m.stdPrice) / m.stdPrice) * 100;
                  const active = selected === m.code;
                  return (
                    <tr
                      key={m.code}
                      onClick={() => setSelected(m.code)}
                      className={clsx(
                        "cursor-pointer transition-colors duration-150",
                        active ? "bg-[#447D9B]/8" : "hover:bg-[#F5F5F5]"
                      )}
                    >
                      <Td className="font-mono text-[11px] text-[#447D9B]">
                        {m.code}
                      </Td>
                      <Td className="font-medium">{m.name}</Td>
                      {!selected && (
                        <Td className="text-[#6B7280]">{m.spec}</Td>
                      )}
                      <Td className="text-right tabular-nums">
                        {line.qty} {m.unit}
                      </Td>
                      <Td className="text-right tabular-nums text-[#6B7280]">
                        {line.loss.toFixed(1)}%
                      </Td>
                      <Td>
                        <span className="flex items-center gap-1">
                          {supplierByCode(m.supplierCode).name}
                          {m.altSupplierCode && <Badge tone="primary">이원화</Badge>}
                          {m.lmeLinked && <Badge tone="accent">LME</Badge>}
                          {m.currency === "USD" && <Badge tone="warn">USD</Badge>}
                        </span>
                      </Td>
                      <Td className="text-right tabular-nums">{num(m.stdPrice)}</Td>
                      <Td className="text-right font-semibold tabular-nums">
                        {num(m.curPrice)}
                      </Td>
                      <Td
                        className={clsx(
                          "text-right font-semibold tabular-nums",
                          diff > 0 ? "text-red-600" : "text-[#6B7280]"
                        )}
                      >
                        {pct(diff)}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[#F5F5F5]">
                  <Td className="font-semibold" />
                  <Td className="font-semibold">합계</Td>
                  {!selected && <Td />}
                  <Td />
                  <Td />
                  <Td />
                  <Td className="text-right font-semibold tabular-nums">
                    {won(std)}
                  </Td>
                  <Td className="text-right font-semibold tabular-nums">
                    {won(cur)}
                  </Td>
                  <Td className="text-right font-semibold tabular-nums text-red-600">
                    {pct(((cur - std) / std) * 100)}
                  </Td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>

        {mat && (
          <div className="fade-up col-span-2 space-y-3">
            <Card>
              <CardHead
                title={mat.name}
                sub={mat.code}
                right={
                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-[5px] p-1 text-[#9CA3AF] hover:bg-[#F5F5F5]"
                    aria-label="닫기"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                }
              />
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 px-4 py-3.5">
                {[
                  ["규격", mat.spec],
                  ["분류", mat.category],
                  ["결제통화", mat.currency],
                  ["Lead Time", `${mat.leadTime}일`],
                  ["MOQ", `${num(mat.moq)} ${mat.unit}`],
                  ["MPQ", `${num(mat.mpq)} ${mat.unit}`],
                  ["주 공급업체", supplierByCode(mat.supplierCode).name],
                  [
                    "2차 공급업체",
                    mat.altSupplierCode
                      ? supplierByCode(mat.altSupplierCode).name
                      : "—",
                  ],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] text-[#6B7280]">{k}</span>
                    <span className="text-[12px] font-medium text-[#091413]">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-[#D7D7D7] bg-[#F5F5F5] px-4 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                  <Package className="h-3.5 w-3.5" />
                  최소 발주 로트 {num(mat.moq)} {mat.unit}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                  <Clock className="h-3.5 w-3.5" />
                  입고 예상 {mat.leadTime}일
                </div>
              </div>
            </Card>

            <Card>
              <CardHead
                title="단가 이력"
                sub={`${mat.priceHistory.length}건`}
                right={<History className="h-3.5 w-3.5 text-[#9CA3AF]" />}
              />
              <ol className="px-4 py-4">
                {mat.priceHistory
                  .slice()
                  .reverse()
                  .map((h, i, arr) => {
                    const prev = arr[i + 1];
                    const diff = prev
                      ? ((h.price - prev.price) / prev.price) * 100
                      : 0;
                    return (
                      <li key={h.date} className="relative flex gap-3 pb-4 last:pb-0">
                        <div className="flex flex-col items-center">
                          <span
                            className={clsx(
                              "mt-1 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white",
                              i === 0
                                ? "bg-[#FE7743] ring-2 ring-[#FE7743]/30"
                                : "bg-[#447D9B]"
                            )}
                          />
                          {i < arr.length - 1 && (
                            <span className="w-px flex-1 bg-[#D7D7D7]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1 pb-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[11px] font-semibold tabular-nums text-[#4B5563]">
                              {h.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="text-[13px] font-bold tabular-nums text-[#091413]">
                                {num(h.price)}원
                              </span>
                              {prev && (
                                <Badge tone={diff > 0 ? "danger" : "success"}>
                                  {pct(diff)}
                                </Badge>
                              )}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#091413]">{h.note}</p>
                          <p className="text-[10px] text-[#9CA3AF]">{h.supplier}</p>
                        </div>
                      </li>
                    );
                  })}
              </ol>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
