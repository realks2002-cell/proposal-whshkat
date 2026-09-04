"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, SlidersHorizontal, SearchX, Loader2, ChevronRight, X, Phone, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-lbs/store";
import {
  CATEGORIES,
  CURRENT_LOCATION,
  type Category,
} from "@/lib/demo-lbs/data";
import { haversine, formatDistance, isOpenNow } from "@/lib/demo-lbs/geo";
import {
  CategoryBadge,
  OpenBadge,
  StarRating,
  StorePlaceholder,
} from "./ui";

const MapExplore = dynamic(() => import("./map-explore"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-soft/40">
      <Loader2 className="h-5 w-5 animate-spin text-muted" />
    </div>
  ),
});

const RADII = [1000, 3000, 5000];

export default function ExploreView({
  onOpenStore,
}: {
  onOpenStore: (id: string) => void;
}) {
  const { state, hydrated } = useDemo();
  const [radiusIdx, setRadiusIdx] = useState(1); // 3km 기본
  const [active, setActive] = useState<Set<Category>>(new Set());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modalId, setModalId] = useState<string | null>(null);

  const radius = RADII[radiusIdx];

  const toggleCat = (c: Category) => {
    setActive((prev) => {
      const next = new Set(prev);
      next.has(c) ? next.delete(c) : next.add(c);
      return next;
    });
  };

  // 거리 계산 + 반경/카테고리 필터 + 거리순 정렬 (실제 haversine)
  const filtered = useMemo(() => {
    return state.stores
      .map((s) => ({
        ...s,
        distance: haversine(
          CURRENT_LOCATION.lat,
          CURRENT_LOCATION.lng,
          s.lat,
          s.lng,
        ),
        open: isOpenNow(s.hours),
      }))
      .filter((s) => s.distance <= radius)
      .filter((s) => active.size === 0 || active.has(s.category))
      .sort((a, b) => a.distance - b.distance);
  }, [state.stores, radius, active]);

  const modalStore = modalId
    ? filtered.find((s) => s.id === modalId) ?? null
    : null;

  return (
    <>
    <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:h-[calc(100vh-7rem)] lg:grid-cols-[400px_1fr]">
      {/* 좌측: 필터 + 리스트 */}
      <div className="flex flex-col border-line lg:border-r lg:min-h-0">
        {/* 필터 바 */}
        <div className="space-y-3 border-b border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="font-medium text-ink">현재 위치</span>
            <span className="rounded-[5px] bg-soft px-2 py-0.5 text-xs text-primary">
              {CURRENT_LOCATION.name}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <FilterChip
              label="전체"
              active={active.size === 0}
              onClick={() => setActive(new Set())}
            />
            {CATEGORIES.map((c) => (
              <FilterChip
                key={c}
                label={c}
                active={active.has(c)}
                onClick={() => toggleCat(c)}
              />
            ))}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-muted">
                <SlidersHorizontal className="h-3 w-3" /> 검색 반경
              </span>
              <span className="font-semibold text-primary">
                {radius / 1000}km 이내
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={radiusIdx}
              onChange={(e) => setRadiusIdx(Number(e.target.value))}
              className="w-full accent-[var(--primary)]"
              aria-label="검색 반경"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted">
              <span>1km</span>
              <span>3km</span>
              <span>5km</span>
            </div>
          </div>
        </div>

        {/* 리스트 */}
        <div className="flex items-center justify-between px-4 py-2.5 text-xs text-muted">
          <span>
            <b className="text-ink">{filtered.length}</b>곳 · 거리순
          </span>
          <span className="rounded-[5px] bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
            샘플 데이터
          </span>
        </div>

        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-4">
          {!hydrated ? (
            <ListSkeleton />
          ) : filtered.length === 0 ? (
            <div className="pt-8">
              <EmptyResults />
            </div>
          ) : (
            filtered.map((s) => (
              <button
                key={s.id}
                onClick={() => onOpenStore(s.id)}
                onMouseEnter={() => setHoveredId(s.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-[5px] border bg-surface p-2.5 text-left transition-all duration-150",
                  hoveredId === s.id
                    ? "border-primary/40 shadow-sm"
                    : "border-line hover:border-primary/30 hover:shadow-sm",
                )}
              >
                <StorePlaceholder
                  category={s.category}
                  className="h-16 w-16 shrink-0 rounded-[5px]"
                  iconClassName="h-6 w-6"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-semibold text-ink">
                      {s.name}
                    </h3>
                    <OpenBadge open={s.open} />
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <CategoryBadge category={s.category} />
                    <StarRating rating={s.rating} reviews={s.reviews} />
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                    <MapPin className="h-3 w-3" />
                    {formatDistance(s.distance)} · {s.addr}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </button>
            ))
          )}
        </div>
      </div>

      {/* 우측: 지도 */}
      <div className="relative h-[360px] lg:h-[calc(100vh-7rem)]">
        <MapExplore
          stores={filtered}
          radiusMeters={radius}
          selectedId={null}
          hoveredId={hoveredId}
          onSelect={setModalId}
          onHover={setHoveredId}
        />
        <div className="pointer-events-none absolute left-3 top-3 z-[500] rounded-[5px] bg-surface/90 px-2.5 py-1.5 text-xs text-muted shadow-sm backdrop-blur">
          지도의 핀을 클릭하거나 카드에 마우스를 올려보세요
        </div>
      </div>
    </div>

    {modalStore && (
      <div
        className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center sm:p-4"
        onClick={() => setModalId(null)}
      >
        <div
          className="w-full max-w-md overflow-hidden rounded-t-2xl bg-surface shadow-xl sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <StorePlaceholder
              category={modalStore.category}
              className="h-40 w-full"
              iconClassName="h-12 w-12"
            />
            <button
              onClick={() => setModalId(null)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/50"
              aria-label="닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-ink">{modalStore.name}</h3>
              <OpenBadge open={modalStore.open} />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <CategoryBadge category={modalStore.category} />
              <StarRating rating={modalStore.rating} reviews={modalStore.reviews} />
              <span className="text-xs text-muted">· {formatDistance(modalStore.distance)}</span>
            </div>
            {modalStore.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {modalStore.tags.map((t) => (
                  <span key={t} className="rounded-[5px] bg-soft px-2 py-0.5 text-xs text-muted">
                    #{t}
                  </span>
                ))}
              </div>
            )}
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{modalStore.desc}</p>
            <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm text-ink">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-muted" />
                {modalStore.addr}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-muted" />
                {modalStore.phone}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-muted" />
                {modalStore.hours}
              </p>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setModalId(null)}
                className="flex-1 rounded-[5px] border border-line bg-surface py-2.5 text-sm font-medium text-ink transition hover:bg-soft"
              >
                닫기
              </button>
              <button
                onClick={() => {
                  const id = modalStore.id;
                  setModalId(null);
                  onOpenStore(id);
                }}
                className="flex-1 rounded-[5px] bg-primary py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                상세 · 예약하기
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-all duration-150",
        active
          ? "border-primary bg-primary text-white"
          : "border-line bg-surface text-muted hover:border-primary/40 hover:text-ink",
      )}
    >
      {label}
    </button>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-[5px] border border-line p-2.5"
        >
          <div className="h-16 w-16 shrink-0 animate-pulse rounded-[5px] bg-soft" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-2/3 animate-pulse rounded bg-soft" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-soft" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-soft" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyResults() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[5px] border border-dashed border-line bg-soft/40 px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-muted">
        <SearchX className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-ink">
        이 조건에 맞는 매장이 없어요
      </p>
      <p className="text-xs text-muted">
        반경을 넓히거나 카테고리 필터를 조정해 보세요.
      </p>
    </div>
  );
}
