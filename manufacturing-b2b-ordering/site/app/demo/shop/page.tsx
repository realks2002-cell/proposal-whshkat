"use client";

import { useState } from "react";
import { Minus, Plus, FileInput, Check, Wrench } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { CATEGORIES, formatKRW, Product } from "@/lib/demo/data";
import { Card, PageHeader } from "@/components/demo/ui";

export default function ShopPage() {
  const { state, dispatch, priceFor } = useDemo();
  const [cat, setCat] = useState<string>("전체");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [added, setAdded] = useState<string | null>(null);

  const affiliate = state.affiliates.find((c) => c.id === state.currentAffiliateId);
  const list = state.products.filter((p) => cat === "전체" || p.category === cat);

  const getQty = (p: Product) => qty[p.id] ?? p.moq;
  const setQ = (p: Product, v: number) => setQty((q) => ({ ...q, [p.id]: Math.max(p.moq, v) }));

  const add = (p: Product) => {
    dispatch({ type: "ADD_TO_CART", productId: p.id, qty: getQty(p) });
    setAdded(p.id);
    setTimeout(() => setAdded((cur) => (cur === p.id ? null : cur)), 1200);
  };

  return (
    <div>
      <PageHeader eyebrow="Catalog" title="품목 구매요청" desc={`${affiliate?.name ?? ""} (${affiliate?.grade ?? ""} 등급) 적용 단가로 표시됩니다. 수량을 정하고 요청함에 담으세요.`} />

      <div className="mb-6 flex flex-wrap gap-2">
        {["전체", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-lg border px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
              cat === c ? "border-[#EA580C] bg-[#EA580C] text-white" : "border-[#DDE1E6] bg-white text-[#5B6470] hover:border-[#EA580C] hover:text-[#1A1F26]"
            }`}
          >{c}</button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const price = priceFor(state.currentAffiliateId, p);
          const discounted = price < p.basePrice;
          return (
            <Card key={p.id} className="flex flex-col p-4">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#EEF0F3] text-[#3D4550]"><Wrench className="h-5 w-5" /></span>
                <span className="rounded-md bg-[#EEF0F3] px-2 py-0.5 text-[11px] font-semibold text-[#5B6470]">{p.category}</span>
              </div>
              <p className="mt-3 font-mono text-[11px] font-bold tracking-tight text-[#EA580C]">{p.code}</p>
              <h3 className="mt-0.5 text-base font-bold text-[#1A1F26]">{p.name}</h3>
              <p className="text-xs text-[#8B93A0]">{p.spec}</p>
              <p className="mt-1 text-[11px] text-[#8B93A0]">발주단위 {p.unit} · MOQ {p.moq}</p>

              <div className="mt-3 flex items-end gap-2">
                <span className="text-lg font-bold text-[#1A1F26] tabular-nums">{formatKRW(price)}</span>
                {discounted && <span className="mb-0.5 text-xs text-[#8B93A0] line-through tabular-nums">{formatKRW(p.basePrice)}</span>}
              </div>
              {discounted && <span className="mt-1 inline-flex w-fit items-center rounded-md bg-[#EA580C]/10 px-2 py-0.5 text-[11px] font-bold text-[#EA580C]">계열사 단가 적용</span>}

              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center rounded-lg border border-[#DDE1E6]">
                  <button onClick={() => setQ(p, getQty(p) - 1)} className="grid h-9 w-9 place-items-center text-[#5B6470] hover:text-[#1A1F26]"><Minus className="h-4 w-4" /></button>
                  <input
                    value={getQty(p)}
                    onChange={(e) => setQ(p, parseInt(e.target.value) || p.moq)}
                    className="h-9 w-10 border-x border-[#DDE1E6] text-center text-sm font-bold text-[#1A1F26] focus:outline-none"
                  />
                  <button onClick={() => setQ(p, getQty(p) + 1)} className="grid h-9 w-9 place-items-center text-[#5B6470] hover:text-[#1A1F26]"><Plus className="h-4 w-4" /></button>
                </div>
                <button
                  onClick={() => add(p)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-white transition-colors ${
                    added === p.id ? "bg-emerald-600" : "bg-[#EA580C] hover:bg-[#C2410C]"
                  }`}
                >
                  {added === p.id ? <><Check className="h-4 w-4" /> 담김</> : <><FileInput className="h-4 w-4" /> 요청담기</>}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
