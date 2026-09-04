"use client";

import { Plus, Copy, Trash2 } from "lucide-react";
import type { ProductRow, ProductKind } from "@/lib/demo/types";
import { withVat } from "@/lib/demo/types";
import { emptyProduct, rowId } from "@/lib/demo/storage";
import { TextInput, SelectInput } from "./ui";

const cellCls =
  "h-8 w-full rounded-[5px] border border-line bg-surface px-2 text-xs text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

function Cell({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <TextInput
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cellCls}
    />
  );
}

const GENERAL_COLS = [
  "구분",
  "매입처",
  "해당브랜드",
  "상품명",
  "규격/단위",
  "발주단위",
  "리드타임",
  "월사용량",
  "구매가",
  "과세구분",
  "",
];

const EXCLUSIVE_COLS = [
  "구분",
  "상품명",
  "규격",
  "BOX당입수량",
  "매장발주단위",
  "보관방법",
  "과/면세",
  "본사매입가(별도)",
  "본사매입(포함)",
  "판매공급가(별도)",
  "판매공급(포함)",
  "",
];

export function ProductGrid({
  rows,
  onChange,
}: {
  rows: ProductRow[];
  onChange: (rows: ProductRow[]) => void;
}) {
  function update(id: string, patch: Partial<ProductRow>) {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function addRow(kind: ProductKind) {
    onChange([...rows, emptyProduct(kind)]);
  }
  function copyRow(id: string) {
    const idx = rows.findIndex((r) => r.id === id);
    if (idx < 0) return;
    const dup = { ...rows[idx], id: rowId("p") };
    onChange([...rows.slice(0, idx + 1), dup, ...rows.slice(idx + 1)]);
  }
  function removeRow(id: string) {
    onChange(rows.filter((r) => r.id !== id));
  }

  const general = rows.filter((r) => r.kind === "범용");
  const exclusive = rows.filter((r) => r.kind === "전용");

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted">
        각 행의 <span className="font-medium text-ink">상품구분</span>을 범용/전용으로 바꾸면 입력 칸이 달라집니다.
        전용 상품은 매입가(VAT별도) 입력 시 <span className="font-medium text-primary">VAT포함가가 자동 계산</span>됩니다.
      </p>

      {/* 범용 */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-ink">
            범용 상품 <span className="text-muted">({general.length})</span>
          </h4>
          <button
            type="button"
            onClick={() => addRow("범용")}
            className="inline-flex items-center gap-1 rounded-[5px] border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:bg-soft"
          >
            <Plus className="h-3.5 w-3.5" /> 범용 행 추가
          </button>
        </div>
        <div className="overflow-x-auto rounded-[5px] border border-line">
          <table className="w-full min-w-[900px] border-collapse text-xs">
            <thead>
              <tr className="bg-soft text-left text-muted">
                {GENERAL_COLS.map((c, i) => (
                  <th key={i} className="whitespace-nowrap px-2 py-2 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {general.length === 0 && (
                <tr>
                  <td colSpan={GENERAL_COLS.length} className="px-3 py-4 text-center text-muted">
                    범용 상품 행이 없습니다. “범용 행 추가”로 시작하세요.
                  </td>
                </tr>
              )}
              {general.map((r) => (
                <tr key={r.id} className="border-t border-line align-middle">
                  <td className="px-2 py-1.5">
                    <SelectInput
                      value={r.kind}
                      onChange={(e) => update(r.id, { kind: e.target.value as ProductKind })}
                      className="h-8 w-[64px] px-1.5 text-xs"
                    >
                      <option value="범용">범용</option>
                      <option value="전용">전용</option>
                    </SelectInput>
                  </td>
                  <td className="px-1 py-1.5"><Cell value={r.supplier} onChange={(v) => update(r.id, { supplier: v })} placeholder="매입처" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.brand} onChange={(v) => update(r.id, { brand: v })} placeholder="브랜드" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.name} onChange={(v) => update(r.id, { name: v })} placeholder="상품명" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.spec} onChange={(v) => update(r.id, { spec: v })} placeholder="PK/1kg" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.orderUnit} onChange={(v) => update(r.id, { orderUnit: v })} placeholder="PK" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.leadTime} onChange={(v) => update(r.id, { leadTime: v })} placeholder="1일" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.monthlyUsage} onChange={(v) => update(r.id, { monthlyUsage: v })} placeholder="0" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.price} onChange={(v) => update(r.id, { price: v })} placeholder="0" /></td>
                  <td className="px-1 py-1.5">
                    <SelectInput
                      value={r.tax}
                      onChange={(e) => update(r.id, { tax: e.target.value as ProductRow["tax"] })}
                      className="h-8 w-[64px] px-1.5 text-xs"
                    >
                      <option value="과세">과세</option>
                      <option value="면세">면세</option>
                    </SelectInput>
                  </td>
                  <td className="whitespace-nowrap px-1 py-1.5">
                    <RowActions onCopy={() => copyRow(r.id)} onRemove={() => removeRow(r.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 전용 */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-ink">
            전용 상품 <span className="text-muted">({exclusive.length})</span>
          </h4>
          <button
            type="button"
            onClick={() => addRow("전용")}
            className="inline-flex items-center gap-1 rounded-[5px] border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:bg-soft"
          >
            <Plus className="h-3.5 w-3.5" /> 전용 행 추가
          </button>
        </div>
        <div className="overflow-x-auto rounded-[5px] border border-line">
          <table className="w-full min-w-[1000px] border-collapse text-xs">
            <thead>
              <tr className="bg-soft text-left text-muted">
                {EXCLUSIVE_COLS.map((c, i) => (
                  <th key={i} className="whitespace-nowrap px-2 py-2 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exclusive.length === 0 && (
                <tr>
                  <td colSpan={EXCLUSIVE_COLS.length} className="px-3 py-4 text-center text-muted">
                    전용 상품 행이 없습니다. “전용 행 추가”로 시작하세요.
                  </td>
                </tr>
              )}
              {exclusive.map((r) => (
                <tr key={r.id} className="border-t border-line align-middle">
                  <td className="px-2 py-1.5">
                    <SelectInput
                      value={r.kind}
                      onChange={(e) => update(r.id, { kind: e.target.value as ProductKind })}
                      className="h-8 w-[64px] px-1.5 text-xs"
                    >
                      <option value="범용">범용</option>
                      <option value="전용">전용</option>
                    </SelectInput>
                  </td>
                  <td className="px-1 py-1.5"><Cell value={r.name} onChange={(v) => update(r.id, { name: v })} placeholder="상품명" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.spec} onChange={(v) => update(r.id, { spec: v })} placeholder="PK/1kg" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.boxQty} onChange={(v) => update(r.id, { boxQty: v })} placeholder="0" /></td>
                  <td className="px-1 py-1.5"><Cell value={r.storeOrderUnit} onChange={(v) => update(r.id, { storeOrderUnit: v })} placeholder="PK" /></td>
                  <td className="px-1 py-1.5">
                    <SelectInput
                      value={r.storage}
                      onChange={(e) => update(r.id, { storage: e.target.value as ProductRow["storage"] })}
                      className="h-8 w-[72px] px-1.5 text-xs"
                    >
                      <option value="냉동">냉동</option>
                      <option value="냉장">냉장</option>
                      <option value="실온">실온</option>
                    </SelectInput>
                  </td>
                  <td className="px-1 py-1.5">
                    <SelectInput
                      value={r.tax}
                      onChange={(e) => update(r.id, { tax: e.target.value as ProductRow["tax"] })}
                      className="h-8 w-[64px] px-1.5 text-xs"
                    >
                      <option value="과세">과세</option>
                      <option value="면세">면세</option>
                    </SelectInput>
                  </td>
                  <td className="px-1 py-1.5"><Cell value={r.hqPriceExVat} onChange={(v) => update(r.id, { hqPriceExVat: v })} placeholder="0" /></td>
                  <td className="px-1 py-1.5">
                    <AutoCell value={withVat(r.hqPriceExVat, r.tax)} />
                  </td>
                  <td className="px-1 py-1.5"><Cell value={r.sellPriceExVat} onChange={(v) => update(r.id, { sellPriceExVat: v })} placeholder="0" /></td>
                  <td className="px-1 py-1.5">
                    <AutoCell value={withVat(r.sellPriceExVat, r.tax)} />
                  </td>
                  <td className="whitespace-nowrap px-1 py-1.5">
                    <RowActions onCopy={() => copyRow(r.id)} onRemove={() => removeRow(r.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AutoCell({ value }: { value: string }) {
  return (
    <div
      title="VAT 자동 계산"
      className="flex h-8 items-center justify-end rounded-[5px] border border-dashed border-primary/30 bg-primary/5 px-2 text-xs font-medium text-primary tabular-nums"
    >
      {value ? Number(value).toLocaleString() : "—"}
    </div>
  );
}

function RowActions({ onCopy, onRemove }: { onCopy: () => void; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onCopy}
        title="행 복사"
        className="flex h-7 w-7 items-center justify-center rounded-[5px] border border-line bg-surface text-muted transition-colors hover:bg-soft hover:text-ink"
      >
        <Copy className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        title="행 삭제"
        className="flex h-7 w-7 items-center justify-center rounded-[5px] border border-line bg-surface text-muted transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
