"use client";

import { useMemo, useState } from "react";
import { Check, Heart, SlidersHorizontal, Compass } from "lucide-react";
import { INTERESTS, Profile, REGIONS } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  Button,
  EmptyState,
  PersonPhoto,
  Sheet,
  focusRing,
} from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export type Filters = {
  ageMin: number;
  ageMax: number;
  regions: string[];
  interests: string[];
};

export const DEFAULT_FILTERS: Filters = {
  ageMin: 24,
  ageMax: 36,
  regions: [],
  interests: [],
};

export function matchFilters(p: Profile, f: Filters) {
  if (p.age < f.ageMin || p.age > f.ageMax) return false;
  if (f.regions.length && !f.regions.includes(p.region)) return false;
  if (f.interests.length && !f.interests.some((i) => p.interests.includes(i)))
    return false;
  return true;
}

export function HomeTab({
  filters,
  setFilters,
  onOpenProfile,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  onOpenProfile: (id: string) => void;
}) {
  const { state } = useDemo();
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState<Filters>(filters);

  const list = useMemo(
    () =>
      state.profiles.filter((p) => p.status === "정상" && matchFilters(p, filters)),
    [state.profiles, filters]
  );

  const activeCount =
    filters.regions.length +
    filters.interests.length +
    (filters.ageMin !== DEFAULT_FILTERS.ageMin ||
    filters.ageMax !== DEFAULT_FILTERS.ageMax
      ? 1
      : 0);

  const openSheet = () => {
    setDraft(filters);
    setSheet(true);
  };

  const toggle = (key: "regions" | "interests", v: string) =>
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(v) ? d[key].filter((x) => x !== v) : [...d[key], v],
    }));

  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />
      <AppBar
        title="탐색"
        right={
          <button
            onClick={openSheet}
            aria-label="필터"
            className={`relative flex h-[40px] w-[40px] items-center justify-center rounded-[5px] text-ink transition-colors hover:bg-soft ${focusRing}`}
          >
            <SlidersHorizontal size={18} />
            {activeCount > 0 ? (
              <span className="absolute right-0.5 top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                {activeCount}
              </span>
            ) : null}
          </button>
        }
      />

      <div className="flex shrink-0 items-center justify-between border-b border-line bg-white px-4 py-2.5">
        <span className="text-[12px] text-muted">
          {filters.ageMin}~{filters.ageMax}세
          {filters.regions.length ? ` · 지역 ${filters.regions.length}` : ""}
          {filters.interests.length ? ` · 관심사 ${filters.interests.length}` : ""}
        </span>
        <span className="text-[12px] font-bold text-accent">{list.length}명</span>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-4">
        {list.length === 0 ? (
          <EmptyState
            icon={<Compass size={24} />}
            title="조건에 맞는 프로필이 없어요"
            desc="나이나 지역 범위를 조금 넓혀보세요."
            action={
              <Button variant="outline" onClick={openSheet}>
                필터 수정
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {list.map((p) => {
              const liked = state.sentLikes.includes(p.id);
              const online = p.lastSeen === "방금" || p.lastSeen.includes("분");
              return (
                <button
                  key={p.id}
                  onClick={() => onOpenProfile(p.id)}
                  className={`group relative aspect-[4/5] overflow-hidden rounded-[5px] text-left shadow-[0_2px_10px_-2px_rgba(26,21,35,0.18)] transition-transform duration-150 hover:-translate-y-[2px] ${focusRing}`}
                >
                  <PersonPhoto
                    name={p.name}
                    variant={p.photos[0]}
                    className="absolute inset-0 h-full w-full"
                    initialSize={62}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-[72%]"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(26,21,35,0.9) 0%, rgba(26,21,35,0.55) 34%, rgba(26,21,35,0) 82%)",
                    }}
                  />

                  {liked ? (
                    <span className="absolute right-2 top-2 flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white text-primary shadow-sm">
                      <Heart size={12} fill="currentColor" />
                    </span>
                  ) : null}
                  {online ? (
                    <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-ink/55 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      접속중
                    </span>
                  ) : null}

                  <div className="absolute inset-x-0 bottom-0 p-2.5">
                    <div className="flex flex-wrap gap-1">
                      {p.interests.slice(0, 2).map((i) => (
                        <span
                          key={i}
                          className="rounded-[5px] bg-white/22 px-1.5 py-[2px] text-[9px] font-semibold text-white backdrop-blur-sm"
                        >
                          {i}
                        </span>
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1">
                      <span className="text-[15px] font-bold leading-tight text-white">
                        {p.name}
                      </span>
                      <span className="text-[13px] font-medium text-white/85">
                        {p.age}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-white/75">
                      {p.region}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Sheet open={sheet} onClose={() => setSheet(false)} title="필터">
        <div className="space-y-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-muted">나이</span>
              <span className="text-[13px] font-bold text-accent">
                {draft.ageMin} ~ {draft.ageMax}세
              </span>
            </div>
            <div className="space-y-3">
              <input
                type="range"
                min={20}
                max={45}
                value={draft.ageMin}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    ageMin: Math.min(Number(e.target.value), d.ageMax),
                  }))
                }
                className={`w-full accent-[#E93D82] ${focusRing}`}
                aria-label="최소 나이"
              />
              <input
                type="range"
                min={20}
                max={45}
                value={draft.ageMax}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    ageMax: Math.max(Number(e.target.value), d.ageMin),
                  }))
                }
                className={`w-full accent-[#E93D82] ${focusRing}`}
                aria-label="최대 나이"
              />
            </div>
          </div>

          <div>
            <span className="mb-3 block text-[12px] font-semibold text-muted">지역</span>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => {
                const on = draft.regions.includes(r);
                return (
                  <button
                    key={r}
                    onClick={() => toggle("regions", r)}
                    className={`min-h-[38px] rounded-[5px] border px-3 text-[12px] font-medium transition-colors ${focusRing} ${
                      on
                        ? "border-primary bg-primary text-white"
                        : "border-line bg-white text-ink hover:bg-soft"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="mb-3 block text-[12px] font-semibold text-muted">
              관심사
            </span>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const on = draft.interests.includes(i);
                return (
                  <button
                    key={i}
                    onClick={() => toggle("interests", i)}
                    className={`inline-flex min-h-[38px] items-center gap-1 rounded-[5px] border px-3 text-[12px] font-medium transition-colors ${focusRing} ${
                      on
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-white text-ink hover:bg-soft"
                    }`}
                  >
                    {on ? <Check size={12} /> : null}
                    {i}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={() => setDraft(DEFAULT_FILTERS)}
            >
              초기화
            </Button>
            <Button
              size="lg"
              className="flex-[2]"
              onClick={() => {
                setFilters(draft);
                setSheet(false);
              }}
            >
              적용하기
            </Button>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
