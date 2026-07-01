"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X, Database, Tags, ListChecks } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { categoryName, makeId } from "@/lib/demo/data";
import { Card, PageHeader, StatusPill, Pill, Stars } from "@/components/demo/ui";

export default function AdminPage() {
  const { state, dispatch } = useDemo();
  const [newCat, setNewCat] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  const addCategory = () => {
    const name = newCat.trim();
    if (!name) return;
    dispatch({ type: "ADD_CATEGORY", category: { id: makeId("c"), name } });
    setNewCat("");
  };

  const startEdit = (id: string, name: string) => { setEditingId(id); setEditingName(name); };
  const saveEdit = () => {
    if (editingId && editingName.trim()) dispatch({ type: "UPDATE_CATEGORY", id: editingId, name: editingName.trim() });
    setEditingId(null); setEditingName("");
  };

  const usedCount = (id: string) =>
    state.helpers.filter((h) => h.categoryId === id).length + state.matches.filter((m) => m.categoryId === id).length;

  return (
    <div>
      <PageHeader
        eyebrow="Admin · 관리자"
        title="관리자 콘솔"
        desc="테스트/운영 DB 이원화로 관리자 목록이 갱신되지 않던 문제를, 단일 데이터 연동으로 정상화한 모습입니다."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* (A) 카테고리 CRUD */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Tags className="h-4 w-4 text-[#1D4ED8]" />
            <h2 className="text-base font-bold text-[#1A1726]">카테고리 관리</h2>
            <span className="ml-auto text-xs text-[#9A96AE]">수정 과업 2-2</span>
          </div>
          <p className="mt-1 text-xs text-[#6A6680]">추가·수정·삭제가 즉시 반영됩니다. 남아있는 테스트 카테고리를 삭제해 정리해 보세요.</p>

          <div className="mt-4 flex gap-2">
            <input
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") addCategory(); }}
              placeholder="새 카테고리 이름"
              className="flex-1 rounded-lg border border-[#E8E5F3] bg-white px-3 py-2 text-sm text-[#1A1726] placeholder:text-[#9A96AE] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            />
            <button
              onClick={addCategory}
              disabled={!newCat.trim()}
              className="inline-flex items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:bg-[#C7C2DE]"
            >
              <Plus className="h-4 w-4" /> 추가
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {state.categories.map((c) => {
              const isTest = c.name === "test123" || c.name.includes("삭제예정");
              const editing = editingId === c.id;
              return (
                <div key={c.id} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${isTest ? "border-amber-200 bg-amber-50/60" : "border-[#E8E5F3]"}`}>
                  {editing ? (
                    <>
                      <input
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") setEditingId(null); }}
                        autoFocus
                        className="flex-1 rounded-md border border-[#1D4ED8] bg-white px-2 py-1 text-sm text-[#1A1726] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <button onClick={saveEdit} className="rounded-md p-1.5 text-emerald-600 hover:bg-emerald-50" aria-label="저장"><Check className="h-4 w-4" /></button>
                      <button onClick={() => setEditingId(null)} className="rounded-md p-1.5 text-[#9A96AE] hover:bg-[#F4F2FF]" aria-label="취소"><X className="h-4 w-4" /></button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-sm font-medium text-[#1A1726]">{c.name}</span>
                      {isTest && <Pill tone="amber">테스트</Pill>}
                      <span className="text-[11px] text-[#9A96AE]">사용 {usedCount(c.id)}</span>
                      <button onClick={() => startEdit(c.id, c.name)} className="rounded-md p-1.5 text-[#6A6680] transition-colors hover:bg-[#F4F2FF] hover:text-[#1D4ED8]" aria-label="수정"><Pencil className="h-3.5 w-3.5" /></button>
                      <button
                        onClick={() => { if (confirm(`'${c.name}' 카테고리를 삭제할까요?`)) dispatch({ type: "DELETE_CATEGORY", id: c.id }); }}
                        className="rounded-md p-1.5 text-[#6A6680] transition-colors hover:bg-red-50 hover:text-red-600"
                        aria-label="삭제"
                      ><Trash2 className="h-3.5 w-3.5" /></button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* (B) 매칭 기록 (실시간) */}
        <Card className="p-6 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-2">
            <ListChecks className="h-4 w-4 text-[#1D4ED8]" />
            <h2 className="text-base font-bold text-[#1A1726]">매칭 기록</h2>
            <Pill tone="primary"><Database className="h-3.5 w-3.5" /> 실시간 반영 · 단일 DB 구조</Pill>
            <span className="ml-auto text-xs text-[#9A96AE]">수정 과업 2-3</span>
          </div>
          <p className="mt-1 text-xs text-[#6A6680]">유저·헬퍼가 만든 매칭·거래완료·리뷰가 이 목록에 즉시 나타납니다.</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E5F3] text-[11px] uppercase tracking-wider text-[#9A96AE]">
                  <th className="py-2 text-left font-bold">카테고리</th>
                  <th className="py-2 text-left font-bold">헬퍼</th>
                  <th className="py-2 text-left font-bold">유저</th>
                  <th className="py-2 text-left font-bold">상태</th>
                  <th className="py-2 text-left font-bold">리뷰</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDF9]">
                {state.matches.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 text-[#6A6680]">{categoryName(state.categories, m.categoryId)}</td>
                    <td className="py-2.5 font-semibold text-[#1A1726]">{m.helperName}</td>
                    <td className="py-2.5 text-[#6A6680]">{m.userName}</td>
                    <td className="py-2.5"><StatusPill status={m.status} /></td>
                    <td className="py-2.5">
                      {m.review ? (
                        <span className="inline-flex items-center gap-1.5"><Stars rating={m.review.rating} size={13} /><span className="text-xs font-bold tabular-nums text-[#1A1726]">{m.review.rating}.0</span></span>
                      ) : (
                        <span className="text-xs text-[#9A96AE]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
                {state.matches.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-sm text-[#9A96AE]">아직 매칭 기록이 없습니다.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 border-t border-[#E8E5F3] pt-4 text-xs">
            <span className="text-[#6A6680]">총 매칭 <b className="text-[#1A1726]">{state.matches.length}</b></span>
            <span className="text-[#6A6680]">거래완료 <b className="text-emerald-700">{state.matches.filter((m) => m.status === "거래완료").length}</b></span>
            <span className="text-[#6A6680]">리뷰 <b className="text-[#1D4ED8]">{state.matches.filter((m) => m.review).length}</b></span>
          </div>
        </Card>
      </div>
    </div>
  );
}
