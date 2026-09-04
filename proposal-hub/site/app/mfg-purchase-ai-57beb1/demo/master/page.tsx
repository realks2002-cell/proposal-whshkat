"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Download, Plus, Search } from "lucide-react";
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
import {
  materials,
  models,
  stockByCode,
  supplierByCode,
  suppliers,
} from "@/lib/demo-mfg/data";
import { num, pct, won } from "@/lib/demo-mfg/format";

const tabs = [
  { key: "supplier", label: "공급업체" },
  { key: "material", label: "자재 마스터" },
  { key: "model", label: "모델" },
] as const;

export default function MasterPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("supplier");
  const [q, setQ] = useState("");
  const toast = useToast();

  const kw = q.trim().toLowerCase();

  return (
    <div className="mx-auto max-w-[1360px] space-y-4 p-5">
      <PageTitle
        title="기준정보"
        right={
          <>
            <div className="relative w-[220px]">
              <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="검색"
                className="h-[30px] w-full rounded-[5px] border border-[#D7D7D7] bg-white pr-3 pl-8 text-[12px] text-[#091413] outline-none placeholder:text-[#9CA3AF] focus:ring-2 focus:ring-[#447D9B]"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("기준정보 엑셀 다운로드가 완료되었습니다.")}
            >
              <Download className="h-3.5 w-3.5" />
              엑셀
            </Button>
            <Button size="sm" onClick={() => toast("등록 폼이 열렸습니다.")}>
              <Plus className="h-3.5 w-3.5" />
              신규 등록
            </Button>
          </>
        }
      />

      <div className="flex gap-1 border-b border-[#D7D7D7]">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={clsx(
              "-mb-px border-b-2 px-3.5 py-2 text-[13px] transition-colors duration-150",
              tab === t.key
                ? "border-[#447D9B] font-semibold text-[#091413]"
                : "border-transparent text-[#6B7280] hover:text-[#091413]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "supplier" && (
        <Card>
          <CardHead title="공급업체" sub={`${suppliers.length}개사`} />
          <table className="w-full">
            <thead>
              <tr>
                <Th>코드</Th>
                <Th>업체명</Th>
                <Th>품목군</Th>
                <Th>담당자</Th>
                <Th>연락처</Th>
                <Th>결제조건</Th>
                <Th className="text-right">누적 구매액</Th>
                <Th className="text-right">납기준수</Th>
                <Th className="text-right">불량률</Th>
                <Th>등급</Th>
                <Th>상태</Th>
              </tr>
            </thead>
            <tbody>
              {suppliers
                .filter(
                  (s) =>
                    !kw ||
                    s.name.toLowerCase().includes(kw) ||
                    s.category.toLowerCase().includes(kw) ||
                    s.code.toLowerCase().includes(kw)
                )
                .map((s) => (
                  <tr key={s.code} className="hover:bg-[#F5F5F5]">
                    <Td className="font-mono text-[11px] text-[#447D9B]">
                      {s.code}
                    </Td>
                    <Td className="font-medium">{s.name}</Td>
                    <Td className="text-[#6B7280]">{s.category}</Td>
                    <Td>{s.manager}</Td>
                    <Td className="font-mono text-[11px] text-[#6B7280]">
                      {s.phone}
                    </Td>
                    <Td className="text-[#6B7280]">{s.payTerm}</Td>
                    <Td className="text-right font-semibold tabular-nums">
                      {won(s.ytdAmount)}
                    </Td>
                    <Td className="text-right tabular-nums">
                      {s.onTimeRate.toFixed(1)}%
                    </Td>
                    <Td className="text-right tabular-nums">
                      {s.defectRate.toFixed(2)}%
                    </Td>
                    <Td>
                      <Badge
                        tone={
                          s.grade === "A"
                            ? "success"
                            : s.grade === "B"
                              ? "primary"
                              : "warn"
                        }
                      >
                        {s.grade}
                      </Badge>
                    </Td>
                    <Td>
                      <Badge tone={s.status === "신규" ? "accent" : "muted"}>
                        {s.status}
                      </Badge>
                    </Td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "material" && (
        <Card>
          <CardHead title="자재 마스터" sub={`${materials.length}개 품목`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>자재코드</Th>
                  <Th>품명</Th>
                  <Th>규격</Th>
                  <Th>분류</Th>
                  <Th>주 공급업체</Th>
                  <Th className="text-right">표준단가</Th>
                  <Th className="text-right">실행단가</Th>
                  <Th className="text-right">변동</Th>
                  <Th className="text-right">LT</Th>
                  <Th className="text-right">MOQ</Th>
                  <Th className="text-right">MPQ</Th>
                  <Th className="text-right">현재고</Th>
                </tr>
              </thead>
              <tbody>
                {materials
                  .filter(
                    (m) =>
                      !kw ||
                      m.name.toLowerCase().includes(kw) ||
                      m.code.toLowerCase().includes(kw) ||
                      m.category.toLowerCase().includes(kw)
                  )
                  .map((m) => {
                    const diff = ((m.curPrice - m.stdPrice) / m.stdPrice) * 100;
                    return (
                      <tr key={m.code} className="hover:bg-[#F5F5F5]">
                        <Td className="font-mono text-[11px] text-[#447D9B]">
                          {m.code}
                        </Td>
                        <Td className="font-medium">{m.name}</Td>
                        <Td className="text-[#6B7280]">{m.spec}</Td>
                        <Td>
                          <span className="flex items-center gap-1">
                            {m.category}
                            {m.lmeLinked && <Badge tone="accent">LME</Badge>}
                            {m.currency === "USD" && <Badge tone="warn">USD</Badge>}
                          </span>
                        </Td>
                        <Td>{supplierByCode(m.supplierCode).name}</Td>
                        <Td className="text-right tabular-nums">
                          {num(m.stdPrice)}
                        </Td>
                        <Td className="text-right font-semibold tabular-nums">
                          {num(m.curPrice)}
                        </Td>
                        <Td
                          className={clsx(
                            "text-right font-semibold tabular-nums",
                            diff > 0 ? "text-red-600" : "text-[#9CA3AF]"
                          )}
                        >
                          {pct(diff)}
                        </Td>
                        <Td className="text-right tabular-nums">{m.leadTime}일</Td>
                        <Td className="text-right tabular-nums">{num(m.moq)}</Td>
                        <Td className="text-right tabular-nums">{num(m.mpq)}</Td>
                        <Td className="text-right tabular-nums">
                          {num(stockByCode(m.code).onHand)}
                        </Td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "model" && (
        <Card>
          <CardHead title="모델" sub={`${models.length}개 모델`} />
          <table className="w-full">
            <thead>
              <tr>
                <Th>모델코드</Th>
                <Th>모델명</Th>
                <Th>구분</Th>
                <Th>BOM Rev.</Th>
                <Th>승인일</Th>
                <Th className="text-right">자재 수</Th>
                <Th className="text-right">월 생산계획</Th>
              </tr>
            </thead>
            <tbody>
              {models
                .filter(
                  (m) =>
                    !kw ||
                    m.name.toLowerCase().includes(kw) ||
                    m.code.toLowerCase().includes(kw)
                )
                .map((m) => (
                  <tr key={m.code} className="hover:bg-[#F5F5F5]">
                    <Td className="font-mono text-[11px] text-[#447D9B]">
                      {m.code}
                    </Td>
                    <Td className="font-medium">{m.name}</Td>
                    <Td className="text-[#6B7280]">{m.category}</Td>
                    <Td>
                      <Badge tone="muted">{m.rev}</Badge>
                    </Td>
                    <Td className="tabular-nums text-[#6B7280]">{m.revDate}</Td>
                    <Td className="text-right tabular-nums">{m.bom.length}</Td>
                    <Td className="text-right tabular-nums">
                      {num(m.monthlyQty)} EA
                    </Td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
