"use client";

import { useMemo, useState } from "react";
import { PHOTO_ANGLES, Vehicle, estimateRange, lookupPlate, topBid, won } from "@/lib/demo-uce/data";
import { useDemo } from "@/lib/demo-uce/store";
import { cn } from "@/lib/utils";
import { BackButton, Button, Card, Empty, Field, Row, SectionTitle, inputClass } from "./ui";
import {
  AccidentCard,
  BidTable,
  EstimateBar,
  InspectionResult,
  PhotoStrip,
  SpecGrid,
  Timeline,
  VehicleHeader,
  VehicleListCard,
} from "./vehicle";
import {
  BadgeCheck,
  Camera,
  Car,
  CheckCircle2,
  Gauge,
  Plus,
  Search,
  Wallet,
  XCircle,
} from "lucide-react";

type View = { type: "new" } | { type: "detail"; id: string } | null;

export function ConsumerView() {
  const { state } = useDemo();
  const vehicles = state.vehicles;
  const [view, setView] = useState<View>(() =>
    vehicles[0] ? { type: "detail", id: vehicles[0].id } : null,
  );

  const selectedId = view?.type === "detail" ? view.id : null;
  const vehicle = vehicles.find((v) => v.id === selectedId) ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <div className={cn("min-w-0 space-y-2", view && "hidden lg:block")}>
        <Button className="w-full" onClick={() => setView({ type: "new" })}>
          <Plus className="size-4" />
          새 견적 신청
        </Button>
        {vehicles.map((v) => (
          <VehicleListCard
            key={v.id}
            vehicle={v}
            selected={selectedId === v.id}
            onClick={() => setView({ type: "detail", id: v.id })}
            meta={
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">
                  {v.status === "매입가 제시" || v.status === "매입 확정" ? "제시 매입가" : "현재 최고 입찰"}
                </span>
                <span className="font-bold text-ink tabular-nums">
                  {v.offer
                    ? won(v.offer.payout)
                    : topBid(v, 2)
                      ? won(topBid(v, 2)!.amount)
                      : topBid(v, 1)
                        ? won(topBid(v, 1)!.amount)
                        : "—"}
                </span>
              </div>
            }
          />
        ))}
      </div>

      <div className={cn("min-w-0", !view && "hidden lg:block")}>
        {view ? <BackButton onClick={() => setView(null)} /> : null}
        {view?.type === "new" ? (
          <NewRequestForm onDone={(id) => setView({ type: "detail", id })} />
        ) : vehicle ? (
          <VehicleDetail vehicle={vehicle} />
        ) : (
          <Empty>왼쪽에서 차량을 선택하거나 새 견적을 신청하세요.</Empty>
        )}
      </div>
    </div>
  );
}

function NewRequestForm({ onDone }: { onDone: (id: string) => void }) {
  const { state, dispatch } = useDemo();
  const [name, setName] = useState("김도현");
  const [plate, setPlate] = useState("");
  const [spec, setSpec] = useState<ReturnType<typeof lookupPlate> | null>(null);
  const [mileage, setMileage] = useState("");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [looking, setLooking] = useState(false);

  const mileageNum = Number(mileage.replace(/[^0-9]/g, "")) || 0;
  const estimate = useMemo(
    () => (spec ? estimateRange(spec.base, mileageNum || 60_000) : null),
    [spec, mileageNum],
  );

  const canLookup = name.trim().length > 0 && plate.trim().length >= 5;
  const canSubmit = !!spec && mileageNum > 0;

  function doLookup() {
    setLooking(true);
    window.setTimeout(() => {
      setSpec(lookupPlate(plate));
      setLooking(false);
    }, 550);
  }

  function submit() {
    if (!spec || !estimate) return;
    const id = `v${state.seq + 1}`;
    dispatch({
      type: "CREATE_REQUEST",
      payload: {
        ownerName: name.trim(),
        plate: plate.trim(),
        model: spec.model,
        year: spec.year,
        engineCc: spec.engineCc,
        firstRegistered: spec.firstRegistered,
        fuel: spec.fuel,
        transmission: spec.transmission,
        color: spec.color,
        mileage: mileageNum,
        note: note.trim(),
        photos,
        estimate,
      },
    });
    onDone(id);
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <SectionTitle icon={Car}>차량 조회</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="이름">
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
            />
          </Field>
          <Field label="차량번호">
            <input
              className={cn(inputClass, "tabular-nums")}
              value={plate}
              onChange={(e) => {
                setPlate(e.target.value);
                setSpec(null);
              }}
              placeholder="23허 4590"
            />
          </Field>
        </div>
        <Button className="mt-3 w-full sm:w-auto" onClick={doLookup} disabled={!canLookup || looking}>
          <Search className="size-4" />
          {looking ? "조회 중…" : "차량 정보 조회"}
        </Button>

        {looking ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-[5px] bg-soft" />
            ))}
          </div>
        ) : null}

        {spec && !looking ? (
          <div className="mt-4 rounded-[5px] border border-line bg-soft/50 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-accent">
              <BadgeCheck className="size-4" />
              차량 정보 자동 조회 완료
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
              {[
                ["차종", spec.model],
                ["연식", `${spec.year}년`],
                ["배기량", `${spec.engineCc.toLocaleString("ko-KR")}cc`],
                ["최초등록일", spec.firstRegistered],
                ["연료", spec.fuel],
                ["변속기", spec.transmission],
                ["색상", spec.color],
                ["차량번호", plate],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] text-muted">{k}</dt>
                  <dd className="text-sm font-semibold text-ink tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Card>

      {spec && estimate ? (
        <>
          <Card className="border-primary/30 bg-gradient-to-r from-blue-50 to-teal-50 p-4">
            <SectionTitle icon={Gauge}>예상 수출가 범위</SectionTitle>
            <div className="text-xl font-bold text-primary tabular-nums sm:text-2xl">
              {estimate[0].toLocaleString("ko-KR")} ~ {estimate[1].toLocaleString("ko-KR")}원
            </div>
          </Card>

          <Card className="p-4">
            <SectionTitle icon={Camera}>차량 상태 입력</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="주행거리" hint="km">
                <input
                  className={cn(inputClass, "text-right tabular-nums")}
                  value={mileage}
                  inputMode="numeric"
                  onChange={(e) => setMileage(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="82400"
                />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="특이사항">
                <textarea
                  className={cn(inputClass, "min-h-20 resize-y")}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="사고 이력, 교체 부품, 옵션 등 알려주실 내용을 적어주세요."
                />
              </Field>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 text-xs font-semibold text-muted">
                사진 첨부{" "}
                <span className="font-normal text-muted/70 tabular-nums">{photos.length}/8</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PHOTO_ANGLES.map((a) => {
                  const on = photos.includes(a);
                  return (
                    <button
                      key={a}
                      onClick={() =>
                        setPhotos((p) => (on ? p.filter((x) => x !== a) : [...p, a]))
                      }
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[5px] border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150",
                        "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                        on
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-line bg-surface text-muted hover:border-primary/50 hover:text-ink",
                      )}
                    >
                      {on ? <CheckCircle2 className="size-3.5" /> : <Plus className="size-3.5" />}
                      {a}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button className="mt-4 w-full" onClick={submit} disabled={!canSubmit}>
              견적 신청하기
            </Button>
          </Card>
        </>
      ) : null}
    </div>
  );
}

function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const { dispatch } = useDemo();
  const best = topBid(vehicle, 2) ?? topBid(vehicle, 1);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <VehicleHeader vehicle={vehicle} />
        <div className="mt-3">
          <SpecGrid vehicle={vehicle} />
        </div>
        {vehicle.note ? (
          <p className="mt-3 rounded-[5px] bg-soft px-3 py-2 text-xs leading-relaxed text-ink">
            {vehicle.note}
          </p>
        ) : null}
      </Card>

      {vehicle.status === "매입가 제시" && vehicle.offer ? (
        <Card className="border-accent/40 p-4">
          <SectionTitle icon={Wallet}>최종 매입가 제시</SectionTitle>
          <div className="rounded-[5px] bg-accent/8 p-4 text-center">
            <div className="text-xs font-semibold text-accent">고객님이 받으실 금액</div>
            <div className="mt-1 text-2xl font-bold text-accent tabular-nums">
              {won(vehicle.offer.payout)}
            </div>
          </div>
          <div className="mt-3 divide-y divide-line">
            <Row label="최종 낙찰 입찰가" value={won(vehicle.offer.finalBid)} />
            <Row label="현장 검수 감가" value={`−${vehicle.offer.deduction.toLocaleString("ko-KR")}원`} />
            <Row
              label={`플랫폼 수익 (${vehicle.offer.marginRate}%)`}
              value={`−${vehicle.offer.margin.toLocaleString("ko-KR")}원`}
            />
            <Row label="수수료" value={`−${vehicle.offer.fee.toLocaleString("ko-KR")}원`} />
            <Row label="최종 매입가" value={won(vehicle.offer.payout)} strong />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Button variant="accent" onClick={() => dispatch({ type: "ACCEPT_OFFER", vehicleId: vehicle.id })}>
              <CheckCircle2 className="size-4" />
              매입 동의
            </Button>
            <Button variant="danger" onClick={() => dispatch({ type: "REJECT_OFFER", vehicleId: vehicle.id })}>
              <XCircle className="size-4" />
              거절하고 재경매
            </Button>
          </div>
        </Card>
      ) : null}

      {vehicle.status === "매입 확정" && vehicle.offer ? (
        <Card className="border-emerald-300 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
            <CheckCircle2 className="size-5" />
            매입 확정 · {won(vehicle.offer.payout)}
          </div>
          <div className="mt-1 text-xs text-emerald-800/80 tabular-nums">
            낙찰가 {won(vehicle.offer.finalBid)} · 감가 {won(vehicle.offer.deduction)} · 수수료{" "}
            {won(vehicle.offer.fee)}
          </div>
        </Card>
      ) : null}

      {vehicle.status !== "매입 확정" && vehicle.status !== "매입가 제시" ? (
        <EstimateBar vehicle={vehicle} />
      ) : null}

      <Card className="p-4">
        <SectionTitle
          icon={Gauge}
          right={
            best ? (
              <span className="text-sm font-bold text-primary tabular-nums">{won(best.amount)}</span>
            ) : null
          }
        >
          입찰 현황
        </SectionTitle>
        <BidTable vehicle={vehicle} round={topBid(vehicle, 2) ? 2 : 1} maskNames showMine={false} />
      </Card>

      <InspectionResult vehicle={vehicle} />
      <PhotoStrip photos={vehicle.photos} />
      <AccidentCard vehicle={vehicle} />
      <Timeline vehicle={vehicle} />
    </div>
  );
}
