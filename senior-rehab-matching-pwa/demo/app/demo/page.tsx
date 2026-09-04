"use client";

import { useState } from "react";
import {
  ChevronLeft, Check, ShieldCheck, Phone as PhoneIcon, Star,
  CreditCard, CircleCheck, CircleAlert, Clock, UserRound,
} from "lucide-react";
import { Phone } from "@/components/demo/phone";
import { useDemo } from "@/lib/demo/store";
import {
  DISEASES, GOALS, MOBILITY, REGIONS, PRICE, DEPOSIT, THERAPISTS, won,
} from "@/lib/demo/data";

type Screen = "landing" | "form" | "result" | "checkout" | "done" | "my";

const inp = "w-full rounded-[5px] border border-line bg-white px-3 py-2.5 text-[13px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const chip = (on: boolean) =>
  `rounded-[5px] border px-3 py-2.5 text-left text-[13px] transition-colors ${on ? "border-primary bg-primary-soft font-semibold text-primary" : "border-line bg-white text-ink hover:bg-soft"}`;

export default function CustomerDemo() {
  const { leads, createLead, payLead, notify } = useDemo();
  const [screen, setScreen] = useState<Screen>("landing");
  const [step, setStep] = useState(0);
  const [id, setId] = useState<string | null>(null);
  const [f, setF] = useState({
    senior: "", age: "", region: "", disease: "", goal: "", mobility: "", guardian: "", phone: "",
  });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const lead = leads.find((l) => l.id === id) ?? null;

  const canNext =
    step === 0 ? f.senior.trim() !== "" && f.age !== "" :
    step === 1 ? f.disease !== "" && f.goal !== "" :
    step === 2 ? f.mobility !== "" && f.region !== "" :
    f.guardian.trim() !== "" && f.phone.trim() !== "";

  const submit = () => {
    const nid = createLead({
      guardian: f.guardian, phone: f.phone, senior: f.senior, age: Number(f.age) || 0,
      region: f.region, disease: f.disease, goal: f.goal, mobility: f.mobility,
    });
    setId(nid);
    setScreen("result");
  };

  const pay = (ok: boolean) => {
    if (!id) return;
    payLead(id, ok);
    if (ok) { setScreen("done"); } else { notify("결제에 실패했습니다. 다시 시도해 주세요."); }
  };

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center py-8">
      <Phone>
        {screen === "landing" && (
          <div className="pb-8">
            <div className="bg-gradient-to-b from-primary to-[#2F5C74] px-5 pb-8 pt-12 text-white">
              <p className="text-[11px] font-semibold tracking-wider text-white/70">방문재활운동</p>
              <h1 className="mt-2 text-[24px] font-bold leading-[1.35]">
                부모님 걸음,<br />집에서 되찾아 드립니다
              </h1>
              <p className="mt-3 text-[13px] leading-relaxed text-white/85">
                물리치료사·운동처방사가 직접 자택으로 방문해<br />12주 동안 함께합니다.
              </p>
              <button onClick={() => { setScreen("form"); setStep(0); }}
                className="mt-6 w-full rounded-[5px] bg-white py-3.5 text-[15px] font-bold text-primary active:scale-[0.99]">
                부모님 상태 확인하기
              </button>
              <p className="mt-2.5 text-center text-[11px] text-white/70">1분이면 끝나요 · 상담료 없음</p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-line border-b border-line bg-soft py-4 text-center">
              {[["12주", "정규 과정"], ["1:1", "전담 배정"], ["자택", "방문 진행"]].map(([a, b]) => (
                <div key={a}>
                  <p className="text-[15px] font-bold text-ink">{a}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{b}</p>
                </div>
              ))}
            </div>

            <div className="px-5 py-6">
              <h2 className="text-[15px] font-bold text-ink">이런 분들이 신청하셨어요</h2>
              <div className="mt-3 space-y-2.5">
                {[
                  ["뇌졸중 후 보행이 불안하신 어머니", "78세 · 강남구"],
                  ["무릎 통증으로 외출을 못 하시는 아버지", "82세 · 송파구"],
                  ["낙상 이후 근력이 떨어지신 어머니", "75세 · 마포구"],
                ].map(([t, s]) => (
                  <div key={t} className="rounded-[5px] border border-line bg-white p-3.5">
                    <p className="text-[13px] font-semibold text-ink">{t}</p>
                    <p className="mt-1 text-[11px] text-muted">{s}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-line px-5 py-6">
              <h2 className="text-[15px] font-bold text-ink">진행 방식</h2>
              <div className="mt-3 space-y-3">
                {[
                  ["상태 확인", "부모님 상태를 알려주시면 적합 여부를 안내드립니다"],
                  ["계약금 결제", "과정 확정 후 계약금을 결제합니다"],
                  ["선생님 배정", "지역·시간에 맞는 전담 선생님을 배정해 드립니다"],
                  ["방문 시작", "첫 방문 일정을 잡고 12주 과정을 시작합니다"],
                ].map(([t, d], i) => (
                  <div key={t} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-white">{i + 1}</span>
                    <div>
                      <p className="text-[13px] font-semibold text-ink">{t}</p>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5">
              <button onClick={() => { setScreen("form"); setStep(0); }}
                className="w-full rounded-[5px] bg-primary py-3.5 text-[15px] font-bold text-white active:scale-[0.99]">
                부모님 상태 확인하기
              </button>
              <button onClick={() => setScreen("my")} className="mt-3 w-full py-2 text-[12px] font-medium text-muted underline">
                신청 내역 보기
              </button>
            </div>
          </div>
        )}

        {screen === "form" && (
          <div className="flex min-h-full flex-col">
            <div className="sticky top-0 z-20 border-b border-line bg-white px-4 pb-3 pt-9">
              <div className="flex items-center gap-2">
                <button onClick={() => (step === 0 ? setScreen("landing") : setStep(step - 1))} className="grid h-7 w-7 place-items-center rounded-[5px] hover:bg-soft">
                  <ChevronLeft className="h-4 w-4 text-ink" />
                </button>
                <span className="text-[13px] font-semibold text-ink">부모님 상태 확인</span>
                <span className="ml-auto text-[11px] font-medium text-muted">{step + 1} / 4</span>
              </div>
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-soft">
                <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((step + 1) / 4) * 100}%` }} />
              </div>
            </div>

            <div className="flex-1 px-5 py-5">
              {step === 0 && (
                <>
                  <h2 className="text-[17px] font-bold leading-snug text-ink">어느 분을 위한<br />상담이신가요?</h2>
                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="text-[12px] font-medium text-muted">어르신 성함</label>
                      <input className={`${inp} mt-1.5`} value={f.senior} onChange={(e) => set("senior", e.target.value)} placeholder="예) 김영자" />
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-muted">연세</label>
                      <input className={`${inp} mt-1.5`} value={f.age} onChange={(e) => set("age", e.target.value.replace(/\D/g, ""))} placeholder="예) 78" inputMode="numeric" />
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <h2 className="text-[17px] font-bold leading-snug text-ink">어떤 이유로<br />재활이 필요하신가요?</h2>
                  <p className="mt-4 text-[12px] font-medium text-muted">주요 질환·상태</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {DISEASES.map((d) => (
                      <button key={d} onClick={() => set("disease", d)} className={chip(f.disease === d)}>{d}</button>
                    ))}
                  </div>
                  <p className="mt-5 text-[12px] font-medium text-muted">재활 목적</p>
                  <div className="mt-2 grid gap-2">
                    {GOALS.map((g) => (
                      <button key={g} onClick={() => set("goal", g)} className={chip(f.goal === g)}>{g}</button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-[17px] font-bold leading-snug text-ink">지금 거동은<br />어떠신가요?</h2>
                  <div className="mt-4 grid gap-2">
                    {MOBILITY.map((m) => (
                      <button key={m} onClick={() => set("mobility", m)} className={chip(f.mobility === m)}>{m}</button>
                    ))}
                  </div>
                  <p className="mt-5 text-[12px] font-medium text-muted">거주 지역</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {REGIONS.map((r) => (
                      <button key={r} onClick={() => set("region", r)} className={chip(f.region === r)}>{r}</button>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="text-[17px] font-bold leading-snug text-ink">연락받으실<br />보호자 정보</h2>
                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="text-[12px] font-medium text-muted">보호자 성함</label>
                      <input className={`${inp} mt-1.5`} value={f.guardian} onChange={(e) => set("guardian", e.target.value)} placeholder="예) 김수현" />
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-muted">휴대폰 번호</label>
                      <input className={`${inp} mt-1.5`} value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="010-0000-0000" inputMode="tel" />
                    </div>
                  </div>
                  <label className="mt-5 flex items-start gap-2.5 rounded-[5px] border border-line bg-soft p-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-[11px] leading-relaxed text-muted">개인정보 수집·이용에 동의합니다. 상담 목적으로만 사용되며 보관 기간은 3년입니다.</span>
                  </label>
                </>
              )}
            </div>

            <div className="sticky bottom-0 border-t border-line bg-white px-5 py-3">
              <button
                disabled={!canNext}
                onClick={() => (step === 3 ? submit() : setStep(step + 1))}
                className="w-full rounded-[5px] bg-primary py-3.5 text-[15px] font-bold text-white disabled:bg-line disabled:text-muted">
                {step === 3 ? "결과 확인하기" : "다음"}
              </button>
            </div>
          </div>
        )}

        {screen === "result" && lead && (
          <div className="pb-8">
            <div className="bg-primary-soft px-5 pb-6 pt-12">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">
                <Check className="h-3 w-3" /> 진행 가능
              </span>
              <h1 className="mt-3 text-[19px] font-bold leading-snug text-ink">
                {lead.senior} 어르신은<br />12주 과정 진행이 가능합니다
              </h1>
              <p className="mt-2 text-[12px] text-muted-strong">{lead.region} · {lead.disease}</p>
            </div>

            <div className="px-5 py-5">
              <p className="text-[13px] font-bold text-ink">입력하신 내용</p>
              <div className="mt-2.5 divide-y divide-line rounded-[5px] border border-line bg-white">
                {[["재활 목적", lead.goal], ["현재 거동", lead.mobility], ["거주 지역", lead.region], ["보호자", `${lead.guardian} · ${lead.phone}`]].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="text-[12px] text-muted">{k}</span>
                    <span className="text-[12px] font-semibold text-ink">{v}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[13px] font-bold text-ink">배정 가능한 선생님</p>
              <div className="mt-2.5 space-y-2">
                {THERAPISTS.filter((t) => t.regions.includes(lead.region)).slice(0, 2).map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-[5px] border border-line bg-white p-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-soft"><UserRound className="h-4 w-4 text-muted" /></span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-ink">{t.name} {t.license}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
                        <Star className="h-3 w-3 fill-accent text-accent" /> 경력 {t.years}년 · {t.regions.join("·")}
                      </p>
                    </div>
                  </div>
                ))}
                {THERAPISTS.filter((t) => t.regions.includes(lead.region)).length === 0 && (
                  <div className="rounded-[5px] border border-line bg-soft p-3 text-[12px] text-muted">담당자가 확인 후 연락드립니다.</div>
                )}
              </div>
            </div>

            <div className="px-5">
              <button onClick={() => setScreen("checkout")} className="w-full rounded-[5px] bg-primary py-3.5 text-[15px] font-bold text-white active:scale-[0.99]">
                과정 신청하기
              </button>
            </div>
          </div>
        )}

        {screen === "checkout" && lead && (
          <div className="flex min-h-full flex-col">
            <div className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-white px-4 pb-3 pt-9">
              <button onClick={() => setScreen("result")} className="grid h-7 w-7 place-items-center rounded-[5px] hover:bg-soft">
                <ChevronLeft className="h-4 w-4 text-ink" />
              </button>
              <span className="text-[13px] font-semibold text-ink">신청 · 결제</span>
            </div>

            <div className="flex-1 px-5 py-5">
              <div className="rounded-[5px] border border-line bg-white p-4">
                <p className="text-[11px] font-semibold tracking-wider text-primary">방문재활 정규과정</p>
                <p className="mt-1.5 text-[16px] font-bold text-ink">12주 과정 · 주 2회 방문</p>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">
                  전담 선생님 1:1 배정 · 자택 방문 · 초기 평가 및 12주 운동 프로그램 · 보호자 진행 안내
                </p>
              </div>

              <div className="mt-4 divide-y divide-line rounded-[5px] border border-line bg-white">
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-[12px] text-muted">전체 과정</span>
                  <span className="text-[13px] font-semibold text-ink">{won(PRICE)}원</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-[12px] text-muted">잔금 (첫 방문 후)</span>
                  <span className="text-[13px] text-muted">{won(PRICE - DEPOSIT)}원</span>
                </div>
                <div className="flex items-center justify-between bg-primary-soft px-4 py-3.5">
                  <span className="text-[13px] font-bold text-ink">지금 결제할 계약금</span>
                  <span className="text-[17px] font-bold text-primary">{won(DEPOSIT)}원</span>
                </div>
              </div>

              <div className="mt-4 rounded-[5px] border border-line bg-soft p-3.5">
                <p className="text-[12px] font-semibold text-ink">환불 규정</p>
                <ul className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-muted">
                  <li>· 선생님 배정 전 취소 시 전액 환불</li>
                  <li>· 배정 후 첫 방문 전 취소 시 50% 환불</li>
                  <li>· 첫 방문 이후에는 환불이 불가합니다</li>
                </ul>
                <label className="mt-3 flex items-center gap-2">
                  <span className="grid h-4 w-4 place-items-center rounded-[3px] bg-primary"><Check className="h-3 w-3 text-white" /></span>
                  <span className="text-[11px] font-medium text-ink">환불 규정에 동의합니다</span>
                </label>
              </div>
            </div>

            <div className="sticky bottom-0 space-y-2 border-t border-line bg-white px-5 py-3">
              <button onClick={() => pay(true)} className="flex w-full items-center justify-center gap-2 rounded-[5px] bg-primary py-3.5 text-[15px] font-bold text-white active:scale-[0.99]">
                <CreditCard className="h-4 w-4" /> {won(DEPOSIT)}원 결제하기
              </button>
              <button onClick={() => pay(false)} className="w-full py-1.5 text-[11px] text-muted underline">
                결제 실패 상황 보기
              </button>
            </div>
          </div>
        )}

        {screen === "done" && lead && (
          <div className="flex min-h-full flex-col px-5 pb-8 pt-16">
            <div className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success-soft">
                <CircleCheck className="h-7 w-7 text-success" />
              </span>
              <h1 className="mt-4 text-[19px] font-bold text-ink">신청이 완료되었습니다</h1>
              <p className="mt-1.5 text-[12px] text-muted">담당자가 확인 후 1영업일 내 연락드립니다</p>
            </div>

            <div className="mt-6 divide-y divide-line rounded-[5px] border border-line bg-white">
              {[
                ["접수번호", lead.code],
                ["어르신", `${lead.senior} (${lead.age}세)`],
                ["결제 금액", `${won(DEPOSIT)}원`],
                ["결제 상태", "결제완료"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between px-4 py-3">
                  <span className="text-[12px] text-muted">{k}</span>
                  <span className="text-[12px] font-semibold text-ink">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-[5px] bg-soft p-3.5">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-[11px] leading-relaxed text-muted">
                접수 확인 문자를 <b className="text-ink">{lead.phone}</b> 로 발송했습니다.
              </p>
            </div>

            <div className="mt-auto space-y-2 pt-6">
              <button onClick={() => setScreen("my")} className="w-full rounded-[5px] bg-primary py-3.5 text-[15px] font-bold text-white">
                신청 내역 보기
              </button>
              <button onClick={() => { setScreen("landing"); setF({ senior: "", age: "", region: "", disease: "", goal: "", mobility: "", guardian: "", phone: "" }); }} className="w-full py-2 text-[12px] text-muted underline">
                처음으로
              </button>
            </div>
          </div>
        )}

        {screen === "my" && (
          <div className="pb-8">
            <div className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-white px-4 pb-3 pt-9">
              <button onClick={() => setScreen("landing")} className="grid h-7 w-7 place-items-center rounded-[5px] hover:bg-soft">
                <ChevronLeft className="h-4 w-4 text-ink" />
              </button>
              <span className="text-[13px] font-semibold text-ink">내 신청 내역</span>
            </div>

            <div className="space-y-3 px-5 py-5">
              {leads.slice(0, 4).map((l) => {
                const t = THERAPISTS.find((x) => x.id === l.therapistId);
                const steps = ["신청", "확인", "배정", "계약"] as const;
                const at = steps.indexOf(l.stage);
                return (
                  <div key={l.id} className="rounded-[5px] border border-line bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-muted">{l.code}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        l.pay === "결제완료" ? "bg-success-soft text-success" :
                        l.pay === "결제실패" ? "bg-danger-soft text-danger" : "bg-soft text-muted"}`}>
                        {l.pay}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold text-ink">{l.senior} 어르신 · {l.disease}</p>

                    <div className="mt-3.5 flex items-center">
                      {steps.map((s, i) => (
                        <div key={s} className="flex flex-1 items-center last:flex-none">
                          <div className="flex flex-col items-center">
                            <span className={`grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold ${i <= at ? "bg-primary text-white" : "bg-soft text-muted"}`}>
                              {i <= at ? <Check className="h-3 w-3" /> : i + 1}
                            </span>
                            <span className={`mt-1 text-[9px] ${i <= at ? "font-semibold text-ink" : "text-muted"}`}>{s}</span>
                          </div>
                          {i < steps.length - 1 && <div className={`mx-0.5 mb-3.5 h-[2px] flex-1 ${i < at ? "bg-primary" : "bg-line"}`} />}
                        </div>
                      ))}
                    </div>

                    {t ? (
                      <div className="mt-3.5 flex items-center gap-2.5 rounded-[5px] bg-soft p-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-white"><UserRound className="h-3.5 w-3.5 text-muted" /></span>
                        <p className="text-[11px] text-ink"><b>{t.name}</b> {t.license} 배정</p>
                      </div>
                    ) : l.pay === "결제실패" ? (
                      <button onClick={() => { setId(l.id); setScreen("checkout"); }} className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-[5px] border border-danger/40 bg-danger-soft py-2 text-[11px] font-semibold text-danger">
                        <CircleAlert className="h-3.5 w-3.5" /> 결제 재시도
                      </button>
                    ) : (
                      <p className="mt-3.5 flex items-center gap-1.5 text-[11px] text-muted"><Clock className="h-3.5 w-3.5" /> 선생님 배정을 준비 중입니다</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Phone>
    </div>
  );
}
