"use client";

import { Plus, Trash2 } from "lucide-react";
import type { OemRow } from "@/lib/demo/types";
import { emptyOem } from "@/lib/demo/storage";
import { TextInput, TextArea } from "./ui";

const cell =
  "h-8 w-full rounded-[5px] border border-line bg-surface px-2 text-xs text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function OemGrid({
  rows,
  onChange,
}: {
  rows: OemRow[];
  onChange: (rows: OemRow[]) => void;
}) {
  function update(id: string, patch: Partial<OemRow>) {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function addRow() {
    onChange([...rows, emptyOem()]);
  }
  function removeRow(id: string) {
    onChange(rows.filter((r) => r.id !== id));
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-ink">
          OEM 요청 <span className="text-muted">({rows.length})</span>
        </h4>
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1 rounded-[5px] border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:bg-soft"
        >
          <Plus className="h-3.5 w-3.5" /> OEM 행 추가
        </button>
      </div>
      <div className="overflow-x-auto rounded-[5px] border border-line">
        <table className="w-full min-w-[820px] border-collapse text-xs">
          <thead>
            <tr className="bg-soft text-left text-muted">
              <th className="whitespace-nowrap px-2 py-2 font-medium">제품명</th>
              <th className="whitespace-nowrap px-2 py-2 font-medium">현재사용량</th>
              <th className="whitespace-nowrap px-2 py-2 font-medium">레시피</th>
              <th className="whitespace-nowrap px-2 py-2 font-medium">매입요청가</th>
              <th className="whitespace-nowrap px-2 py-2 font-medium">추가요청사항</th>
              <th className="px-2 py-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center text-muted">
                  OEM 요청이 없습니다. 필요 시 “OEM 행 추가”로 입력하세요.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line align-top">
                <td className="w-[160px] px-1 py-1.5">
                  <TextInput value={r.name} onChange={(e) => update(r.id, { name: e.target.value })} placeholder="제품명" className={cell} />
                </td>
                <td className="w-[110px] px-1 py-1.5">
                  <TextInput value={r.currentUsage} onChange={(e) => update(r.id, { currentUsage: e.target.value })} placeholder="월 00PK" className={cell} />
                </td>
                <td className="min-w-[220px] px-1 py-1.5">
                  <TextArea
                    value={r.recipe}
                    onChange={(e) => update(r.id, { recipe: e.target.value })}
                    placeholder="배합·규격 등"
                    rows={2}
                    className="text-xs"
                  />
                </td>
                <td className="w-[120px] px-1 py-1.5">
                  <TextInput value={r.requestPrice} onChange={(e) => update(r.id, { requestPrice: e.target.value })} placeholder="0원/PK" className={cell} />
                </td>
                <td className="min-w-[160px] px-1 py-1.5">
                  <TextInput value={r.extraRequest} onChange={(e) => update(r.id, { extraRequest: e.target.value })} placeholder="포장·납기 등" className={cell} />
                </td>
                <td className="px-1 py-1.5">
                  <button
                    type="button"
                    onClick={() => removeRow(r.id)}
                    title="행 삭제"
                    className="flex h-7 w-7 items-center justify-center rounded-[5px] border border-line bg-surface text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
