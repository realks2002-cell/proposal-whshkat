"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  MapPinned,
  Locate,
  Crosshair,
  Loader2,
  CheckCircle2,
  Store as StoreIcon,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-lbs/store";
import {
  CATEGORIES,
  geocode,
  type Category,
  type Store,
} from "@/lib/demo-lbs/data";
import { useToast } from "./toast";
import { Button, Field, Input, Select, Textarea } from "./ui";

const MapPicker = dynamic(() => import("./map-picker"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-soft/40">
      <Loader2 className="h-5 w-5 animate-spin text-muted" />
    </div>
  ),
});

interface Coord {
  lat: number;
  lng: number;
}

const empty = {
  name: "",
  category: "카페" as Category,
  addr: "",
  phone: "",
  hours: "10:00 - 22:00",
  desc: "",
};

export default function AdminRegister({
  onRegistered,
}: {
  onRegistered: () => void;
}) {
  const { addStore } = useDemo();
  const toast = useToast();

  const [form, setForm] = useState(empty);
  const [coord, setCoord] = useState<Coord | null>(null);
  const [geoState, setGeoState] = useState<"idle" | "loading" | "done">("idle");
  const [matched, setMatched] = useState<boolean | null>(null);

  const set = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const runGeocode = () => {
    if (!form.addr.trim()) {
      toast("먼저 주소를 입력해 주세요.", "info");
      return;
    }
    setGeoState("loading");
    // 모의 지오코딩: 실제 API 지연을 흉내
    setTimeout(() => {
      const g = geocode(form.addr);
      setCoord({ lat: g.lat, lng: g.lng });
      setMatched(g.matched);
      setGeoState("done");
      toast(
        g.matched
          ? "주소를 좌표로 변환했습니다."
          : "정확히 매칭되지 않아 인근 좌표를 지정했어요. 핀을 드래그해 조정하세요.",
        g.matched ? "success" : "info",
      );
    }, 650);
  };

  const canSubmit =
    form.name.trim() && form.addr.trim() && form.phone.trim() && coord;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coord) {
      toast("좌표 자동 변환으로 위치를 먼저 지정해 주세요.", "info");
      return;
    }
    const store: Store = {
      id: "s" + Date.now(),
      name: form.name.trim(),
      category: form.category,
      addr: form.addr.trim(),
      lat: coord.lat,
      lng: coord.lng,
      phone: form.phone.trim(),
      hours: form.hours.trim(),
      rating: 5.0,
      reviews: 0,
      desc: form.desc.trim() || "신규 등록된 제휴 매장입니다.",
      tags: ["신규", "제휴매장"],
    };
    addStore(store);
    toast(`'${store.name}'을(를) 등록했습니다. 사용자 지도에 즉시 반영됩니다.`);
    setForm(empty);
    setCoord(null);
    setGeoState("idle");
    setMatched(null);
    onRegistered();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.05fr]">
      {/* 좌: 입력 폼 */}
      <form onSubmit={submit} className="space-y-4">
        <div className="rounded-[5px] border border-primary/20 bg-primary/[0.04] p-3 text-sm text-primary">
          <p className="flex items-center gap-1.5 font-medium">
            <Info className="h-4 w-4" /> 관리자 → 사용자 실시간 반영 데모
          </p>
          <p className="mt-1 text-xs text-primary/80">
            여기서 등록한 매장은 상단 &lsquo;사용자&rsquo; 뷰의 주변 탐색
            지도·리스트에 즉시 나타납니다. (같은 localStorage 공유)
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="매장명">
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="예: 라온 베이커리"
              required
            />
          </Field>
          <Field label="카테고리">
            <Select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="주소" hint="(자동 변환에 사용)">
          <div className="flex gap-2">
            <Input
              value={form.addr}
              onChange={(e) => {
                set("addr", e.target.value);
                setGeoState("idle");
              }}
              placeholder="예: 서울 강남구 역삼로 123"
              required
            />
            <Button
              type="button"
              variant="soft"
              onClick={runGeocode}
              disabled={geoState === "loading"}
              className="shrink-0"
            >
              {geoState === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Locate className="h-4 w-4" />
              )}
              좌표 자동 변환
            </Button>
          </div>
          <p className="mt-1 text-xs text-muted">
            힌트: &lsquo;역삼 / 선릉 / 삼성 / 논현 / 서초 / 교대 / 양재&rsquo;
            등이 포함되면 해당 위치로 변환됩니다.
          </p>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="전화번호">
            <Input
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="02-000-0000"
              required
            />
          </Field>
          <Field label="영업시간">
            <Input
              value={form.hours}
              onChange={(e) => set("hours", e.target.value)}
              placeholder="10:00 - 22:00"
            />
          </Field>
        </div>

        <Field label="매장 설명" hint="(선택)">
          <Textarea
            rows={3}
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
            placeholder="매장 소개, 대표 서비스, 이벤트 등"
          />
        </Field>

        <Button type="submit" disabled={!canSubmit} className="w-full">
          <StoreIcon className="h-4 w-4" /> 매장 등록
        </Button>
        {!coord && (
          <p className="text-center text-xs text-muted">
            등록하려면 먼저 &lsquo;좌표 자동 변환&rsquo;으로 위치를 지정하세요.
          </p>
        )}
      </form>

      {/* 우: 지도 미리보기 (핀 드래그) */}
      <div className="flex flex-col">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-medium text-ink">
            <MapPinned className="h-4 w-4 text-primary" /> 위치 미리보기
          </span>
          {coord && (
            <span
              className={cn(
                "rounded-[5px] px-2 py-0.5 text-xs font-medium",
                matched
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700",
              )}
            >
              {matched ? "주소 매칭됨" : "인근 좌표(조정 필요)"}
            </span>
          )}
        </div>

        <div className="relative h-[320px] overflow-hidden rounded-[5px] border border-line lg:h-[420px]">
          {coord ? (
            <MapPicker
              coord={coord}
              onChange={(lat, lng) => setCoord({ lat, lng })}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 bg-soft/40 text-center">
              <Crosshair className="h-7 w-7 text-muted" />
              <p className="text-sm font-medium text-ink">
                주소를 좌표로 변환하면 여기에 표시됩니다
              </p>
              <p className="max-w-xs text-xs text-muted">
                변환 후 지도의 핀을 드래그해 정확한 위치로 미세 조정할 수
                있습니다.
              </p>
            </div>
          )}
        </div>

        {coord && (
          <div className="mt-2 flex items-center gap-2 rounded-[5px] border border-line bg-surface px-3 py-2 text-xs">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span className="text-muted">위도/경도</span>
            <code className="font-mono text-ink">
              {coord.lat.toFixed(6)}, {coord.lng.toFixed(6)}
            </code>
            <span className="ml-auto text-muted">핀 드래그로 조정 가능</span>
          </div>
        )}
      </div>
    </div>
  );
}
