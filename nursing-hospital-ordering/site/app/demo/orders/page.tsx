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
          <span className={`h-1.5 w-1.5 rounded-full ${i <= idx ? "bg-[#2563EB]" : "bg-[#E6E8EE]"}`} />
          <span className={`text-[11px] ${i <= idx ? "font-semibold text-[#0A2540]" : "text-[#8792A2]"}`}>{s}</span>
          {i < ORDER_FLOW.length - 1 && <span className={`h-px w-4 ${i < idx ? "bg-[#2563EB]" : "bg-[#E6E8EE]"}`} />}
        </div>
      ))}
    </div>
  );
}

export default function OrdersPage() {
  const { state } = useDemo();
  const [open, setOpen] = useState<string | null>(null);

  const hospital = state.hospitals.find((h) => h.id === state.currentHospitalId);
  const orders = state.orders.filter((o) => o.hospitalId === state.currentHospitalId);

  return (
    <div>
      <PageHeader eyebrow="Order History" title="발주 이력" desc={`${hospital?.name ?? ""}의 발주 내역과 배송·정산 상태입니다.`} />

      {!orders.length ? (
        <Card className="flex flex-col items-center justify-center border-dashed border-[#E0E6ED] py-20 text-center">
          <ClipboardList className="h-8 w-8 text-[#AAB7C4]" />
          <p className="mt-3 text-sm text-[#697386]">발주 내역이 없습니다.</p>
          <Link href="/demo/shop" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">상품 발주하러 가기 <ArrowRight className="h-4 w-4" /></Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const isOpen = open === o.id;
            return (
              <Card key={o.id} className="overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : o.id)} className="flex w-full items-center gap-4 p-4 text-left">
                  {isOpen ? <ChevronDown className="h-4 w-4 text-[#8792A2]" /> : <ChevronRight className="h-4 w-4 text-[#8792A2]" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#0A2540]">{o.id}</span>
                      <StatusPill status={o.status} />
                      <SettlePill status={o.settle} />
                    </div>
                    <p className="mt-0.5 text-xs text-[#8792A2]">{o.createdAt} · {o.items.length}개 품목</p>
                  </div>
                  <div className="hidden sm:block"><Progress status={o.status} /></div>
                  <span className="text-sm font-bold text-[#0A2540] tabular-nums">{formatKRW(o.total)}</span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#EEF1F6] bg-[#F6F9FC] px-4 py-3">
                    <div className="sm:hidden mb-3"><Progress status={o.status} /></div>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-[11px] uppercase tracking-wider text-[#8792A2]">
                          <th className="py-1.5 text-left font-bold">상품</th>
                          <th className="py-1.5 text-right font-bold">단가</th>
                          <th className="py-1.5 text-right font-bold">수량</th>
                          <th className="py-1.5 text-right font-bold">금액</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6E8EE]">
                        {o.items.map((it) => (
                          <tr key={it.productId}>
                            <td className="py-2 text-[#425466]">{it.name}</td>
                            <td className="py-2 text-right tabular-nums text-[#697386]">{formatKRW(it.price)}</td>
                            <td className="py-2 text-right tabular-nums text-[#697386]">{it.qty}</td>
                            <td className="py-2 text-right font-semibold tabular-nums text-[#0A2540]">{formatKRW(it.price * it.qty)}</td>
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
