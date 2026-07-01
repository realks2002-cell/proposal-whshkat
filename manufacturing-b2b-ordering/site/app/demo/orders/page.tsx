"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, ClipboardList, ArrowRight } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { formatKRW, ORDER_FLOW, OrderStatus } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill, SettlePill } from "@/components/demo/ui";

function Progress({ status }: { status: OrderStatus }) {
  const idx = ORDER_FLOW.indexOf(status);
  return (
    <div className="flex items-center gap-1.5">
      {ORDER_FLOW.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${i <= idx ? "bg-[#EA580C]" : "bg-[#DDE1E6]"}`} />
          <span className={`text-[11px] ${i <= idx ? "font-semibold text-[#1A1F26]" : "text-[#8B93A0]"}`}>{s}</span>
          {i < ORDER_FLOW.length - 1 && <span className={`h-px w-4 ${i < idx ? "bg-[#EA580C]" : "bg-[#DDE1E6]"}`} />}
        </div>
      ))}
    </div>
  );
}

export default function OrdersPage() {
  const { state } = useDemo();
  const [open, setOpen] = useState<string | null>(null);

  const affiliate = state.affiliates.find((c) => c.id === state.currentAffiliateId);
  const orders = state.orders.filter((o) => o.affiliateId === state.currentAffiliateId);

  return (
    <div>
      <PageHeader eyebrow="Request History" title="구매요청 이력" desc={`${affiliate?.name ?? ""}의 구매요청 내역과 발주·입고·정산 상태입니다.`} />

      {!orders.length ? (
        <Card className="flex flex-col items-center justify-center border-dashed border-[#DDE1E6] py-20 text-center">
          <ClipboardList className="h-8 w-8 text-[#AAB2BD]" />
          <p className="mt-3 text-sm text-[#5B6470]">구매요청 내역이 없습니다.</p>
          <Link href="/demo/shop" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">품목 구매요청하러 가기 <ArrowRight className="h-4 w-4" /></Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const isOpen = open === o.id;
            return (
              <Card key={o.id} className="overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : o.id)} className="flex w-full items-center gap-4 p-4 text-left">
                  {isOpen ? <ChevronDown className="h-4 w-4 text-[#8B93A0]" /> : <ChevronRight className="h-4 w-4 text-[#8B93A0]" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#1A1F26]">{o.id}</span>
                      <StatusPill status={o.status} />
                      <SettlePill status={o.settle} />
                    </div>
                    <p className="mt-0.5 text-xs text-[#8B93A0]">{o.createdAt} · {o.items.length}개 품목</p>
                  </div>
                  <div className="hidden sm:block"><Progress status={o.status} /></div>
                  <span className="text-sm font-bold text-[#1A1F26] tabular-nums">{formatKRW(o.total)}</span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#EEF0F3] bg-[#FAFBFC] px-4 py-3">
                    <div className="sm:hidden mb-3"><Progress status={o.status} /></div>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-[11px] uppercase tracking-wider text-[#8B93A0]">
                          <th className="py-1.5 text-left font-bold">품번 · 품명</th>
                          <th className="py-1.5 text-right font-bold">단가</th>
                          <th className="py-1.5 text-right font-bold">수량</th>
                          <th className="py-1.5 text-right font-bold">금액</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E3E6EA]">
                        {o.items.map((it) => (
                          <tr key={it.productId}>
                            <td className="py-2 text-[#3D4550]"><span className="font-mono text-[11px] font-bold text-[#EA580C]">{it.code}</span> · {it.name}</td>
                            <td className="py-2 text-right tabular-nums text-[#5B6470]">{formatKRW(it.price)}</td>
                            <td className="py-2 text-right tabular-nums text-[#5B6470]">{it.qty}</td>
                            <td className="py-2 text-right font-semibold tabular-nums text-[#1A1F26]">{formatKRW(it.price * it.qty)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
