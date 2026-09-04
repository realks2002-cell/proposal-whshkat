"use client";

import { useState } from "react";
import { Camera, Check, Heart, MapPin, Ticket, Wallet } from "lucide-react";
import { ME, won } from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  Badge,
  Button,
  PersonPhoto,
  Pill,
  Sheet,
  focusRing,
  inputCls,
} from "@/components/demo/ui";
import { AppBar, StatusBar } from "./phone-frame";

export function MyTab({
  onChangePhoto,
  toast,
}: {
  onChangePhoto: () => void;
  toast: (t: string) => void;
}) {
  const { state, buyProduct, redeemCoupon } = useDemo();
  const [shop, setShop] = useState(false);
  const [coupon, setCoupon] = useState("");
  const myPayments = state.payments.filter((p) => p.buyer === ME.name);

  return (
    <div className="flex h-full flex-col bg-surface">
      <StatusBar />
      <AppBar title="마이" />

      <div className="no-scrollbar flex-1 overflow-y-auto pb-6">
        <div className="bg-white px-5 py-5">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <PersonPhoto
                name={ME.name}
                variant={state.myPhoto}
                round
                className="h-[72px] w-[72px]"
                initialSize={30}
              />
              <button
                onClick={onChangePhoto}
                aria-label="프로필 사진 촬영"
                className={`absolute -bottom-0.5 -right-0.5 flex h-[28px] w-[28px] items-center justify-center rounded-full border-2 border-white bg-primary text-white transition-colors hover:bg-primary-hover ${focusRing}`}
              >
                <Camera size={13} />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[20px] font-bold leading-tight tracking-tight text-ink">
                  {ME.name}
                </span>
                <span className="text-[14px] font-medium text-muted">{ME.age}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted">
                <MapPin size={12} />
                {ME.region} · {ME.job}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {ME.interests.map((i) => (
                  <Pill key={i}>{i}</Pill>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-white px-5 py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#FDE7EF] text-primary">
                <Heart size={18} fill="currentColor" />
              </span>
              <div>
                <div className="text-[11px] font-semibold text-muted">보유 하트</div>
                <div className="text-[20px] font-bold leading-tight text-ink">
                  {state.wallet.hearts}개
                </div>
              </div>
            </div>
            <Button onClick={() => setShop(true)}>
              <Wallet size={15} />
              충전하기
            </Button>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-[5px] border border-line bg-surface px-4 py-3">
            <span className="flex items-center gap-2 text-[12px] font-semibold text-ink">
              <Ticket size={15} className="text-accent" />
              이용권
            </span>
            {state.wallet.passUntil ? (
              <Badge tone="done">{state.wallet.passUntil}까지</Badge>
            ) : (
              <Badge tone="wait">미보유</Badge>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="쿠폰 번호 입력"
              aria-label="쿠폰 번호"
              className={inputCls}
            />
            <Button
              variant="outline"
              className="shrink-0"
              onClick={() => {
                if (redeemCoupon(coupon)) {
                  toast("쿠폰이 등록되었습니다 · 하트 3개 지급");
                  setCoupon("");
                } else {
                  toast("사용할 수 없는 쿠폰입니다");
                }
              }}
            >
              등록
            </Button>
          </div>
          {state.coupons.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {state.coupons.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-[5px] bg-[#E6F6EF] px-2 py-1 text-[11px] font-semibold text-[#047857]"
                >
                  <Check size={11} />
                  {c}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-3 bg-white px-5 py-5">
          <span className="mb-3 block text-[12px] font-semibold text-muted">
            구매 내역
          </span>
          {myPayments.length === 0 ? (
            <div className="py-8 text-center text-[12px] text-muted">
              구매 내역이 없습니다
            </div>
          ) : (
            <div className="divide-y divide-line">
              {myPayments.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-[13px] font-semibold text-ink">
                      {p.productName}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted">{p.at}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[13px] font-bold text-ink">
                      {won(p.amount)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted">{p.channel}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Sheet open={shop} onClose={() => setShop(false)} title="하트 충전">
        <div className="space-y-3">
          {state.products
            .filter((p) => p.active)
            .map((pr) => (
              <div
                key={pr.id}
                className="flex items-center justify-between gap-3 rounded-[5px] border border-line px-4 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[5px] bg-[#FDE7EF] text-primary">
                    {pr.days > 0 ? (
                      <Ticket size={18} />
                    ) : (
                      <Heart size={18} fill="currentColor" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-ink">{pr.name}</span>
                      {pr.tag ? <Badge tone="prog">{pr.tag}</Badge> : null}
                    </div>
                    <div className="mt-0.5 text-[12px] font-medium text-muted">
                      {won(pr.price)}
                    </div>
                  </div>
                </div>
                <Button
                  className="shrink-0"
                  onClick={() => {
                    buyProduct(pr.id);
                    setShop(false);
                    toast(
                      pr.days > 0
                        ? `이용권 ${pr.days}일이 적용되었습니다`
                        : `하트 ${pr.hearts}개가 충전되었습니다`
                    );
                  }}
                >
                  구매
                </Button>
              </div>
            ))}
          <div className="pt-2 text-center text-[11px] text-muted">
            App Store 계정으로 결제됩니다
          </div>
        </div>
      </Sheet>
    </div>
  );
}
