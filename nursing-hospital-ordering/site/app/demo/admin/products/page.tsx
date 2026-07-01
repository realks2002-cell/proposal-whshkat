"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Upload, Plus, Trash2, Check, AlertTriangle, Tag } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { CATEGORIES, formatKRW, Product } from "@/lib/demo/data";
import { exportPricingTemplate, parsePricingUpload } from "@/lib/demo/excel";
import { Card, PageHeader, Eyebrow } from "@/components/demo/ui";

export default function ProductsPage() {
  const { state, dispatch } = useDemo();
  const [hid, setHid] = useState(state.currentHospitalId);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [uploadMsg, setUploadMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const approved = state.hospitals.filter((h) => h.status === "approved");
  const hospital = approved.find((h) => h.id === hid) ?? approved[0];

  // 선택 병원 단가를 draft에 동기화
  useEffect(() => {
    const hp = state.pricing[hid] ?? {};
    setDraft(Object.fromEntries(state.products.map((p) => [p.id, String(hp[p.id] ?? p.basePrice)])));
  }, [hid, state.pricing, state.products]);

  const commit = (pid: string) => {
    const v = Math.round(Number(draft[pid]));
    if (Number.isFinite(v) && v > 0) dispatch({ type: "SET_PRICE", hospitalId: hid, productId: pid, price: v });
  };

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validIds = new Set(state.products.map((p) => p.id));
    const res = await parsePricingUpload(file, validIds);
    if (res.matched) dispatch({ type: "BULK_SET_PRICES", hospitalId: hid, entries: res.entries });
    setUploadMsg({ ok: res.errors === 0, text: `${res.matched}개 단가 반영${res.errors ? ` · ${res.errors}개 행 오류(무시)` : ""}` });
    if (fileRef.current) fileRef.current.value = "";
    setTimeout(() => setUploadMsg(null), 4000);
  };

  // 상품 추가 폼
  const [np, setNp] = useState({ name: "", category: CATEGORIES[0], unit: "", basePrice: "" });
  const addProduct = () => {
    const price = Math.round(Number(np.basePrice));
    if (!np.name.trim() || !np.unit.trim() || !Number.isFinite(price) || price <= 0) return;
    const nextNum = state.products.length + 1;
    const product: Product = { id: `p${nextNum}_${state.products.length}`, name: np.name.trim(), category: np.category, unit: np.unit.trim(), basePrice: price };
    dispatch({ type: "ADD_PRODUCT", product });
    setNp({ name: "", category: CATEGORIES[0], unit: "", basePrice: "" });
  };

  return (
    <div>
      <PageHeader eyebrow="Admin · Pricing" title="상품 · 병원별 단가 매핑" desc="상품을 등록하고, 병원마다 다른 공급단가를 개별 입력하거나 엑셀로 일괄 반영합니다." />

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* 병원별 단가 */}
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Eyebrow>병원별 맞춤단가</Eyebrow>
              <select
                value={hid}
                onChange={(e) => setHid(e.target.value)}
                className="rounded-lg border border-[#E0E6ED] bg-white px-3 py-1.5 text-sm font-bold text-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {approved.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => exportPricingTemplate(state.products, state.pricing[hid] ?? {}, hospital?.name ?? "")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E6ED] bg-white px-3 py-2 text-[13px] font-bold text-[#425466] transition-colors hover:border-[#2563EB]"
              ><Download className="h-4 w-4" /> 양식 다운로드</button>
              <button
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#1D4ED8]"
              ><Upload className="h-4 w-4" /> 엑셀 일괄 업로드</button>
              <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={onUpload} className="hidden" />
            </div>
          </div>

          {uploadMsg && (
            <div className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${uploadMsg.ok ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
              {uploadMsg.ok ? <Check className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />} {uploadMsg.text}
            </div>
          )}

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E6E8EE] text-[11px] uppercase tracking-wider text-[#8792A2]">
                  <th className="py-2 text-left font-bold">상품</th>
                  <th className="py-2 text-right font-bold">기본가</th>
                  <th className="py-2 text-right font-bold">공급단가</th>
                  <th className="py-2 text-right font-bold">할인</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF1F6]">
                {state.products.map((p) => {
                  const cur = Number(draft[p.id] ?? p.basePrice);
                  const disc = p.basePrice > 0 ? Math.round((1 - cur / p.basePrice) * 100) : 0;
                  return (
                    <tr key={p.id}>
                      <td className="py-2">
                        <p className="font-semibold text-[#0A2540]">{p.name}</p>
                        <p className="text-[11px] text-[#8792A2]">{p.unit}</p>
                      </td>
                      <td className="py-2 text-right tabular-nums text-[#8792A2]">{formatKRW(p.basePrice)}</td>
                      <td className="py-2 text-right">
                        <div className="inline-flex items-center rounded-lg border border-[#E0E6ED] focus-within:ring-2 focus-within:ring-[#2563EB]">
                          <span className="pl-2 text-xs text-[#8792A2]">₩</span>
                          <input
                            value={draft[p.id] ?? ""}
                            onChange={(e) => setDraft((d) => ({ ...d, [p.id]: e.target.value.replace(/[^0-9]/g, "") }))}
                            onBlur={() => commit(p.id)}
                            onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
                            className="w-24 bg-transparent px-1.5 py-1.5 text-right text-sm font-bold tabular-nums text-[#0A2540] focus:outline-none"
                          />
                        </div>
                      </td>
                      <td className="py-2 text-right">
                        {disc > 0 ? <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[11px] font-bold text-[#2563EB] tabular-nums">{disc}%</span> : <span className="text-xs text-[#AAB7C4]">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-[#8792A2]">단가 칸을 직접 수정하면 즉시 저장됩니다. 양식을 내려받아 채운 뒤 업로드하면 일괄 반영됩니다.</p>
        </Card>

        {/* 상품 마스터 */}
        <Card className="p-5">
          <Eyebrow>상품 마스터</Eyebrow>
          <div className="mt-4 space-y-2">
            <input value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="상품명"
              className="w-full rounded-lg border border-[#E0E6ED] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#8792A2] focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            <div className="flex gap-2">
              <select value={np.category} onChange={(e) => setNp({ ...np, category: e.target.value })}
                className="flex-1 rounded-lg border border-[#E0E6ED] bg-white px-3 py-2 text-sm text-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input value={np.unit} onChange={(e) => setNp({ ...np, unit: e.target.value })} placeholder="규격(예: 1box/100매)"
                className="flex-1 rounded-lg border border-[#E0E6ED] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#8792A2] focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
            <div className="flex gap-2">
              <div className="flex flex-1 items-center rounded-lg border border-[#E0E6ED] focus-within:ring-2 focus-within:ring-[#2563EB]">
                <span className="pl-3 text-sm text-[#8792A2]">₩</span>
                <input value={np.basePrice} onChange={(e) => setNp({ ...np, basePrice: e.target.value.replace(/[^0-9]/g, "") })} placeholder="기본가"
                  className="w-full bg-transparent px-2 py-2 text-sm font-semibold tabular-nums text-[#0A2540] placeholder:font-normal placeholder:text-[#8792A2] focus:outline-none" />
              </div>
              <button onClick={addProduct} className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"><Plus className="h-4 w-4" /> 등록</button>
            </div>
          </div>

          <div className="mt-5 max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
            {state.products.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-lg border border-[#EEF1F6] bg-[#F6F9FC] px-3 py-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-[#697386]"><Tag className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#0A2540]">{p.name}</p>
                  <p className="text-[11px] text-[#8792A2]">{p.category} · {p.unit} · {formatKRW(p.basePrice)}</p>
                </div>
                <button onClick={() => { if (confirm(`'${p.name}' 상품을 삭제할까요?`)) dispatch({ type: "DELETE_PRODUCT", id: p.id }); }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#8792A2] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
