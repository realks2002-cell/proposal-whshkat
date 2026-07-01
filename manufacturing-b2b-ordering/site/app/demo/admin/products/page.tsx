"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Upload, Plus, Trash2, Check, AlertTriangle, Wrench } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { CATEGORIES, formatKRW, Product } from "@/lib/demo/data";
import { exportPricingTemplate, parsePricingUpload } from "@/lib/demo/excel";
import { Card, PageHeader, Eyebrow } from "@/components/demo/ui";

export default function ProductsPage() {
  const { state, dispatch } = useDemo();
  const [cid, setCid] = useState(state.currentAffiliateId);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [uploadMsg, setUploadMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const approved = state.affiliates.filter((c) => c.status === "approved");
  const affiliate = approved.find((c) => c.id === cid) ?? approved[0];

  // 선택 계열사 단가를 draft에 동기화
  useEffect(() => {
    const cp = state.pricing[cid] ?? {};
    setDraft(Object.fromEntries(state.products.map((p) => [p.id, String(cp[p.id] ?? p.basePrice)])));
  }, [cid, state.pricing, state.products]);

  const commit = (pid: string) => {
    const v = Math.round(Number(draft[pid]));
    if (Number.isFinite(v) && v > 0) dispatch({ type: "SET_PRICE", affiliateId: cid, productId: pid, price: v });
  };

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validIds = new Set(state.products.map((p) => p.id));
    const res = await parsePricingUpload(file, validIds);
    if (res.matched) dispatch({ type: "BULK_SET_PRICES", affiliateId: cid, entries: res.entries });
    setUploadMsg({ ok: res.errors === 0, text: `${res.matched}개 단가 반영${res.errors ? ` · ${res.errors}개 행 오류(무시)` : ""}` });
    if (fileRef.current) fileRef.current.value = "";
    setTimeout(() => setUploadMsg(null), 4000);
  };

  // 품목 추가 폼
  const [np, setNp] = useState({ code: "", name: "", category: CATEGORIES[0], spec: "", unit: "", moq: "1", basePrice: "" });
  const addProduct = () => {
    const price = Math.round(Number(np.basePrice));
    const moq = Math.max(1, Math.round(Number(np.moq)) || 1);
    if (!np.code.trim() || !np.name.trim() || !np.unit.trim() || !Number.isFinite(price) || price <= 0) return;
    const nextNum = state.products.length + 1;
    const product: Product = {
      id: `p${nextNum}_${state.products.length}`,
      code: np.code.trim().toUpperCase(),
      name: np.name.trim(),
      category: np.category,
      spec: np.spec.trim(),
      unit: np.unit.trim(),
      moq,
      basePrice: price,
    };
    dispatch({ type: "ADD_PRODUCT", product });
    setNp({ code: "", name: "", category: CATEGORIES[0], spec: "", unit: "", moq: "1", basePrice: "" });
  };

  return (
    <div>
      <PageHeader eyebrow="Procurement · Pricing" title="품목 · 계열사별 단가 매핑" desc="품목을 등록하고, 계열사마다 다른 적용 단가를 개별 입력하거나 엑셀로 일괄 반영합니다." />

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* 계열사별 단가 */}
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Eyebrow>계열사별 적용단가</Eyebrow>
              <select
                value={cid}
                onChange={(e) => setCid(e.target.value)}
                className="rounded-lg border border-[#DDE1E6] bg-white px-3 py-1.5 text-sm font-bold text-[#1A1F26] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              >
                {approved.map((c) => <option key={c.id} value={c.id}>{c.region} · {c.name}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => exportPricingTemplate(state.products, state.pricing[cid] ?? {}, affiliate?.name ?? "")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-[13px] font-bold text-[#3D4550] transition-colors hover:border-[#EA580C]"
              ><Download className="h-4 w-4" /> 양식 다운로드</button>
              <button
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#C2410C]"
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
                <tr className="border-b border-[#E3E6EA] text-[11px] uppercase tracking-wider text-[#8B93A0]">
                  <th className="py-2 text-left font-bold">품번 · 품명</th>
                  <th className="py-2 text-right font-bold">기본가</th>
                  <th className="py-2 text-right font-bold">적용단가</th>
                  <th className="py-2 text-right font-bold">할인</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F3]">
                {state.products.map((p) => {
                  const cur = Number(draft[p.id] ?? p.basePrice);
                  const disc = p.basePrice > 0 ? Math.round((1 - cur / p.basePrice) * 100) : 0;
                  return (
                    <tr key={p.id}>
                      <td className="py-2">
                        <p className="font-mono text-[11px] font-bold text-[#EA580C]">{p.code}</p>
                        <p className="font-semibold text-[#1A1F26]">{p.name}</p>
                        <p className="text-[11px] text-[#8B93A0]">{p.spec}</p>
                      </td>
                      <td className="py-2 text-right tabular-nums text-[#8B93A0]">{formatKRW(p.basePrice)}</td>
                      <td className="py-2 text-right">
                        <div className="inline-flex items-center rounded-lg border border-[#DDE1E6] focus-within:ring-2 focus-within:ring-[#EA580C]">
                          <span className="pl-2 text-xs text-[#8B93A0]">₩</span>
                          <input
                            value={draft[p.id] ?? ""}
                            onChange={(e) => setDraft((d) => ({ ...d, [p.id]: e.target.value.replace(/[^0-9]/g, "") }))}
                            onBlur={() => commit(p.id)}
                            onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
                            className="w-24 bg-transparent px-1.5 py-1.5 text-right text-sm font-bold tabular-nums text-[#1A1F26] focus:outline-none"
                          />
                        </div>
                      </td>
                      <td className="py-2 text-right">
                        {disc > 0 ? <span className="rounded-md bg-[#EA580C]/10 px-2 py-0.5 text-[11px] font-bold text-[#EA580C] tabular-nums">{disc}%</span> : <span className="text-xs text-[#AAB2BD]">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-[#8B93A0]">단가 칸을 직접 수정하면 즉시 저장됩니다. 양식을 내려받아 채운 뒤 업로드하면 일괄 반영됩니다.</p>
        </Card>

        {/* 품목 마스터 */}
        <Card className="p-5">
          <Eyebrow>품목 마스터</Eyebrow>
          <div className="mt-4 space-y-2">
            <div className="flex gap-2">
              <input value={np.code} onChange={(e) => setNp({ ...np, code: e.target.value })} placeholder="품번(예: BLT-M10-40)"
                className="w-40 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 font-mono text-[13px] text-[#1A1F26] placeholder:font-sans placeholder:text-[#8B93A0] focus:outline-none focus:ring-2 focus:ring-[#EA580C]" />
              <input value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="품명"
                className="flex-1 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-sm text-[#1A1F26] placeholder:text-[#8B93A0] focus:outline-none focus:ring-2 focus:ring-[#EA580C]" />
            </div>
            <div className="flex gap-2">
              <select value={np.category} onChange={(e) => setNp({ ...np, category: e.target.value })}
                className="flex-1 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-sm text-[#1A1F26] focus:outline-none focus:ring-2 focus:ring-[#EA580C]">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input value={np.spec} onChange={(e) => setNp({ ...np, spec: e.target.value })} placeholder="규격·재질"
                className="flex-1 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-sm text-[#1A1F26] placeholder:text-[#8B93A0] focus:outline-none focus:ring-2 focus:ring-[#EA580C]" />
            </div>
            <div className="flex gap-2">
              <input value={np.unit} onChange={(e) => setNp({ ...np, unit: e.target.value })} placeholder="발주단위(예: 1box/200ea)"
                className="flex-1 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-sm text-[#1A1F26] placeholder:text-[#8B93A0] focus:outline-none focus:ring-2 focus:ring-[#EA580C]" />
              <input value={np.moq} onChange={(e) => setNp({ ...np, moq: e.target.value.replace(/[^0-9]/g, "") })} placeholder="MOQ"
                className="w-20 rounded-lg border border-[#DDE1E6] bg-white px-3 py-2 text-sm font-semibold tabular-nums text-[#1A1F26] placeholder:font-normal placeholder:text-[#8B93A0] focus:outline-none focus:ring-2 focus:ring-[#EA580C]" />
            </div>
            <div className="flex gap-2">
              <div className="flex flex-1 items-center rounded-lg border border-[#DDE1E6] focus-within:ring-2 focus-within:ring-[#EA580C]">
                <span className="pl-3 text-sm text-[#8B93A0]">₩</span>
                <input value={np.basePrice} onChange={(e) => setNp({ ...np, basePrice: e.target.value.replace(/[^0-9]/g, "") })} placeholder="기본가"
                  className="w-full bg-transparent px-2 py-2 text-sm font-semibold tabular-nums text-[#1A1F26] placeholder:font-normal placeholder:text-[#8B93A0] focus:outline-none" />
              </div>
              <button onClick={addProduct} className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-[#C2410C]"><Plus className="h-4 w-4" /> 등록</button>
            </div>
          </div>

          <div className="mt-5 max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
            {state.products.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-lg border border-[#EEF0F3] bg-[#FAFBFC] px-3 py-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-[#5B6470]"><Wrench className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#1A1F26]"><span className="font-mono text-[11px] font-bold text-[#EA580C]">{p.code}</span> {p.name}</p>
                  <p className="text-[11px] text-[#8B93A0]">{p.category} · {p.unit} · {formatKRW(p.basePrice)}</p>
                </div>
                <button onClick={() => { if (confirm(`'${p.name}' 품목을 삭제할까요?`)) dispatch({ type: "DELETE_PRODUCT", id: p.id }); }}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#8B93A0] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
