"use client";

import { useState } from "react";
import { CheckCircle2, MapPin, UserPlus } from "lucide-react";
import { useDemo } from "@/lib/demo/store";
import { categoryName, makeId, todayISO } from "@/lib/demo/data";
import { Card, PageHeader, Notice } from "@/components/demo/ui";

type Errors = { name?: string; categoryId?: string; region?: string; intro?: string };

const inputCls =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-[#1A1726] placeholder:text-[#9A96AE] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]";

export default function HelperPage() {
  const { state, dispatch } = useDemo();
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [region, setRegion] = useState("");
  const [intro, setIntro] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  const border = (has?: string) => (has ? "border-red-400 focus:ring-red-500" : "border-[#E8E5F3]");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "이름을 입력해 주세요.";
    if (!categoryId) next.categoryId = "제공할 서비스 카테고리를 선택해 주세요.";
    if (!region.trim()) next.region = "활동 지역을 입력해 주세요.";
    if (!intro.trim()) next.intro = "간단한 소개를 입력해 주세요.";
    setErrors(next);
    setSaved(false);
    if (Object.keys(next).length > 0) return;

    dispatch({
      type: "ADD_HELPER",
      helper: { id: makeId("h"), name: name.trim(), categoryId, region: region.trim(), intro: intro.trim(), createdAt: todayISO() },
    });
    setName(""); setCategoryId(""); setRegion(""); setIntro("");
    setErrors({});
    setSaved(true);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div>
      <PageHeader
        eyebrow="수정 과업 2-1 · 헬퍼 등록"
        title="헬퍼 프로필 등록"
        desc="① 화면 전환·저장 오류를 수정해, 입력한 프로필이 정상 저장됩니다. 빈 값이 있으면 저장을 막고 정확한 사유를 안내합니다."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-6 lg:col-span-3">
          {saved && (
            <div className="mb-5">
              <Notice tone="success">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> 헬퍼 프로필이 저장되었습니다.</span>
              </Notice>
            </div>
          )}
          {hasErrors && (
            <div className="mb-5">
              <Notice tone="error">입력값을 확인해 주세요. 아래 표시된 항목을 채워야 저장됩니다.</Notice>
            </div>
          )}

          <form onSubmit={submit} noValidate className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">이름</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예) 이도움" className={`${inputCls} ${border(errors.name)}`} />
              {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">서비스 카테고리</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={`${inputCls} ${border(errors.categoryId)}`}>
                <option value="">카테고리를 선택하세요</option>
                {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.categoryId && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.categoryId}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">활동 지역</label>
              <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="예) 서울 강남구" className={`${inputCls} ${border(errors.region)}`} />
              {errors.region && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.region}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#1A1726]">소개</label>
              <textarea value={intro} onChange={(e) => setIntro(e.target.value)} rows={4} placeholder="경력·강점을 간단히 소개해 주세요." className={`${inputCls} resize-none ${border(errors.intro)}`} />
              {errors.intro && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.intro}</p>}
            </div>

            <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]">
              <UserPlus className="h-4 w-4" /> 프로필 저장
            </button>
          </form>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h2 className="text-base font-bold text-[#1A1726]">등록된 헬퍼 <span className="text-[#1D4ED8]">{state.helpers.length}</span></h2>
          <p className="mt-1 text-xs text-[#6A6680]">방금 저장한 헬퍼가 목록에 바로 추가됩니다.</p>
          <div className="mt-4 space-y-3">
            {state.helpers.map((h) => (
              <div key={h.id} className="rounded-xl border border-[#E8E5F3] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1A1726]">{h.name}</span>
                  <span className="rounded-full bg-[#F4F2FF] px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">{categoryName(state.categories, h.categoryId)}</span>
                </div>
                <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#6A6680]"><MapPin className="h-3.5 w-3.5" /> {h.region}</p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6A6680]">{h.intro}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
