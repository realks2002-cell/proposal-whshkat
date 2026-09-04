"use client";

import { useMemo, useState } from "react";
import { FileText, Printer, Search, FilePlus2, X } from "lucide-react";
import { useStore, useDerived, TODAY } from "@/lib/store";
import { Panel, Btn, Input, Select, Th, Td, PageHead, Pill, EmptyState, Modal, Toast } from "@/components/ui";
import { won, num, orderTotals, koreanAmount, addDays } from "@/lib/format";
import type { SalesDoc } from "@/lib/types";

const SUPPLIER = {
  bizNo: "128-81-40217",
  name: "대성기계(주)",
  ceo: "김대성",
  address: "경기도 시흥시 공단1대로 273번길 42",
  biz: "제조업",
  item: "산업기계 제조 · 부품 판매",
  tel: "031-499-2200",
  fax: "031-499-2201",
  bank: "기업은행 035-118842-01-011 (예금주 대성기계(주))",
};

export default function DocumentsPage() {
  const { db, addDoc } = useStore();
  const { custMap, itemMap } = useDerived();
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [view, setView] = useState<SalesDoc | null>(null);
  const [make, setMake] = useState(false);
  const [srcOrder, setSrcOrder] = useState("");
  const [newType, setNewType] = useState<"견적서" | "거래명세서">("거래명세서");
  const [toast, setToast] = useState<string | null>(null);

  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return db.docs.filter((d) => {
      if (type && d.type !== type) return false;
      if (k && !`${d.docNo} ${custMap.get(d.customerId)?.name} ${d.lines.map((l) => l.name).join(" ")}`.toLowerCase().includes(k)) return false;
      return true;
    });
  }, [db.docs, type, q, custMap]);

  function flash(m: string) { setToast(m); setTimeout(() => setToast(null), 2400); }

  function createFromOrder() {
    const o = db.orders.find((x) => x.id === srcOrder);
    if (!o) return;
    const d = addDoc({
      type: newType,
      customerId: o.customerId,
      orderId: o.id,
      date: TODAY,
      validUntil: newType === "견적서" ? addDays(TODAY, 30) : undefined,
      lines: o.lines.map((l) => {
        const it = itemMap.get(l.itemId)!;
        return { name: it.name, spec: it.spec, unit: it.unit, qty: l.qty, unitPrice: l.unitPrice };
      }),
      discount: o.discount,
      memo: `주문 ${o.orderNo} 기준 발행`,
    });
    setMake(false);
    setSrcOrder("");
    flash(`${d.docNo} 발행되었습니다`);
    setView(d);
  }

  return (
    <div className="anim-in">
      <PageHead title="견적서 · 거래명세서" sub={`${db.docs.length}건 발행`}
        right={<Btn variant="dark" onClick={() => setMake(true)}><FilePlus2 className="h-3.5 w-3.5" />주문에서 문서 발행</Btn>} />

      <Panel className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-[5px] border border-line bg-soft p-0.5">
            {["", "견적서", "거래명세서"].map((t) => (
              <button key={t || "all"} onClick={() => setType(t)}
                className={`rounded-[4px] px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${type === t ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
                {t || "전체"} <span className="tnum text-muted">({t ? db.docs.filter((d) => d.type === t).length : db.docs.length})</span>
              </button>
            ))}
          </div>
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="문서번호 · 거래처 · 품목" className="pl-8" />
          </div>
        </div>
      </Panel>

      <Panel title="문서 목록" icon={<FileText className="h-3.5 w-3.5" />} bodyClass="">
        {rows.length === 0 ? <EmptyState text="문서가 없습니다" sub="주문에서 문서를 발행해 보세요" /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr><Th>문서번호</Th><Th>구분</Th><Th>발행일</Th><Th>유효기간</Th><Th>거래처</Th><Th>품목</Th>
                  <Th className="text-right">공급가액</Th><Th className="text-right">부가세</Th><Th className="text-right">합계</Th><Th></Th></tr>
              </thead>
              <tbody>
                {rows.map((d) => {
                  const t = orderTotals(d.lines, d.discount);
                  return (
                    <tr key={d.id} className="cursor-pointer transition-colors hover:bg-soft" onClick={() => setView(d)}>
                      <Td className="font-mono text-[11.5px] font-semibold text-primary">{d.docNo}</Td>
                      <Td><Pill kind={d.type} /></Td>
                      <Td className="text-muted">{d.date}</Td>
                      <Td className="text-muted">{d.validUntil ?? "—"}</Td>
                      <Td className="font-semibold">{custMap.get(d.customerId)?.name}</Td>
                      <Td>{d.lines[0]?.name}{d.lines.length > 1 && <span className="text-muted"> 외 {d.lines.length - 1}</span>}</Td>
                      <Td className="tnum text-right">{num(t.supply)}</Td>
                      <Td className="tnum text-right text-muted">{num(t.vat)}</Td>
                      <Td className="tnum text-right font-semibold">{num(t.total)}</Td>
                      <Td><Btn size="sm" onClick={(e) => { e.stopPropagation(); setView(d); }}>미리보기</Btn></Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {view && (() => {
        const t = orderTotals(view.lines, view.discount);
        const c = custMap.get(view.customerId)!;
        return (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0B1C30]/40 p-6">
            <div className="mx-auto max-w-[860px]">
              <div className="mb-3 flex items-center justify-between no-print">
                <div className="text-[13px] font-semibold text-white">{view.docNo} · {c.name}</div>
                <div className="flex gap-2">
                  <Btn variant="primary" onClick={() => window.print()}><Printer className="h-3.5 w-3.5" />인쇄 / PDF 저장</Btn>
                  <Btn onClick={() => setView(null)}><X className="h-3.5 w-3.5" />닫기</Btn>
                </div>
              </div>

              <div className="print-sheet bg-white p-10 text-[#111] shadow-2xl" style={{ minHeight: 1000 }}>
                <h1 className="mb-6 text-center text-[30px] font-bold tracking-[0.5em]">
                  {view.type === "견적서" ? "견 적 서" : "거래명세서"}
                </h1>

                <div className="mb-4 flex gap-6">
                  <div className="flex-1">
                    <table className="w-full border-collapse text-[12px]">
                      <tbody>
                        {[
                          ["상 호", c.name],
                          ["담 당 자", `${c.manager} 귀하`],
                          [view.type === "견적서" ? "견적일자" : "거래일자", view.date.replace(/-/g, ". ")],
                          view.validUntil ? ["유효기간", `${view.validUntil.replace(/-/g, ". ")} 까지`] : ["문서번호", view.docNo],
                        ].map(([k, v]) => (
                          <tr key={k}>
                            <th className="w-24 border border-[#333] bg-[#F2F2F2] px-2 py-1.5 text-left font-semibold">{k}</th>
                            <td className="border border-[#333] px-2 py-1.5">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="mt-3 text-[12px] leading-relaxed">
                      {view.type === "견적서"
                        ? "아래와 같이 견적합니다."
                        : "아래와 같이 거래 내역을 통지합니다."}
                    </p>
                  </div>

                  <div className="w-[380px]">
                    <table className="w-full border-collapse text-[11.5px]">
                      <tbody>
                        <tr>
                          <th rowSpan={5} className="w-7 border border-[#333] bg-[#F2F2F2] px-1 text-center font-semibold leading-tight">공<br />급<br />자</th>
                          <th className="w-20 border border-[#333] bg-[#F2F2F2] px-2 py-1 text-left font-semibold">등록번호</th>
                          <td colSpan={2} className="tnum border border-[#333] px-2 py-1 tracking-wider">{SUPPLIER.bizNo}</td>
                        </tr>
                        <tr>
                          <th className="border border-[#333] bg-[#F2F2F2] px-2 py-1 text-left font-semibold">상 호</th>
                          <td className="border border-[#333] px-2 py-1">{SUPPLIER.name}</td>
                          <td className="relative w-[126px] border border-[#333] py-1 pl-2 pr-14">
                            성명 {SUPPLIER.ceo}
                            <span className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C0392B] text-[9px] font-bold leading-tight text-[#C0392B] opacity-90">
                              대성<br />기계
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <th className="border border-[#333] bg-[#F2F2F2] px-2 py-1 text-left font-semibold">사업장</th>
                          <td colSpan={2} className="border border-[#333] px-2 py-1">{SUPPLIER.address}</td>
                        </tr>
                        <tr>
                          <th className="border border-[#333] bg-[#F2F2F2] px-2 py-1 text-left font-semibold">업태 / 종목</th>
                          <td colSpan={2} className="border border-[#333] px-2 py-1">{SUPPLIER.biz} / {SUPPLIER.item}</td>
                        </tr>
                        <tr>
                          <th className="border border-[#333] bg-[#F2F2F2] px-2 py-1 text-left font-semibold">전화 / 팩스</th>
                          <td colSpan={2} className="tnum border border-[#333] px-2 py-1">{SUPPLIER.tel} / {SUPPLIER.fax}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <table className="mb-4 w-full border-collapse text-[13px]">
                  <tbody>
                    <tr>
                      <th className="w-28 border-2 border-[#333] bg-[#F2F2F2] px-2 py-2.5 font-bold">합계금액</th>
                      <td className="border-2 border-[#333] px-3 py-2.5 font-bold">
                        일금 {koreanAmount(t.total)}원정 <span className="tnum ml-2">( ₩ {num(t.total)} )</span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <table className="w-full border-collapse text-[11.5px]">
                  <thead>
                    <tr className="bg-[#F2F2F2]">
                      {["NO", "품 명", "규 격", "단위", "수량", "단 가", "공급가액", "세 액"].map((h) => (
                        <th key={h} className="border border-[#333] px-2 py-1.5 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {view.lines.map((l, i) => {
                      const amt = l.qty * l.unitPrice;
                      return (
                        <tr key={i}>
                          <td className="border border-[#333] px-2 py-1.5 text-center">{i + 1}</td>
                          <td className="border border-[#333] px-2 py-1.5">{l.name}</td>
                          <td className="border border-[#333] px-2 py-1.5">{l.spec}</td>
                          <td className="border border-[#333] px-2 py-1.5 text-center">{l.unit}</td>
                          <td className="tnum border border-[#333] px-2 py-1.5 text-right">{num(l.qty)}</td>
                          <td className="tnum border border-[#333] px-2 py-1.5 text-right">{num(l.unitPrice)}</td>
                          <td className="tnum border border-[#333] px-2 py-1.5 text-right">{num(amt)}</td>
                          <td className="tnum border border-[#333] px-2 py-1.5 text-right">{num(Math.round(amt * 0.1))}</td>
                        </tr>
                      );
                    })}
                    {Array.from({ length: Math.max(0, 8 - view.lines.length) }).map((_, i) => (
                      <tr key={`e${i}`}>
                        {Array.from({ length: 8 }).map((__, j) => <td key={j} className="border border-[#333] px-2 py-1.5">&nbsp;</td>)}
                      </tr>
                    ))}
                    {view.discount > 0 && (
                      <tr>
                        <td colSpan={6} className="border border-[#333] px-2 py-1.5 text-right font-semibold">할인</td>
                        <td className="tnum border border-[#333] px-2 py-1.5 text-right">-{num(view.discount)}</td>
                        <td className="border border-[#333]"></td>
                      </tr>
                    )}
                    <tr className="bg-[#F2F2F2] font-bold">
                      <td colSpan={6} className="border border-[#333] px-2 py-2 text-right">합 계</td>
                      <td className="tnum border border-[#333] px-2 py-2 text-right">{num(t.supply)}</td>
                      <td className="tnum border border-[#333] px-2 py-2 text-right">{num(t.vat)}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="mt-4 grid grid-cols-2 gap-4 text-[11.5px]">
                  <div className="border border-[#333] p-2.5">
                    <div className="mb-1 font-semibold">특기사항</div>
                    <div className="min-h-[46px] whitespace-pre-wrap leading-relaxed">{view.memo || "—"}</div>
                  </div>
                  <div className="border border-[#333] p-2.5">
                    <div className="mb-1 font-semibold">결제 계좌</div>
                    <div className="leading-relaxed">{SUPPLIER.bank}</div>
                    <div className="mt-1 text-[11px] text-[#555]">※ 상기 금액은 부가가치세가 포함된 금액입니다.</div>
                  </div>
                </div>
              </div>
              <div className="h-8" />
            </div>
          </div>
        );
      })()}

      <Modal open={make} onClose={() => setMake(false)} title="주문에서 문서 발행"
        footer={<><Btn variant="ghost" onClick={() => setMake(false)}>취소</Btn><Btn variant="dark" onClick={createFromOrder} disabled={!srcOrder}>발행</Btn></>}>
        <div className="space-y-3">
          <div className="flex gap-2">
            {(["거래명세서", "견적서"] as const).map((t) => (
              <button key={t} onClick={() => setNewType(t)}
                className={`flex-1 rounded-[5px] border px-3 py-2 text-[12.5px] font-semibold transition-colors ${newType === t ? "border-primary bg-primary-soft text-primary" : "border-line text-muted hover:bg-soft"}`}>
                {t}
              </button>
            ))}
          </div>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-muted-strong">대상 주문</span>
            <Select value={srcOrder} onChange={(e) => setSrcOrder(e.target.value)}>
              <option value="">주문을 선택하세요</option>
              {db.orders.slice(0, 40).map((o) => (
                <option key={o.id} value={o.id}>
                  {o.orderNo} · {custMap.get(o.customerId)?.name} · {won(orderTotals(o.lines, o.discount).total)}
                </option>
              ))}
            </Select>
          </label>
        </div>
      </Modal>

      <Toast msg={toast} />
    </div>
  );
}
