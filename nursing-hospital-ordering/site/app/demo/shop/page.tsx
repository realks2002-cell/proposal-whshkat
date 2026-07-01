"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart, Check, Package } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { CATEGORIES, formatKRW, Product } from "@/lib/demo/data";
import { Card, PageHeader } from "@/components/demo/ui";

export default function ShopPage() {
  const { state, dispatch, priceFor } = useDemo();
  const [cat, setCat] = useState<string>("전체");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [added, setAdded] = useState<string | null>(null);

  const hospital = state.hospitals.find((h) => h.id === state.currentHospitalId);
  const list = state.products.filter((p) => cat === "전체" || p.category === cat);

  const getQty = (id: string) => qty[id] ?? 1;
  const setQ = (id: string, v: number) => setQty((q) => ({ ...q, [id]: Math.max(1, v) }));

  const add = (p: Product) => {
    dispatch({ type: "ADD_TO_CART", productId: p.id, qty: getQty(p.id) });
    setAdded(p.id);
    setTimeout(() => setAdded((cur) => (cur === p.id ? null : cur)), 1200);
  };

  return (
    <div>
      <PageHeader eyebrow="Catalog" title="상품 발주" desc={`${hospital?.name ?? ""} 전용 공급단가로 표시됩니다. 수량을 정하고 장바구니에 담으세요.`} />

      <div className="mb-6 flex flex-wrap gap-2">
        {["전체", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
              cat === c ? "border-[#2563EB] bg-[#2563EB] text-white" : "border-[#E0E6ED] bg-white text-[#697386] hover:border-[#2563EB] hover:text-[#0A2540]"
            }`}
          >{c}</button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const price = priceFor(state.currentHospitalId, p);
          const discounted = price < p.basePrice;
          return (
            <Card key={p.id} className="flex flex-col p-4">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#EEF3F8] text-[#425466]"><Package className="h-5 w-5" /></span>
                <span className="rounded-full bg-[#EEF3F8] px-2 py-0.5 text-[11px] font-semibold text-[#697386]">{p.category}</span>
              </div>
              <h3 className="mt-3 text-base font-bold text-[#0A2540]">{p.name}</h3>
              <p className="text-xs text-[#8792A2]">{p.unit}</p>

              <div className="mt-3 flex items-end gap-2">
                <span className="text-lg font-bold text-[#0A2540] tabular-nums">{formatKRW(price)}</span>
                {discounted && <span className="mb-0.5 text-xs text-[#8792A2] line-through tabular-nums">{formatKRW(p.basePrice)}</span>}
              </div>
              {discounted && <span className="mt-1 inline-flex w-fit items-center rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[11px] font-bold text-[#2563EB]">맞춤단가 적용</span>}

              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center rounded-lg border border-[#E0E6ED]">
                  <button onClick={() => setQ(p.id, getQty(p.id) - 1)} className="grid h-9 w-9 place-items-center text-[#697386] hover:text-[#0A2540]"><Minus className="h-4 w-4" /></button>
                  <input
                    value={getQty(p.id)}
                    onChange={(e) => setQ(p.id, parseInt(e.target.value) || 1)}
                    className="h-9 w-10 border-x border-[#E0E6ED] text-center text-sm font-bold text-[#0A2540] focus:outline-none"
                  />
                  <button onClick={() => setQ(p.id, getQty(p.id) + 1)} className="grid h-9 w-9 place-items-center text-[#697386] hover:text-[#0A2540]"><Plus className="h-4 w-4" /></button>
                </div>
                <button
                  onClick={() => add(p)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-white transition-colors ${
                    added === p.id ? "bg-emerald-600" : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                  }`}
                >
                  {added === p.id ? <><Check className="h-4 w-4" /> 담김</> : <><ShoppingCart className="h-4 w-4" /> 담기</>}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
