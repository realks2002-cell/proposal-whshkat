"use client";

import { useState } from "react";
import {
  Sparkles,
  X,
  Check,
  RotateCcw,
  ShoppingBag,
  Ruler,
  Star,
  ChevronRight,
} from "lucide-react";
import {
  PRODUCT,
  FIT_PREFS,
  computeFits,
  scoreColor,
  type FitPref,
  type FitResult,
} from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { cn, tint, GradientArt, wonFormat } from "@/components/demo/ui";
import { PhoneOverlay } from "@/components/demo/phone-overlay";

type Step = "input" | "analyzing" | "result" | "login";

export default function StorePage() {
  const { state, hydrated, login, setBody, addToCloset, incRequests } = useDemo();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("input");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [pref, setPref] = useState<FitPref>("regular");
  const [fits, setFits] = useState<FitResult[]>([]);
  const [best, setBest] = useState<FitResult | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const canAnalyze = Number(height) >= 120 && Number(height) <= 220 && Number(weight) >= 30 && Number(weight) <= 200;

  function openWidget() {
    setOpen(true);
    // 이미 신체정보가 있으면 결과부터
    if (hydrated && state.body) {
      setHeight(String(state.body.height));
      setWeight(String(state.body.weight));
      setPref(state.body.pref);
    }
    setStep("input");
    setSaved(false);
  }

  function analyze() {
    if (!canAnalyze) return;
    const body = { height: Number(height), weight: Number(weight), pref };
    setBody(body);
    incRequests();
    setStep("analyzing");
    window.setTimeout(() => {
      const { results, best } = computeFits(body);
      setFits(results);
      setBest(best);
      setSelectedSize(best.size);
      setStep("result");
    }, 1300);
  }

  function handleSave() {
    if (!best) return;
    if (!state.member) {
      setStep("login");
      return;
    }
    addToCloset({
      id: PRODUCT.id,
      brand: PRODUCT.brand,
      name: PRODUCT.name,
      size: best.size,
      score: best.score,
      emoji: PRODUCT.emoji,
      from: PRODUCT.from,
      to: PRODUCT.to,
    });
    setSaved(true);
  }

  function doLogin() {
    login();
    if (best) {
      addToCloset({
        id: PRODUCT.id,
        brand: PRODUCT.brand,
        name: PRODUCT.name,
        size: best.size,
        score: best.score,
        emoji: PRODUCT.emoji,
        from: PRODUCT.from,
        to: PRODUCT.to,
      });
    }
    setSaved(true);
    setStep("result");
  }

  return (
    <div className="flex flex-1 flex-col bg-page">
      {/* 목업 쇼핑몰 헤더 */}
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-3">
        <span className="text-sm font-black tracking-tight">{PRODUCT.brand}</span>
        <ShoppingBag className="h-5 w-5 text-ink" />
      </header>

      {/* 상품 이미지 */}
      <GradientArt
        emoji={PRODUCT.emoji}
        from={PRODUCT.from}
        to={PRODUCT.to}
        className="aspect-[4/5] w-full"
        emojiClass="text-[92px] drop-shadow-lg"
      />

      {/* 상품 정보 */}
      <div className="px-4 pt-4">
        <p className="text-xs font-semibold text-muted">{PRODUCT.brand} · {PRODUCT.category}</p>
        <h1 className="mt-1 text-lg font-bold tracking-tight">{PRODUCT.name}</h1>
        <p className="mt-1.5 text-xl font-black">{wonFormat(PRODUCT.price)}<span className="text-sm font-bold">원</span></p>

        {/* 사이즈 선택 */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-ink">사이즈</span>
            {selectedSize && (
              <span className="text-[11px] font-semibold text-primary">위젯 추천 {selectedSize} 선택됨</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {PRODUCT.sizes.map((s) => (
              <button
                key={s.size}
                type="button"
                onClick={() => setSelectedSize(s.size)}
                className={cn(
                  "rounded-md border py-2.5 text-sm font-bold transition-colors card-press",
                  selectedSize === s.size
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-line bg-surface text-ink hover:bg-soft",
                )}
              >
                {s.size}
              </button>
            ))}
          </div>
        </div>

        {/* ===== 임베드 위젯 (접힘 상태) ===== */}
        <button
          type="button"
          onClick={openWidget}
          className="group mt-4 flex w-full items-center gap-3 rounded-md border-2 border-primary/25 bg-primary-soft p-3.5 text-left transition-colors card-press hover:border-primary/50"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-ink">내 사이즈 찾기 · 핏 추천</span>
            <span className="block text-xs text-muted">키·몸무게만 입력하면 딱 맞는 사이즈를 알려드려요</span>
          </span>
          <ChevronRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="mt-1.5 text-center text-[10px] text-muted">
          쇼핑몰 상품페이지에 <code className="rounded bg-soft px-1 font-mono">script</code> 한 줄로 임베드되는 위젯입니다
        </p>

        {/* 구매 버튼 */}
        <button
          type="button"
          className="mt-3 mb-4 w-full rounded-md bg-ink py-3.5 text-sm font-bold text-white transition-opacity card-press hover:opacity-90"
        >
          구매하기
        </button>
      </div>

      {/* ===== 위젯 바텀시트 (펼침 상태) ===== */}
      {open && (
        <PhoneOverlay onClose={() => setOpen(false)}>
          <div className="sheet-up relative z-10 flex max-h-[88%] w-full flex-col overflow-hidden rounded-t-[20px] bg-surface shadow-[0_-8px_40px_rgba(0,0,0,0.18)]">
            {/* 위젯 헤더 */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold">핏 추천 위젯</span>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="닫기" className="text-muted card-press">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {step === "input" && (
                <div className="fade-in flex flex-col gap-4">
                  <p className="text-sm text-muted">
                    신체정보로 <b className="text-ink">{PRODUCT.name}</b>의 핏을 계산해 드려요.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-ink">키 (cm)</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="175"
                        className="rounded-md border border-line bg-bg px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-ink">몸무게 (kg)</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="70"
                        className="rounded-md border border-line bg-bg px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-ink">선호하는 핏</span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {FIT_PREFS.map((f) => (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => setPref(f.key)}
                          className={cn(
                            "flex flex-col items-center rounded-md border py-2 transition-colors card-press",
                            pref === f.key ? "border-primary bg-primary-soft" : "border-line bg-surface hover:bg-soft",
                          )}
                        >
                          <span className={cn("text-sm font-bold", pref === f.key ? "text-primary" : "text-ink")}>{f.label}</span>
                          <span className="text-[10px] text-muted">{f.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={analyze}
                    disabled={!canAnalyze}
                    className="mt-1 flex items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-base font-bold text-white transition-colors card-press hover:bg-primary-hover disabled:opacity-40"
                  >
                    <Ruler className="h-5 w-5" /> 핏 분석하기
                  </button>
                  <p className="text-center text-[10px] text-muted">입력값은 이 브라우저에만 저장됩니다 (데모)</p>
                </div>
              )}

              {step === "analyzing" && (
                <div className="flex flex-col items-center justify-center gap-4 py-14">
                  <div className="spin h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary" />
                  <p className="text-sm font-semibold text-ink">핏 점수를 계산하고 있어요…</p>
                  <p className="text-xs text-muted">데이터사전 + 계산식 기반 룰 분석</p>
                </div>
              )}

              {step === "result" && best && (
                <div className="fade-in flex flex-col gap-4">
                  {/* 추천 사이즈 + 점수 */}
                  <div className="rounded-md border border-line bg-soft p-4 text-center">
                    <p className="text-xs font-semibold text-muted">추천 사이즈</p>
                    <p className="mt-0.5 text-3xl font-black" style={{ color: scoreColor(best.score) }}>{best.size}</p>
                    <div className="mx-auto mt-3 max-w-[220px]">
                      <div className="flex items-end justify-between">
                        <span className="text-xs font-bold text-ink">핏 점수</span>
                        <span className="text-sm font-black" style={{ color: scoreColor(best.score) }}>{best.score}점</span>
                      </div>
                      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-line">
                        <div className="score-grow h-full rounded-full" style={{ width: `${best.score}%`, background: scoreColor(best.score) }} />
                      </div>
                    </div>
                  </div>

                  {/* 왜 이 사이즈? */}
                  <div className="rounded-md border border-line p-3">
                    <p className="mb-2 text-xs font-bold text-ink">왜 이 사이즈일까요?</p>
                    <ul className="flex flex-col gap-1.5 text-xs text-muted">
                      <li className="flex justify-between"><span>가슴 여유</span><span className="font-semibold text-ink">+{best.chestEase}cm</span></li>
                      <li className="flex justify-between"><span>어깨 여유</span><span className="font-semibold text-ink">{best.shoulderEase >= 0 ? "+" : ""}{best.shoulderEase}cm</span></li>
                      <li className="flex justify-between"><span>총장 차이</span><span className="font-semibold text-ink">{best.lengthEase >= 0 ? "+" : ""}{best.lengthEase}cm</span></li>
                      <li className="mt-1 border-t border-line pt-1.5 text-ink">
                        선호 핏 <b className="text-primary">{FIT_PREFS.find((f) => f.key === pref)?.label}</b> 기준 <b>{best.verdict}</b> 핏이에요.
                      </li>
                    </ul>
                  </div>

                  {/* 사이즈별 점수 */}
                  <div>
                    <p className="mb-2 text-xs font-bold text-ink">사이즈별 핏 점수</p>
                    <div className="flex flex-col gap-2">
                      {fits.map((f) => (
                        <div key={f.size} className="flex items-center gap-2">
                          <span className={cn("w-7 text-sm font-bold", f.size === best.size ? "text-primary" : "text-muted")}>{f.size}</span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                            <div className="h-full rounded-full" style={{ width: `${f.score}%`, background: scoreColor(f.score) }} />
                          </div>
                          <span className="w-8 text-right text-xs font-bold text-ink">{f.score}</span>
                          <span
                            className="w-9 rounded-full px-1 py-0.5 text-center text-[10px] font-bold"
                            style={{ backgroundColor: tint(f.verdict === "적정" ? "#059669" : f.verdict === "타이트" ? "#E11D48" : "#D97706", 0.12), color: f.verdict === "적정" ? "var(--good)" : f.verdict === "타이트" ? "var(--low)" : "var(--mid)" }}
                          >
                            {f.verdict}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 액션 */}
                  {saved ? (
                    <div className="flex items-center justify-center gap-1.5 rounded-md bg-good/10 py-3 text-sm font-bold text-good">
                      <Check className="h-4 w-4" /> 내 옷장에 담았어요
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSave}
                      className="flex items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-base font-bold text-white transition-colors card-press hover:bg-primary-hover"
                    >
                      <Star className="h-5 w-5" /> 내 옷장에 담기
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setStep("input")}
                    className="flex items-center justify-center gap-1.5 text-xs font-semibold text-muted card-press"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> 다시 입력하기
                  </button>
                </div>
              )}

              {step === "login" && (
                <div className="fade-in flex flex-col gap-3 py-4">
                  <div className="text-center">
                    <p className="text-sm font-bold text-ink">옷장에 저장하려면 로그인하세요</p>
                    <p className="mt-1 text-xs text-muted">내 신체정보와 추천 결과를 계정에 안전하게 보관해요.</p>
                  </div>
                  <button
                    type="button"
                    onClick={doLogin}
                    className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#FEE500] py-3.5 text-sm font-bold text-[#191600] transition-opacity card-press hover:opacity-90"
                  >
                    <span className="text-base">💬</span> 카카오로 3초 만에 시작
                  </button>
                  <button
                    type="button"
                    onClick={doLogin}
                    className="flex items-center justify-center gap-2 rounded-md border border-line py-3 text-sm font-semibold text-ink transition-colors card-press hover:bg-soft"
                  >
                    아이디로 로그인
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("result")}
                    className="text-center text-xs text-muted card-press"
                  >
                    다음에 할게요
                  </button>
                </div>
              )}
            </div>
          </div>
        </PhoneOverlay>
      )}
    </div>
  );
}
