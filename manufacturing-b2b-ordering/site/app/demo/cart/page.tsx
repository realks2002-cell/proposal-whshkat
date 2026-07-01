"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, FileInput, Check, ArrowRight, Building2 } from "lucide-react";
import { useDemo, makeOrderId, todayISO } from "@/lib/demo/store";
import { formatKRW, Order, Product } from "@/lib/demo/data";
import { Card, PageHeader } from "@/components/demo/ui";

export default function CartPage() {
  const { state, dispatch, priceFor } = useDemo();
  const [placed, setPlaced] = useState<string | null>(null);

  const affiliate = state.affiliates.find((c) => c.id === state.currentAffiliateId);
  const lines = state.cart
    .map((l) => {
      const p = state.products.find((x) => x.id === l.productId);
      if (!p) return null;
      const price = priceFor(state.currentAffiliateId, p);
      return { ...l, product: p, price, amount: price * l.qty };
    })
    .filter(Boolean) as { productId: string; qty: number; product: Product; price: number; amount: number }[];

  const total = lines.reduce((a, l) => a + l.amount, 0);

  const placeOrder = () => {
    if (!lines.length) return;
    const order: Order = {
      id: makeOrderId(state.orders),
      affiliateId: state.currentAffiliateId,
      items: lines.map((l) => ({ productId: l.productId, code: l.product.code, name: l.product.name, qty: l.qty, price: l.price })),
      total,
      status: "요청접수",
      settle: "미정산",
      createdAt: todayISO(),
    };
    dispatch({ type: "PLACE_ORDER", order });
    setPlaced(order.id);
  };

  if (placed) {
    return (
      <div>
        <PageHeader eyebrow="Request Submitted" title="구매요청이 접수되었습니다" />
        <Card className="mx-auto max-w-lg p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-7 w-7" /></span>
          <p className="mt-4 text-lg font-bold text-[#1A1F26]">요청번호 {placed}</p>
          <p className="mt-1 text-sm text-[#5B6470]">{affiliate?.name} · 본사 구매팀이 전 계열사 요청과 함께 집계해 통합 발주를 진행합니다.</p>
          <div className="mt-6 flex justify-center gap-2">
            <Link href="/demo/orders" className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">요청 이력 보기 <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/demo/shop" className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE1E6] px-4 py-2.5 text-sm font-bold text-[#3D4550] transition-colors hover:border-[#EA580C]">계속 요청</Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Request Sheet" title="요청함" desc={`${affiliate?.name ?? ""} · 계열사 적용 단가 기준`} />

      {!lines.length ? (
        <Card className="flex flex-col items-center justify-center border-dashed border-[#DDE1E6] py-20 text-center">
          <FileInput className="h-8 w-8 text-[#AAB2BD]" />
          <p className="mt-3 text-sm text-[#5B6470]">요청함이 비어 있습니다.</p>
          <Link href="/demo/shop" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">품목 구매요청하러 가기 <ArrowRight className="h-4 w-4" /></Link>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="divide-y divide-[#EEF0F3]">
            {lines.map((l) => (
              <div key={l.productId} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-bold text-[#EA580C]">{l.product.code}</p>
                  <p className="truncate text-sm font-bold text-[#1A1F26]">{l.product.name}</p>
                  <p className="text-xs text-[#8B93A0]">{l.product.unit} · {formatKRW(l.price)}</p>
                </div>
                <div className="flex items-center rounded-lg border border-[#DDE1E6]">
                  <button onClick={() => dispatch({ type: "SET_CART_QTY", productId: l.productId, qty: l.qty - 1 })} className="grid h-8 w-8 place-items-center text-[#5B6470] hover:text-[#1A1F26]"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-9 text-center text-sm font-bold text-[#1A1F26] tabular-nums">{l.qty}</span>
                  <button onClick={() => dispatch({ type: "SET_CART_QTY", productId: l.productId, qty: l.qty + 1 })} className="grid h-8 w-8 place-items-center text-[#5B6470] hover:text-[#1A1F26]"><Plus className="h-3.5 w-3.5" /></button>
                </div>
                <span className="w-24 text-right text-sm font-bold text-[#1A1F26] tabular-nums">{formatKRW(l.amount)}</span>
                <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", productId: l.productId })} className="grid h-8 w-8 place-items-center rounded-lg text-[#8B93A0] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </Card>

          <div className="lg:sticky lg:top-36 h-fit">
            <Card className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B93A0]">요청 요약</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#5B6470]"><span>품목 수</span><span className="font-semibold text-[#1A1F26] tabular-nums">{lines.length}종 / {lines.reduce((a, l) => a + l.qty, 0)}개</span></div>
                <div className="flex justify-between text-[#5B6470]"><span>처리</span><span className="inline-flex items-center gap-1 font-semibold text-[#1A1F26]"><Building2 className="h-3.5 w-3.5" /> 본사 구매팀 통합 집계</span></div>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-[#E3E6EA] pt-4">
                <span className="text-sm font-bold text-[#1A1F26]">총 요청금액</span>
                <span className="text-xl font-bold text-[#1A1F26] tabular-nums">{formatKRW(total)}</span>
              </div>
              <button onClick={placeOrder} className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]">
                구매요청 제출 <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-2 text-center text-[11px] text-[#8B93A0]">제출 시 본사 구매팀 집계 대상에 포함됩니다.</p>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
