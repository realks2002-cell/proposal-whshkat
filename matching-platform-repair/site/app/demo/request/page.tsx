"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Handshake, ArrowRight, CheckCircle2 } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { categoryName, makeId, todayISO, Helper } from "@/lib/demo/data";
import { Card, PageHeader, Notice } from "@/components/demo/ui";

export default function RequestPage() {
  const { state, dispatch } = useDemo();
  const [categoryId, setCategoryId] = useState("");
  const [lastMatched, setLastMatched] = useState<string | null>(null);

  const helpers = categoryId ? state.helpers.filter((h) => h.categoryId === categoryId) : [];

  const requestMatch = (helper: Helper) => {
    const userName = state.currentUserName.trim() || "익명 사용자";
    dispatch({
      type: "CREATE_MATCH",
      match: {
        id: makeId("m"),
        userName,
        categoryId: helper.categoryId,
        helperId: helper.id,
        helperName: helper.name,
        status: "매칭완료",
        userDone: false,
        helperDone: false,
        createdAt: todayISO(),
      },
    });
    setLastMatched(helper.name);
  };

  return (
    <div>
      <PageHeader
        eyebrow="수정 과업 2-3 · 요청·매칭"
        title="서비스 요청 · 헬퍼 매칭"
        desc="카테고리를 고르면 해당 헬퍼가 표시됩니다. 매칭하면 같은 데이터가 관리자 매칭 기록에 실시간으로 반영됩니다."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">요청자 이름</label>
          <input
            value={state.currentUserName}
            onChange={(e) => dispatch({ type: "SET_USER_NAME", name: e.target.value })}
            className="w-full rounded-lg border border-[#E8E5F3] bg-white px-3 py-2.5 text-sm text-[#1A1726] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          />
        </Card>
        <Card className="p-5">
          <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">필요한 서비스</label>
          <select
            value={categoryId}
            onChange={(e) => { setCategoryId(e.target.value); setLastMatched(null); }}
            className="w-full rounded-lg border border-[#E8E5F3] bg-white px-3 py-2.5 text-sm text-[#1A1726] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          >
            <option value="">카테고리를 선택하세요</option>
            {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Card>
      </div>

      {lastMatched && (
        <div className="mb-6">
          <Notice tone="success">
            <span className="inline-flex flex-wrap items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <b>{lastMatched}</b> 헬퍼와 매칭이 성사되었습니다 —{" "}
              <Link href="/demo/matches" className="underline underline-offset-2">거래완료·리뷰</Link> 또는{" "}
              <Link href="/demo/admin" className="underline underline-offset-2">관리자 매칭 기록</Link>에서 확인하세요.
            </span>
          </Notice>
        </div>
      )}

      {!categoryId ? (
        <Card className="p-10 text-center text-sm text-[#6A6680]">먼저 필요한 서비스 카테고리를 선택하세요.</Card>
      ) : helpers.length === 0 ? (
        <Card className="p-10 text-center text-sm text-[#6A6680]">
          해당 카테고리에 등록된 헬퍼가 아직 없습니다. <Link href="/demo/helper" className="font-bold text-[#1D4ED8]">헬퍼 등록</Link>에서 추가해 보세요.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {helpers.map((h) => (
            <Card key={h.id} className="flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-[#1A1726]">{h.name}</span>
                <span className="rounded-full bg-[#F4F2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">{categoryName(state.categories, h.categoryId)}</span>
              </div>
              <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#6A6680]"><MapPin className="h-3.5 w-3.5" /> {h.region}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6A6680]">{h.intro}</p>
              <button
                onClick={() => requestMatch(h)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
              >
                <Handshake className="h-4 w-4" /> 매칭 요청 <ArrowRight className="h-4 w-4" />
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
