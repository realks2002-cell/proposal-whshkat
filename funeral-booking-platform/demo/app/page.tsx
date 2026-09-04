"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Car, ChevronRight, MapPin, Users } from "lucide-react";
import { Page } from "@/components/demo/shell";
import { Badge, Card, Select } from "@/components/demo/ui";
import { HALLS, REGIONS, hallAvailability } from "@/lib/demo/data";
import { manwon, nextDays } from "@/lib/demo/format";

const DAYS = nextDays(7);

export default function HomePage() {
  const [sido, setSido] = useState("서울특별시");
  const [sigungu, setSigungu] = useState("전체");
  const [dateIdx, setDateIdx] = useState(0);
  const [onlyOpen, setOnlyOpen] = useState(false);

  const sigunguList = useMemo(() => REGIONS.find((r) => r.sido === sido)?.sigungu ?? [], [sido]);
  const dateKey = DAYS[dateIdx].key;

  const halls = useMemo(() => {
    return HALLS.filter((h) => h.sido === sido)
      .filter((h) => sigungu === "전체" || h.sigungu === sigungu)
      .map((h) => ({ hall: h, avail: hallAvailability(h, dateKey) }))
      .filter((x) => (onlyOpen ? x.avail.open > 0 : true))
      .sort((a, b) => b.avail.open - a.avail.open);
  }, [sido, sigungu, dateKey, onlyOpen]);

  return (
    <Page wide>
      <div className="mb-6">
        <h1 className="text-[25px] font-semibold tracking-tight sm:text-[31px]">
          가까운 장례식장의
          <br />
          빈소 현황을 확인하세요
        </h1>
      </div>

      <Card className="mb-6 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            value={sido}
            onChange={(e) => {
              setSido(e.target.value);
              setSigungu("전체");
            }}
            aria-label="시/도 선택"
          >
            {REGIONS.map((r) => (
              <option key={r.sido}>{r.sido}</option>
            ))}
          </Select>
          <Select value={sigungu} onChange={(e) => setSigungu(e.target.value)} aria-label="시/군/구 선택">
            <option value="전체">전체 지역</option>
            {sigunguList.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </div>

        <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {DAYS.map((d, i) => (
            <button
              key={d.key}
              onClick={() => setDateIdx(i)}
              className={clsx(
                "flex h-[62px] w-[58px] shrink-0 flex-col items-center justify-center rounded-[8px] border transition-colors duration-150",
                dateIdx === i ? "border-primary bg-primary text-primary-fg" : "border-line bg-surface hover:bg-surface-soft"
              )}
            >
              <span className={clsx("text-[11px]", dateIdx === i ? "text-primary-fg/75" : "text-muted")}>
                {i === 0 ? "오늘" : d.dow}
              </span>
              <span className="num text-[17px] font-semibold">{d.day}</span>
            </button>
          ))}
        </div>

        <label className="mt-4 flex w-fit cursor-pointer items-center gap-2 text-[14px] text-ink-soft">
          <input
            type="checkbox"
            checked={onlyOpen}
            onChange={(e) => setOnlyOpen(e.target.checked)}
            className="h-[18px] w-[18px] accent-[#243447]"
          />
          예약 가능한 빈소가 있는 곳만
        </label>
      </Card>

      <div className="mb-3 flex items-baseline justify-between">
        <p className="text-[14px] text-muted">
          <span className="num font-semibold text-ink">{halls.length}</span>곳 · {DAYS[dateIdx].label} 기준
        </p>
      </div>

      {halls.length === 0 ? (
        <Card className="px-6 py-14 text-center">
          <p className="text-[15px] text-ink-soft">선택하신 조건에 맞는 장례식장이 없습니다.</p>
          <p className="mt-1 text-[14px] text-muted">지역 또는 날짜를 변경해 주세요.</p>
        </Card>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {halls.map(({ hall, avail }, i) => (
            <Link key={hall.id} href={`/halls/${hall.id}`} className="fade-up block" style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}>
              <Card className="h-full p-5 transition-[border-color,transform] duration-150 hover:-translate-y-[2px] hover:border-line-strong">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[17px] font-semibold">{hall.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-[13px] text-muted">
                      <MapPin size={14} />
                      <span className="truncate">{hall.address}</span>
                    </p>
                  </div>
                  {avail.open > 0 ? (
                    <Badge tone="ok">빈소 {avail.open}실 가능</Badge>
                  ) : avail.closing > 0 ? (
                    <Badge tone="warn">마감 예정 {avail.closing}실</Badge>
                  ) : (
                    <Badge tone="off">모두 사용 중</Badge>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hall.tags.map((t) => (
                    <Badge key={t} tone="neutral">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink-soft">
                    <span className="flex items-center gap-1">
                      <Users size={14} className="text-muted" />
                      빈소 {avail.total}실
                    </span>
                    <span className="flex items-center gap-1">
                      <Car size={14} className="text-muted" />
                      주차 {hall.parking}대
                    </span>
                    <span className="text-muted">화장시설 {hall.crematoryMin}분</span>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block text-[11px] text-muted">1일 사용료</span>
                    <span className="num text-[15px] font-semibold">
                      {manwon(Math.min(...hall.rooms.map((r) => r.dailyFee)))}~
                    </span>
                  </div>
                </div>

                <span className="mt-3 flex items-center justify-end gap-0.5 text-[13px] font-semibold text-primary">
                  빈소 현황 보기 <ChevronRight size={15} />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Page>
  );
}
