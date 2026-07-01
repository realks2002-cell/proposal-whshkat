"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingCart, Check, ArrowRight, Wallet } from "lucide-react";
import { useDemo, makeOrderId, todayISO } from "@/lib/demo/store";
import { formatKRW, Order, Product } from "@/lib/demo/data";
import { Card, PageHeader } from "@/components/demo/ui";

export default function CartPage() {
  const { state, dispatch, priceFor } = useDemo();
  const [placed, setPlaced] = useState<string | null>(null);

  const hospital = state.hospitals.find((h) => h.id === state.currentHospitalId);
  const lines = state.cart
    .map((l) => {
      const p = state.products.find((x) => x.id === l.productId);
      if (!p) return null;
      const price = priceFor(state.currentHospitalId, p);
      return { ...l, product: p, price, amount: price * l.qty };
    })
    .filter(Boolean) as { productId: string; qty: number; product: Product; price: number; amount: number }[];

  const total = lines.reduce((a, l) => a + l.amount, 0);

  const placeOrder = () => {
    if (!lines.length) return;
    const order: Order = {
      id: makeOrderId(state.orders),
      hospitalId: state.currentHospitalId,
      items: lines.map((l) => ({ productId: l.productId, name: l.product.name, qty: l.qty, price: l.price })),
      total,
      status: "발주완료",
      settle: "미정산",
      createdAt: todayISO(),
    };
    dispatch({ type: "PLACE_ORDER", order });
    setPlaced(order.id);
  };

  if (placed) {
    return (
      <div>
        <PageHeader eyebrow="Order Placed" title="발주가 접수되었습니다" />
        <Card className="mx-auto max-w-lg p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-7 w-7" /></span>
          <p className="mt-4 text-lg font-bold text-[#0A2540]">발주번호 {placed}</p>
          <p className="mt-1 text-sm text-[#697386]">{hospital?.name} · 결제 없이 후불·통합정산으로 처리됩니다. 관리자 확인 후 출고가 진행됩니다.</p>
          <div className="mt-6 flex justify-center gap-2">
            <Link href="/demo/orders" className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">발주 이력 보기 <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/demo/shop" className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E6ED] px-4 py-2.5 text-sm font-bold text-[#425466] transition-colors hover:border-[#2563EB]">계속 발주</Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Cart" title="장바구니" desc={`${hospital?.name ?? ""} · 맞춤단가 기준`} />

      {!lines.length ? (
        <Card className="flex flex-col items-center justify-center border-dashed border-[#E0E6ED] py-20 text-center">
          <ShoppingCart className="h-8 w-8 text-[#AAB7C4]" />
          <p className="mt-3 text-sm text-[#697386]">장바구니가 비어 있습니다.</p>
          <Link href="/demo/shop" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">상품 발주하러 가기 <ArrowRight className="h-4 w-4" /></Link>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="divide-y divide-[#EEF1F6]">
            {lines.map((l) => (
              <div key={l.productId} className="flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#0A2540]">{l.product.name}</p>
                  <p className="text-xs text-[#8792A2]">{l.product.unit} · {formatKRW(l.price)}</p>
                </div>
                <div className="flex items-center rounded-lg border border-[#E0E6ED]">
                  <button onClick={() => dispatch({ type: "SET_CART_QTY", productId: l.productId, qty: l.qty - 1 })} className="grid h-8 w-8 place-items-center text-[#697386] hover:text-[#0A2540]"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-9 text-center text-sm font-bold text-[#0A2540] tabular-nums">{l.qty}</span>
                  <button onClick={() => dispatch({ type: "SET_CART_QTY", productId: l.productId, qty: l.qty + 1 })} className="grid h-8 w-8 place-items-center text-[#697386] hover:text-[#0A2540]"><Plus className="h-3.5 w-3.5" /></button>
                </div>
                <span className="w-24 text-right text-sm font-bold text-[#0A2540] tabular-nums">{formatKRW(l.amount)}</span>
                <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", productId: l.productId })} className="grid h-8 w-8 place-items-center rounded-lg text-[#8792A2] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </Card>

          <div className="lg:sticky lg:top-36 h-fit">
            <Card className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8792A2]">발주 요약</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#697386]"><span>품목 수</span><span className="font-semibold text-[#0A2540] tabular-nums">{lines.length}종 / {lines.reduce((a, l) => a + l.qty, 0)}개</span></div>
                <div className="flex justify-between text-[#697386]"><span>결제 방식</span><span className="inline-flex items-center gap-1 font-semibold text-[#0A2540]"><Wallet className="h-3.5 w-3.5" /> 후불·통합정산</span></div>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-[#E6E8EE] pt-4">
                <span className="text-sm font-bold text-[#0A2540]">총 발주금액</span>
                <span className="text-xl font-bold text-[#0A2540] tabular-nums">{formatKRW(total)}</span>
              </div>
              <button onClick={placeOrder} className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]">
                발주 요청하기 <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-2 text-center text-[11px] text-[#8792A2]">결제 단계 없이 발주가 접수됩니다 (후불 정산).</p>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
