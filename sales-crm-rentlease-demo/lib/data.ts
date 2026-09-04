import type {
  DB, Lead, LeadEvent, Rep, Media, Campaign, CallResult, OpenReason, Contract, AuditLog,
} from "./types";

export const TODAY = "2026-09-04";
const EPOCH = "2026-06-01";

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEED = 20260904;
let rnd = mulberry32(SEED);
const ri = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rnd() * arr.length)];
const pad = (n: number) => String(n).padStart(2, "0");

function dayToDate(day: number) {
  const d = new Date(EPOCH + "T00:00:00");
  d.setDate(d.getDate() + day);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function dateToDay(date: string) {
  return Math.round(
    (new Date(date + "T00:00:00").getTime() - new Date(EPOCH + "T00:00:00").getTime()) / 86400000
  );
}
export const TODAY_DAY = dateToDay(TODAY);

function norm(ts: number) {
  let day = Math.floor(ts / 1440);
  let mm = ts % 1440;
  if (mm < 9 * 60) mm = 9 * 60 + (mm % 55);
  if (mm >= 19 * 60) {
    day += 1;
    mm = 9 * 60 + ((mm - 19 * 60) % (9 * 60));
  }
  return day * 1440 + mm;
}
export function fmtTs(ts: number) {
  const day = Math.floor(ts / 1440);
  const mm = ts % 1440;
  return `${dayToDate(day)} ${pad(Math.floor(mm / 60))}:${pad(mm % 60)}`;
}
export const tsDate = (ts: number) => dayToDate(Math.floor(ts / 1440));

export const reps: Rep[] = [
  { id: "R1", name: "김도현", team: "1팀", role: "팀장", phone: "010-3311-8042", dailyLimit: 7, active: true, joinedAt: "2023-03-02" },
  { id: "R2", name: "박서준", team: "1팀", role: "영업사원", phone: "010-2894-1173", dailyLimit: 5, active: true, joinedAt: "2024-01-15" },
  { id: "R3", name: "이지훈", team: "1팀", role: "영업사원", phone: "010-7742-6605", dailyLimit: 5, active: true, joinedAt: "2024-06-03" },
  { id: "R4", name: "최민서", team: "1팀", role: "영업사원", phone: "010-5028-3391", dailyLimit: 5, active: true, joinedAt: "2025-02-10" },
  { id: "R5", name: "정유진", team: "2팀", role: "팀장", phone: "010-4416-9927", dailyLimit: 7, active: true, joinedAt: "2022-11-21" },
  { id: "R6", name: "강민혁", team: "2팀", role: "영업사원", phone: "010-6690-2258", dailyLimit: 5, active: true, joinedAt: "2024-04-08" },
  { id: "R7", name: "윤채원", team: "2팀", role: "영업사원", phone: "010-8137-4460", dailyLimit: 5, active: true, joinedAt: "2025-05-19" },
  { id: "R8", name: "임태호", team: "2팀", role: "영업사원", phone: "010-2205-7784", dailyLimit: 5, active: false, joinedAt: "2023-08-01" },
  { id: "R9", name: "한선우", team: "운영지원", role: "관리자", phone: "010-9903-1120", dailyLimit: 0, active: true, joinedAt: "2022-05-16" },
];

export const salesReps = reps.filter((r) => r.role !== "관리자");
export const activeReps = salesReps.filter((r) => r.active);

export const media: Media[] = [
  { id: "M1", name: "Meta", channel: "페이스북 리드폼", spend: 3_700_000, active: true },
  { id: "M2", name: "Instagram", channel: "릴스·피드", spend: 2_600_000, active: true },
  { id: "M3", name: "TikTok", channel: "숏폼 리드젠", spend: 1_900_000, active: true },
  { id: "M4", name: "Naver", channel: "검색·파워링크", spend: 4_200_000, active: true },
  { id: "M5", name: "YouTube", channel: "인포·범퍼", spend: 1_800_000, active: true },
  { id: "M6", name: "Blog", channel: "체험단·리뷰", spend: 700_000, active: true },
  { id: "M7", name: "Encar", channel: "제휴 인입", spend: 1_200_000, active: true },
];

export const campaigns: Campaign[] = [
  { id: "C01", code: "MTA-0901", name: "메타_신차장기렌트_9월", mediaId: "M1", spend: 2_100_000 },
  { id: "C02", code: "MTA-0902", name: "메타_무보증리스_리타겟", mediaId: "M1", spend: 1_600_000 },
  { id: "C03", code: "IGM-0901", name: "인스타_수입차리스_릴스", mediaId: "M2", spend: 1_500_000 },
  { id: "C04", code: "IGM-0902", name: "인스타_사회초년생_렌트", mediaId: "M2", spend: 1_100_000 },
  { id: "C05", code: "TTK-0901", name: "틱톡_초기비용0_숏폼", mediaId: "M3", spend: 1_900_000 },
  { id: "C06", code: "NVR-0901", name: "네이버_장기렌트_검색", mediaId: "M4", spend: 1_800_000 },
  { id: "C07", code: "NVR-0902", name: "네이버_리스승계_파워링크", mediaId: "M4", spend: 1_400_000 },
  { id: "C08", code: "NVR-0903", name: "네이버_법인차량_GFA", mediaId: "M4", spend: 1_000_000 },
  { id: "C09", code: "YTB-0901", name: "유튜브_리스vs렌트_인포", mediaId: "M5", spend: 1_100_000 },
  { id: "C10", code: "YTB-0902", name: "유튜브_출고후기_범퍼", mediaId: "M5", spend: 700_000 },
  { id: "C11", code: "BLG-0901", name: "블로그_견적비교_체험단", mediaId: "M6", spend: 700_000 },
  { id: "C12", code: "ENC-0901", name: "엔카_인증중고_렌트연계", mediaId: "M7", spend: 1_200_000 },
];

const cars = [
  { name: "제네시스 G80 2.5T", monthly: [1_090_000, 1_320_000] },
  { name: "제네시스 GV70 2.5T", monthly: [1_040_000, 1_260_000] },
  { name: "현대 그랜저 하이브리드", monthly: [780_000, 940_000] },
  { name: "현대 팰리세이드 3.8", monthly: [880_000, 1_050_000] },
  { name: "현대 아이오닉5 롱레인지", monthly: [690_000, 830_000] },
  { name: "기아 카니발 하이리무진", monthly: [1_180_000, 1_450_000] },
  { name: "기아 쏘렌토 하이브리드", monthly: [790_000, 950_000] },
  { name: "기아 K8 2.5", monthly: [700_000, 860_000] },
  { name: "기아 스포티지 1.6T", monthly: [560_000, 680_000] },
  { name: "기아 셀토스 1.6T", monthly: [450_000, 540_000] },
  { name: "BMW 520i M스포츠", monthly: [1_240_000, 1_480_000] },
  { name: "BMW X3 xDrive20d", monthly: [1_180_000, 1_390_000] },
  { name: "벤츠 E250 아방가르드", monthly: [1_310_000, 1_580_000] },
  { name: "벤츠 GLC300 4MATIC", monthly: [1_420_000, 1_690_000] },
  { name: "아우디 A6 45 TFSI", monthly: [1_190_000, 1_420_000] },
  { name: "볼보 XC60 B5", monthly: [1_020_000, 1_230_000] },
  { name: "테슬라 모델Y RWD", monthly: [740_000, 890_000] },
  { name: "렉서스 ES300h", monthly: [980_000, 1_170_000] },
  { name: "쉐보레 트랙스 크로스오버", monthly: [420_000, 510_000] },
  { name: "르노 그랑콜레오스", monthly: [620_000, 740_000] },
];

const sur = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권", "황", "안", "송", "류", "홍"];
const given = [
  "민준", "서연", "도윤", "지우", "예준", "하윤", "시우", "서아", "주원", "지호",
  "은우", "다은", "지훈", "수빈", "현우", "채원", "준서", "예린", "民호", "가온",
  "성민", "유나", "태윤", "소율", "지환", "나윤", "승현", "하린", "재원", "은서",
  "동현", "지아", "우진", "서윤", "건우", "예은", "정우", "수아", "형준", "리아",
];
const nameOf = () => pick(sur) + pick(given).replace("民", "민");

const phoneOf = () => `010-${pad(ri(20, 99))}${ri(10, 99)}-${pad(ri(10, 99))}${ri(10, 99)}`;

const memos = [
  "출퇴근용, 월 납입금 90만 이하 희망",
  "법인 명의 검토 중, 대표 결재 대기",
  "타사 견적 2건 비교 중",
  "현재 차량 리스 만기 11월",
  "선수금 최소화 조건 우선",
  "주행거리 연 2만km 이상",
  "인수 옵션 포함 견적 요청",
  "배우자 명의 검토",
  "출고 시기 12월 이후 희망",
  "신용조회 사전 동의 완료",
  "초기비용 0원 상품만 관심",
  "색상 지정 출고 요청",
];

const cancelReasons = ["금융 심사 부결", "고객 변심", "타사 조건 이동", "출고 지연으로 취소", "차량 단종"];

const openReasons: OpenReason[] = ["3차부재", "7일 무접촉"];

type Ctx = {
  ts: number;
  events: LeadEvent[];
  seq: number;
  rep: string;
  reps: string[];
};

function mkBuilder(startTs: number, firstRep: string) {
  const ctx: Ctx = { ts: startTs, events: [], seq: 1, rep: firstRep, reps: [firstRep] };
  const push = (
    type: LeadEvent["type"],
    text: string,
    extra?: Partial<LeadEvent>,
    repId: string | null = ctx.rep
  ) => {
    ctx.events.push({
      id: `E${ctx.seq++}`,
      at: fmtTs(ctx.ts),
      ts: ctx.ts,
      type,
      repId,
      text,
      ...extra,
    });
  };
  const adv = (a: number, b: number) => {
    ctx.ts = norm(ctx.ts + ri(a, b));
  };
  const handTo = (repId: string) => {
    ctx.rep = repId;
    if (!ctx.reps.includes(repId)) ctx.reps.push(repId);
  };
  return { ctx, push, adv, handTo };
}

function otherRep(exclude: string[]) {
  const pool = activeReps.filter((r) => !exclude.includes(r.id));
  return (pool.length ? pick(pool) : pick(activeReps)).id;
}

const archetypes = [
  "미배정", "미접촉신규", "즉시계약", "상담중", "견적대기", "부재중", "오픈대기", "오픈대기무접촉",
  "오픈획득상담", "오픈획득계약", "2차오픈계약", "진행의사없음", "계약취소", "결번",
] as const;
type Arch = (typeof archetypes)[number];
const weights: Record<Arch, number> = {
  미배정: 7, 미접촉신규: 7, 즉시계약: 14, 상담중: 12, 견적대기: 9, 부재중: 10,
  오픈대기: 8, 오픈대기무접촉: 5, 오픈획득상담: 10, 오픈획득계약: 7, "2차오픈계약": 4,
  진행의사없음: 9, 계약취소: 3, 결번: 9,
};

function pickArch(): Arch {
  const total = archetypes.reduce((s, a) => s + weights[a], 0);
  let r = rnd() * total;
  for (const a of archetypes) {
    r -= weights[a];
    if (r <= 0) return a;
  }
  return "상담중";
}

function makeContract(repId: string, car: (typeof cars)[number], ts: number, delivery: Contract["delivery"], cancelReason?: string): Contract {
  const monthly = Math.round((car.monthly[0] + rnd() * (car.monthly[1] - car.monthly[0])) / 10000) * 10000;
  const term = pick([36, 48, 60]);
  const deposit = pick([0, 0, 0.1, 0.2, 0.3]) * monthly * 12;
  return {
    product: rnd() < 0.62 ? "장기렌트" : "운용리스",
    car: car.name,
    term,
    deposit: Math.round(deposit / 100000) * 100000,
    monthly,
    commission: Math.round((monthly * (term / 36) * (0.9 + rnd() * 0.9)) / 10000) * 10000,
    signedAt: tsDate(ts),
    delivery,
    cancelReason,
    repId,
  };
}

function buildLead(idx: number): Lead {
  const car = pick(cars);
  const campaign = campaigns[(idx * 7 + 3) % campaigns.length];
  const createdDay = ri(TODAY_DAY - 66, TODAY_DAY);
  const startTs = norm(createdDay * 1440 + ri(9 * 60, 18 * 60 + 30));
  const firstRep = pick(activeReps).id;
  const arch = pickArch();
  const { ctx, push, adv, handTo } = mkBuilder(startTs, firstRep);

  const camName = campaign.name;
  push("유입", `${media.find((m) => m.id === campaign.mediaId)!.name} · ${camName} 광고 문의 접수 (${car.name})`, {}, null);
  const unassigned = arch === "미배정";
  if (!unassigned) {
    adv(3, 90);
    const autoMode = rnd() < 0.7;
    push("배정", `${autoMode ? "순번제 자동배정" : "팀장 수동배정"} — 최초 담당자 지정`, { mode: autoMode ? "자동배정" : "수동배정" });
  }

  let status: Lead["status"] = "신규";
  let valid = true;
  let absent = 0;
  let openCount = 0;
  let openReason: OpenReason | null = null;
  let isOpen = false;
  let openedAt: string | null = null;
  let nextCallAt: string | null = null;
  let contract: Contract | null = null;

  const doAbsentChain = (upTo: number) => {
    for (let i = 1; i <= upTo; i++) {
      adv(20, 60 * 8);
      absent = i;
      push("통화", `발신 — 무응답 (${i}차 부재)`, { result: `${i}차부재` as CallResult });
    }
  };

  const doOpen = (reason: OpenReason) => {
    adv(60 * 6, 60 * 20);
    openCount += 1;
    openReason = reason;
    isOpen = true;
    openedAt = tsDate(ctx.ts);
    push("오픈", `${reason} 조건 충족 — 오픈DB 전환 (${openCount}회차)`, { reason }, null);
  };

  const doPick = () => {
    adv(30, 60 * 30);
    const next = otherRep(ctx.reps);
    handTo(next);
    isOpen = false;
    push("획득", `오픈DB 가져가기 — 담당자 재배정 (${openCount}회차 획득)`, { mode: "오픈DB 획득" });
  };

  const doTalk = () => {
    adv(15, 60 * 5);
    push("통화", "발신 — 통화 성공, 상담 진행", { result: "통화성공" });
    adv(5, 40);
    push("상담", pick([
      "희망 차량·예산 확인, 신용 사전조회 동의 안내",
      "장기렌트/운용리스 구조 차이 설명, 초기비용 비교 안내",
      "주행거리 약정·인수 조건 확인",
      "법인 명의 진행 요건 안내",
    ]));
  };

  const doQuote = () => {
    adv(30, 60 * 10);
    push("견적", `${car.name} 견적서 발송 — ${pick(["36개월", "48개월", "60개월"])} 3개 안 비교`);
  };

  const setNextCall = () => {
    const h = ri(9, 17);
    nextCallAt = `${TODAY} ${pad(h)}:${pad(pick([0, 10, 20, 30, 40, 50]))}`;
  };

  switch (arch) {
    case "미배정": {
      status = "신규";
      break;
    }
    case "미접촉신규": {
      status = "신규";
      setNextCall();
      break;
    }
    case "결번": {
      adv(20, 60 * 4);
      valid = false;
      push("통화", pick(["결번 — 유효하지 않은 번호", "중복 인입 건으로 확인 (기존 DB 존재)"]), { result: "진행의사없음" });
      push("종결", "결번·중복 처리", {});
      status = "결번·중복";
      break;
    }
    case "진행의사없음": {
      doTalk();
      adv(60, 60 * 12);
      push("통화", "재통화 — 타사 계약 완료로 진행 의사 없음", { result: "진행의사없음" });
      push("종결", "진행의사없음 종결", {});
      status = "진행의사없음";
      break;
    }
    case "즉시계약": {
      doTalk();
      doQuote();
      adv(60 * 4, 60 * 30);
      contract = makeContract(ctx.rep, car, ctx.ts, rnd() < 0.55 ? "출고완료" : "출고대기");
      push("계약", `${contract.product} ${contract.term}개월 계약 체결 — 월 ${contract.monthly.toLocaleString()}원`, {});
      status = "계약완료";
      break;
    }
    case "계약취소": {
      doTalk();
      doQuote();
      adv(60 * 4, 60 * 20);
      const reason = pick(cancelReasons);
      contract = makeContract(ctx.rep, car, ctx.ts, "계약취소", reason);
      push("계약", `${contract.product} ${contract.term}개월 계약 체결`, {});
      adv(60 * 10, 60 * 40);
      push("취소", `계약 취소 — ${reason}`, {});
      status = "계약취소";
      break;
    }
    case "상담중": {
      doTalk();
      if (rnd() < 0.5) {
        adv(60 * 8, 60 * 30);
        push("상담", "재통화 — 차량 재선정 중, 추가 자료 요청", {});
      }
      setNextCall();
      status = "상담중";
      break;
    }
    case "견적대기": {
      doTalk();
      doQuote();
      adv(60 * 6, 60 * 24);
      push("상담", "견적 확인 후 회신 예정 — 재통화 예약", {});
      setNextCall();
      status = "견적발송";
      break;
    }
    case "부재중": {
      doAbsentChain(ri(1, 2));
      setNextCall();
      status = "부재";
      break;
    }
    case "오픈대기": {
      doAbsentChain(3);
      doOpen("3차부재");
      status = "부재";
      break;
    }
    case "오픈대기무접촉": {
      doAbsentChain(1);
      doOpen("7일 무접촉");
      status = "부재";
      break;
    }
    case "오픈획득상담": {
      doAbsentChain(3);
      doOpen("3차부재");
      doPick();
      absent = 0;
      doTalk();
      if (rnd() < 0.5) {
        doQuote();
        status = "견적발송";
      } else {
        status = "상담중";
      }
      setNextCall();
      break;
    }
    case "오픈획득계약": {
      doAbsentChain(3);
      doOpen(rnd() < 0.6 ? "3차부재" : "7일 무접촉");
      doPick();
      absent = 0;
      doTalk();
      doQuote();
      adv(60 * 6, 60 * 30);
      contract = makeContract(ctx.rep, car, ctx.ts, rnd() < 0.6 ? "출고완료" : "출고대기");
      push("계약", `${contract.product} ${contract.term}개월 계약 체결 — 월 ${contract.monthly.toLocaleString()}원`, {});
      status = "계약완료";
      break;
    }
    case "2차오픈계약": {
      doAbsentChain(3);
      doOpen("3차부재");
      doPick();
      absent = 0;
      doAbsentChain(3);
      doOpen("3차부재");
      doPick();
      absent = 0;
      doTalk();
      doQuote();
      adv(60 * 5, 60 * 24);
      contract = makeContract(ctx.rep, car, ctx.ts, rnd() < 0.6 ? "출고완료" : "출고대기");
      push("계약", `${contract.product} ${contract.term}개월 계약 체결 — 월 ${contract.monthly.toLocaleString()}원`, {});
      status = "계약완료";
      break;
    }
  }

  const limit = TODAY_DAY * 1440 + 19 * 60;
  const lastTs = ctx.events[ctx.events.length - 1].ts;
  if (lastTs > limit) {
    const shift = Math.ceil((lastTs - limit) / 1440) * 1440;
    for (const e of ctx.events) {
      e.ts -= shift;
      e.at = fmtTs(e.ts);
    }
  }
  const created = ctx.events[0].ts;
  const lastOpen = [...ctx.events].reverse().find((e) => e.type === "오픈");
  const contractEv = [...ctx.events].reverse().find((e) => e.type === "계약");
  if (openedAt && lastOpen) openedAt = tsDate(lastOpen.ts);
  if (contract && contractEv) contract.signedAt = tsDate(contractEv.ts);

  return {
    id: `L-${tsDate(created).slice(2, 4)}${tsDate(created).slice(5, 7)}-${pad(idx + 1)}`,
    name: nameOf(),
    phone: phoneOf(),
    car: car.name,
    mediaId: campaign.mediaId,
    campaignId: campaign.id,
    createdAt: tsDate(created),
    createdTs: created,
    firstRepId: unassigned ? "" : firstRep,
    repId: unassigned || isOpen ? null : ctx.rep,
    status,
    valid,
    absent,
    openCount,
    openReason,
    isOpen,
    openedAt,
    nextCallAt,
    memo: pick(memos),
    events: ctx.events,
    contract,
  };
}

const auditSeed: AuditLog[] = [
  { id: "A1", at: "2026-09-04 09:12", user: "한선우", target: "시스템 설정", action: "오픈DB 자동전환 시각 변경", before: "09:00", after: "08:30" },
  { id: "A2", at: "2026-09-03 18:40", user: "정유진", target: "사용자 · 임태호", action: "계정 비활성화", before: "활성", after: "비활성" },
  { id: "A3", at: "2026-09-03 14:05", user: "한선우", target: "일일 획득 제한 · 윤채원", action: "제한 수량 변경", before: "3건", after: "5건" },
  { id: "A4", at: "2026-09-02 11:27", user: "김도현", target: "고객 L-2608-31", action: "담당자 수동 재배정", before: "최민서", after: "박서준" },
  { id: "A5", at: "2026-09-01 10:03", user: "한선우", target: "광고매체 · TikTok", action: "월 광고비 등록", before: "0원", after: "1,900,000원" },
  { id: "A6", at: "2026-08-31 17:52", user: "한선우", target: "상태값 관리", action: "상태값 추가", before: "-", after: "결번·중복" },
];

export function seedDB(): DB {
  rnd = mulberry32(SEED);
  const leads: Lead[] = [];
  for (let i = 0; i < 74; i++) leads.push(buildLead(i));
  leads.sort((a, b) => b.createdTs - a.createdTs);

  return {
    reps,
    media,
    campaigns,
    leads,
    logs: auditSeed,
    settings: {
      openAbsentStage: 3,
      openIdleDays: 7,
      openRunAt: "08:30",
      defaultDailyLimit: 5,
      autoAssignMode: "순번제",
    },
    statuses: [
      { name: "신규", color: "#0051D5", order: 1, countAsWorking: true },
      { name: "상담중", color: "#16325C", order: 2, countAsWorking: true },
      { name: "부재", color: "#D97706", order: 3, countAsWorking: true },
      { name: "견적발송", color: "#7A5AF8", order: 4, countAsWorking: true },
      { name: "계약완료", color: "#047857", order: 5, countAsWorking: false },
      { name: "계약취소", color: "#BA1A1A", order: 6, countAsWorking: false },
      { name: "진행의사없음", color: "#6B7684", order: 7, countAsWorking: false },
      { name: "결번·중복", color: "#9AA5B4", order: 8, countAsWorking: false },
    ],
    me: "R2",
    picksToday: { R2: 3 },
    seq: 100,
  };
}
