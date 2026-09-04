"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Clock,
  CalendarPlus,
  Users,
  CheckCircle2,
  Star,
} from "lucide-react";
import { useDemo } from "@/lib/demo-lbs/store";
import { CURRENT_LOCATION, type Reservation } from "@/lib/demo-lbs/data";
import { haversine, formatDistance, isOpenNow } from "@/lib/demo-lbs/geo";
import { useToast } from "./toast";
import {
  Button,
  CategoryBadge,
  Field,
  Input,
  OpenBadge,
  Select,
  StarRating,
  StorePlaceholder,
  Textarea,
} from "./ui";

function todayPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const TIME_SLOTS = [
  "10:00", "11:00", "12:00", "13:00", "14:00",
  "15:00", "16:00", "17:00", "18:00", "19:00", "20:00",
];

export default function StoreDetail({
  storeId,
  onBack,
}: {
  storeId: string;
  onBack: () => void;
}) {
  const { state, addReservation } = useDemo();
  const toast = useToast();
  const store = state.stores.find((s) => s.id === storeId);

  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(() => todayPlus(1));
  const [time, setTime] = useState("14:00");
  const [people, setPeople] = useState(1);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  const distance = useMemo(
    () =>
      store
        ? haversine(
            CURRENT_LOCATION.lat,
            CURRENT_LOCATION.lng,
            store.lat,
            store.lng,
          )
        : 0,
    [store],
  );

  if (!store) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-1 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> 목록으로
        </button>
        <p className="text-sm text-muted">매장을 찾을 수 없습니다.</p>
      </div>
    );
  }

  const open = isOpenNow(store.hours);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r: Reservation = {
      id: "r" + Date.now(),
      storeId: store.id,
      storeName: store.name,
      date,
      time,
      people,
      note: note.trim(),
      status: "대기",
      createdAtLabel: "방금 전",
    };
    addReservation(r);
    setDone(true);
    toast(`${store.name} 예약을 요청했습니다.`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <button
        onClick={onBack}
        className="my-3 flex items-center gap-1 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
      >
        <ArrowLeft className="h-4 w-4" /> 주변 탐색으로
      </button>

      {/* 히어로 이미지 (placeholder) */}
      <StorePlaceholder
        category={store.category}
        className="h-48 w-full rounded-[5px] sm:h-60"
        iconClassName="h-14 w-14"
      />

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-ink">{store.name}</h1>
            <OpenBadge open={open} />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <CategoryBadge category={store.category} />
            <StarRating rating={store.rating} reviews={store.reviews} />
            <span className="flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3 w-3" />
              {formatDistance(distance)}
            </span>
          </div>
        </div>
        <Button
          onClick={() => {
            setShowForm(true);
            setDone(false);
            setTimeout(
              () =>
                document
                  .getElementById("reserve")
                  ?.scrollIntoView({ behavior: "smooth" }),
              50,
            );
          }}
        >
          <CalendarPlus className="h-4 w-4" /> 예약하기
        </Button>
      </div>

      {/* 태그 */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {store.tags.map((t) => (
          <span
            key={t}
            className="rounded-full bg-soft px-2.5 py-0.5 text-xs text-muted"
          >
            #{t}
          </span>
        ))}
      </div>

      {/* 설명 */}
      <p className="mt-4 text-sm leading-relaxed text-ink/80">{store.desc}</p>

      {/* 정보 */}
      <div className="mt-4 grid gap-2 rounded-[5px] border border-line bg-surface p-4 sm:grid-cols-2">
        <InfoRow icon={MapPin} label="주소" value={store.addr} />
        <InfoRow icon={Phone} label="전화" value={store.phone} />
        <InfoRow
          icon={Clock}
          label="영업시간"
          value={`${store.hours} ${open ? "· 영업중" : "· 영업종료"}`}
        />
        <InfoRow
          icon={Star}
          label="평점"
          value={`${store.rating.toFixed(1)} / 5.0 (리뷰 ${store.reviews})`}
        />
      </div>

      {/* 예약 폼 */}
      {showForm && (
        <div
          id="reserve"
          className="mt-5 rounded-[5px] border border-line bg-surface p-5"
        >
          {done ? (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-500" />
              <h3 className="text-base font-semibold text-ink">
                예약 요청이 접수되었습니다
              </h3>
              <p className="text-sm text-muted">
                {date} {time} · {people}명 · 상태{" "}
                <b className="text-amber-600">대기</b>
              </p>
              <p className="text-xs text-muted">
                매장(관리자)이 승인하면 &lsquo;내 예약&rsquo; 탭에서 상태가
                업데이트됩니다.
              </p>
              <Button variant="outline" size="sm" onClick={onBack}>
                주변 탐색으로 돌아가기
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h3 className="text-base font-semibold text-ink">예약 요청</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="방문 날짜">
                  <Input
                    type="date"
                    value={date}
                    min={todayPlus(0)}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </Field>
                <Field label="방문 시간">
                  <Select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  >
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <Field label="인원">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted" />
                  <div className="flex rounded-[5px] border border-line">
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 text-muted hover:bg-soft"
                    >
                      −
                    </button>
                    <span className="min-w-10 py-1.5 text-center text-sm font-medium text-ink">
                      {people}명
                    </span>
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.min(8, p + 1))}
                      className="px-3 py-1.5 text-muted hover:bg-soft"
                    >
                      +
                    </button>
                  </div>
                </div>
              </Field>
              <Field label="요청사항" hint="(선택)">
                <Textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="예: 창가 자리 부탁드려요 / 주차 가능한가요?"
                />
              </Field>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowForm(false)}
                >
                  닫기
                </Button>
                <Button type="submit">예약 요청 보내기</Button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2 text-sm">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
      <div>
        <span className="text-xs text-muted">{label}</span>
        <p className="text-ink">{value}</p>
      </div>
    </div>
  );
}
