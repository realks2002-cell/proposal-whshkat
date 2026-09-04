"use client";

import { useMemo } from "react";
import { clsx } from "clsx";
import { PageHead, Panel, Stat } from "@/components/demo/desk/shell";
import { Badge, Toggle } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";

export default function AdminIngredients() {
  const { ingredients, toggleIngredient, notify } = useDemo();

  const groups = useMemo(() => {
    const m = new Map<string, typeof ingredients>();
    for (const i of ingredients) m.set(i.category, [...(m.get(i.category) ?? []), i]);
    return [...m.entries()];
  }, [ingredients]);

  const on = ingredients.filter((i) => i.enabled).length;

  return (
    <>
      <PageHead title="처방 가능 성분" desc="여기서 끈 성분은 의사 웹 처방전 화면에서 선택할 수 없습니다" />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="전체 성분" value={`${ingredients.length}종`} />
        <Stat label="처방 허용" value={`${on}종`} tone="success" />
        <Stat label="처방 제한" value={`${ingredients.length - on}종`} tone="danger" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {groups.map(([cat, list]) => (
          <Panel key={cat} title={cat}>
            <ul className="divide-y divide-line">
              {list.map((i) => (
                <li key={i.id} className={clsx("flex items-center gap-4 px-5 py-3.5", !i.enabled && "bg-page")}>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className={clsx("text-[14px] font-bold", !i.enabled && "text-muted")}>{i.name}</span>
                      {!i.enabled && <Badge tone="danger">처방 불가</Badge>}
                    </span>
                    <span className="block text-[13px] text-muted">{i.note}</span>
                  </span>
                  <Toggle
                    on={i.enabled}
                    label={`${i.name} 처방 허용`}
                    onChange={() => { toggleIngredient(i.id); notify(i.enabled ? `${i.name} 처방을 제한했습니다` : `${i.name} 처방을 허용했습니다`); }}
                  />
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </>
  );
}
