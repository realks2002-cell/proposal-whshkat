import {
  Check, ArrowRight, AlertTriangle, TrendingUp, Bell,
  Scissors, Calendar, CalendarClock, CreditCard, Wallet, Coins,
  Image, Camera, Users, Settings, Lock, ShieldCheck, UserCheck,
  Smartphone, Layers, Database, Server, Search, MessageSquare, KeyRound,
  type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Check, ArrowRight, AlertTriangle, TrendingUp, Bell,
  Scissors, Calendar, CalendarClock, CreditCard, Wallet, Coins,
  Image, Camera, Users, Settings, Lock, ShieldCheck, UserCheck,
  Smartphone, Layers, Database, Server, Search, MessageSquare, KeyRound,
};

export function icon(name: string): LucideIcon {
  return ICONS[name] ?? Scissors;
}

export type GlowColor = "purple" | "blue" | "green";

export interface Card {
  icon: string;
  tag?: string;
  title: string;
  points?: string[];
  desc?: string;
  color?: GlowColor;
}
export interface Stat { k: string; v: string }
export interface StackItem { icon: string; k: string; v: string }
export interface LoopStep { step: string; k: string; v: string; icon: string; color: GlowColor }
export interface Milestone { w: string; t: string; d: string }
export interface EstimateRow { k: string; v: string; n: string }

export interface PhoneRow { n: string; q?: string; p: string; flag?: boolean }
export interface Phone {
  label: string;
  appTitle: string;
  appSubtitle: string;
  badge: string;
  summaryIcon: string;
  summaryTitle: string;
  summarySub: string;
  summaryTag: string;
  cols: [string, string, string];
  rows: PhoneRow[];
  alert?: { title: string; body: string; ok: string; cancel: string };
  impact?: { title: string; right: string; items: { n: string; v: string; danger?: boolean }[]; footer?: string };
}

export interface ProposalContent {
  slug: string;
  meta: { title: string; description: string };
  nav: { icon: string; brand: string; badge: string; cta: string };
  hero: { eyebrow: string; titleLine1: string; titleAccent: string; lead: string; stats: Stat[] };
  features?: { eyebrow: string; title: string; intro: string; cards: Card[] };
  loop?: { eyebrow: string; title: string; intro: string; steps: LoopStep[]; principles: Card[] };
  stack?: { eyebrow: string; title: string; items: StackItem[]; note: string; phone?: Phone; phoneNote?: string };
  reliability?: { eyebrow: string; title: string; cards: Card[] };
  timeline?: { eyebrow: string; title: string; intro: string; milestones: Milestone[] };
  scope?: { eyebrow: string; title: string; items: string[]; deliverables: string };
  estimate?: { eyebrow: string; title: string; intro: string; rows: EstimateRow[]; total: string; totalNote: string; note: string };
  collaboration?: { eyebrow: string; title: string; intro: string; items: StackItem[]; note: string };
  footer: { left: string; right: string };
}

export const PROPOSAL: ProposalContent = {
  slug: "salon-booking-proposal",
  meta: {
    title: "공유미용실 예약·결제·고객관리 통합 플랫폼 구축 · 제안서",
    description:
      "고객·디자이너·예약·결제·적립금·시술기록이 한 흐름으로 연결되는 공유미용실 플랫폼. 동시 예약을 막는 실시간 예약 엔진과 무결한 결제·적립금 원장, 고객앱(Flutter/RN)·디자이너 모바일웹·본사 관리자 PC웹까지 2개월 MVP 구축 제안서.",
  },
  nav: { icon: "Scissors", brand: "공유미용실 예약·결제 플랫폼", badge: "구축 제안서", cta: "견적 보기" },
  hero: {
    eyebrow: "Wishket Proposal · 공유미용실 예약 · 결제 · 고객관리 플랫폼",
    titleLine1: "고객 · 디자이너 · 예약 · 결제 · 적립을",
    titleAccent: "하나로 잇는 공유미용실 플랫폼",
    lead:
      "이 프로젝트의 핵심은 **“예약·결제·시술·적립이 끊기지 않고 한 흐름으로 연결되고, 두 고객이 같은 시간을 동시에 잡아도 한 명만 확정되는 예약 엔진”**으로 이해했습니다. **2개월 내 실매장 시범운영**이 최우선이므로, 1차 핵심 흐름에 집중하고 **동시성·결제 원장 무결성**을 가장 앞단에 못박습니다.",
    stats: [
      { k: "총 기간", v: "60일 (2개월)" },
      { k: "견적", v: "45,000,000원" },
      { k: "스택", v: "Flutter · React · Node · RDBMS" },
      { k: "핵심", v: "동시성 · 원장 무결성" },
    ],
  },
  features: {
    eyebrow: "Core Features",
    title: "핵심 기능 구현 방안",
    intro: "고객 예약부터 디자이너 시술·정산까지 이어지는 **4개 모듈**을, 하나의 데이터 흐름으로 연결합니다. 가장 까다로운 **동시성·결제 원장**을 1순위로 둡니다.",
    cards: [
      {
        icon: "CalendarClock", tag: "01 · 예약 엔진", title: "동시 예약을 막는 실시간 예약 엔진", color: "purple",
        points: [
          "디자이너별 시술시간 + 버퍼 + 기존 예약을 반영한 동적 예약 가능시간 계산·예약창 자동 개폐",
          "결제 진입 시 슬롯 임시잠금(만료시간) → DB 유일제약·행잠금으로 단 한 명만 점유 성공",
          "결제 완료 시 최종 검증 후 확정, 실패·시간초과 시 점유 자동 해제·슬롯 복구",
          "중복요청 방지(idempotency)로 버튼 따닥·네트워크 재시도에도 예약·결제 1회만 처리",
        ],
      },
      {
        icon: "Wallet", tag: "02 · 결제 · 적립금 원장", title: "예약금·잔금 복합결제와 무결한 원장", color: "blue",
        points: [
          "예약금 PG 선결제 후 예약 확정 → 시술 후 잔금 결제 (적립금·카드·계좌 복합 수단 선택)",
          "모든 적립·차감·환불을 단일 원장에 append-only로 기록, 잔액은 항상 원장 합계로만 도출",
          "결제 금액 서버 재검증(정수·원 단위)으로 클라이언트 조작·계산 오류 원천 차단",
          "취소·부분환불 예외도 원장 트랜잭션으로 처리해 숫자 정합성 유지",
        ],
      },
      {
        icon: "Image", tag: "03 · 시술사진 · 키워드", title: "사진에서 디자이너 예약으로 바로 연결", color: "green",
        points: [
          "디자이너가 예약 고객 지정 시술사진 업로드 (관리자 키워드 목록에서 선택·수기입력 불가·등록시간 제한)",
          "일반 고객에겐 고객정보 없이 사진·키워드·디자이너만 공개되도록 통제",
          "디자인명 키워드 검색 → 마음에 든 사진에서 해당 디자이너 예약으로 즉시 연결",
          "관리자 게시·비공개·삭제 관리로 노출 콘텐츠 통제",
        ],
      },
      {
        icon: "Settings", tag: "04 · 본사 관리자 통합 운영", title: "예약·정산·권한·이력을 한 곳에서", color: "purple",
        points: [
          "전체 예약·결제·적립금·환불·정산 통합 관리 및 취소/환불 예외 상황 처리",
          "고객·디자이너 계정·권한, 메뉴·가격·시술시간 기본값, 디자인명 키워드 마스터 관리",
          "디자이너별 예약·매출·고객·사진등록 현황 대시보드",
          "시스템 변경 이력 및 민감정보 열람 기록 확인",
        ],
      },
    ],
  },
  loop: {
    eyebrow: "The Flow",
    title: "예약 → 시술 → 결제 → 적립, 한 흐름",
    intro: "흩어진 기능이 아니라 **예약 → 시술 → 결제 → 정산/적립**이 한 줄기로 이어집니다. 각 단계의 상태가 예약 엔진과 원장에 실시간 반영됩니다.",
    steps: [
      { step: "①", k: "예약", v: "시간 선택 · 예약금 결제", icon: "Calendar", color: "purple" },
      { step: "②", k: "시술", v: "디자이너 기록 · 사진 업로드", icon: "Scissors", color: "blue" },
      { step: "③", k: "결제", v: "잔금 복합결제 (적립·카드·계좌)", icon: "CreditCard", color: "green" },
      { step: "④", k: "적립 · 정산", v: "원장 반영 · 디자이너 정산", icon: "Coins", color: "purple" },
    ],
    principles: [],
  },
  stack: {
    eyebrow: "Stack & Design",
    title: "기술 스택 & 고객앱 예약 화면 시안",
    items: [
      { icon: "Smartphone", k: "고객용 앱", v: "Flutter / React Native (iOS·Android)" },
      { icon: "Layers", k: "디자이너 웹", v: "React (모바일 최적화 반응형)" },
      { icon: "Settings", k: "본사 관리자 웹", v: "React (PC 웹)" },
      { icon: "Server", k: "백엔드 · 예약 엔진", v: "Node.js" },
      { icon: "Database", k: "DB", v: "PostgreSQL / MySQL (RDBMS·트랜잭션)" },
      { icon: "CreditCard", k: "결제", v: "PG 연동 (예약금·잔금 복합결제)" },
    ],
    note: "공고에서 열어두신 스택 안에서, 트랜잭션 무결성이 중요한 **예약·결제 원장은 RDBMS**로 고정합니다. 예약 가능시간 계산·임시잠금·중복요청 방지(idempotency)는 **서버에서 원자적으로** 처리하고, 금액은 **정수(원) 서버 재검증**으로 다룹니다. 디자이너는 **본인 데이터만** 보이도록 서버 단 권한으로 통제합니다.",
    phone: {
      label: "디자이너 예약 · 예약금 결제 · 동시예약 차단",
      appTitle: "디자이너 예약",
      appSubtitle: "김민주 디자이너 · 2026-06-26",
      badge: "실시간 예약중",
      summaryIcon: "CalendarClock",
      summaryTitle: "오후 2:00 · 펌 (120분)",
      summarySub: "예약금 30,000원 · 잔금 시술 후 결제",
      summaryTag: "HOLD",
      cols: ["예약 시간", "", "상태"],
      rows: [
        { n: "13:00", p: "마감" },
        { n: "14:00", p: "선택됨", flag: true },
        { n: "15:00", p: "방금 마감" },
        { n: "16:00", p: "예약가능" },
      ],
      alert: { title: "동시 예약 감지 — 한 분만 확정됩니다", body: "14:00 슬롯을 **임시 점유**했어요 · 7분 내 결제 시 확정", ok: "예약금 결제", cancel: "취소" },
      impact: {
        title: "결제 시 처리 결과", right: "원장 반영",
        items: [
          { n: "내 예약", v: "확정 ✓" },
          { n: "동시 시도 고객", v: "방금 마감", danger: true },
        ],
        footer: "먼저 결제 완료한 한 명만 확정 — 중복결제 0건",
      },
    },
    phoneNote: "* 위 화면은 핵심 플로우(예약 시간 선택 · 임시 점유 · 예약금 결제 · 동시예약 차단)를 보여주는 시안이며, 실제 디자인은 요구사항 정의서 기준으로 전체 화면을 제작합니다.",
  },
  reliability: {
    eyebrow: "Reliability & Security",
    title: "동시성 · 원장 · 권한 — 3대 안전장치",
    cards: [
      { icon: "Lock", tag: "Concurrency Control", title: "동시성은 서버가 최종 결정", color: "purple",
        desc: "예약 가능 여부는 화면이 아니라 DB의 원자적 트랜잭션이 결정합니다. 임시잠금 + 유일제약 + idempotency로 중복확정·중복결제를 원천 차단합니다." },
      { icon: "Wallet", tag: "Ledger Integrity", title: "잔액은 원장에서만 나온다", color: "blue",
        desc: "적립·차감·환불을 단일 원장에 append-only로 쌓고 잔액은 합계로 도출합니다. 부분환불·취소도 트랜잭션으로 처리해 금액이 어긋나지 않습니다." },
      { icon: "ShieldCheck", tag: "Server-side Authz", title: "권한은 서버가 막는다", color: "green",
        desc: "디자이너는 본인 데이터만 조회(고객 실명+전화 뒤 4자리 마스킹). 권한 밖 요청은 서버가 차단하고, 민감정보 열람은 이력으로 남깁니다." },
    ],
  },
  timeline: {
    eyebrow: "Timeline",
    title: "개발 일정 & 마일스톤",
    intro: "희망 일정(2개월·60일)에 맞춘 5단계. **동시성·결제/적립금 원장 설계를 가장 앞단(M1)에 못박아** 후반 사고를 막습니다. 각 단계 종료 시 동작하는 화면을 직접 시연·검수합니다.",
    milestones: [
      { w: "M1 · Day 1–12", t: "상세 기획 · 예약엔진/원장 DB 설계 · 디자인 시안", d: "요구사항 정의서(약 40P) 정독 · 3개 클라이언트 화면 기획 · 동시성·결제/적립금 원장·권한 스키마 확정 · 디자인 시안" },
      { w: "M2 · Day 13–26", t: "공통 백엔드 · 예약 엔진 · 인증/권한", d: "동적 슬롯 계산 · 임시잠금 · idempotency · 서버 단 권한 통제 · PG 연동 골격 · 적립금 원장 코어" },
      { w: "M3 · Day 27–40", t: "고객용 앱 (iOS/Android)", d: "간편가입·자동로그인 · 예약·예약금 결제 · 잔금 복합결제 · 적립금·이용내역 · 키워드 검색 · VOC · 알림" },
      { w: "M4 · Day 41–52", t: "디자이너 모바일 웹", d: "일정·예약·담당고객(마스킹) · 메뉴별 시술시간·가능시간 관리 · 시술기록 · 결제요청 · 사진 업로드 · 매출/정산 대시보드" },
      { w: "M5 · Day 53–60", t: "관리자 PC 웹 · 통합 QA · 배포", d: "예약/결제/환불/정산·권한·키워드·사진 통제·대시보드 · 동시성·부분환불·원장 정합성 QA · 시범매장 적용·안정화" },
    ],
  },
  scope: {
    eyebrow: "Scope",
    title: "작업 범위 & 산출물 (1차 MVP)",
    items: [
      "상세 기획 — 고객앱·디자이너웹·관리자웹 3개 화면 기획 + 예약엔진·원장 DB 설계",
      "UI/UX 디자인 — 고객앱·디자이너 모바일웹·관리자 PC웹 (시안 포함)",
      "고객용 앱(iOS/Android) — 가입·예약·예약금/잔금 복합결제·적립금·내역·키워드 검색·VOC·알림",
      "디자이너 모바일웹 — 일정·예약·고객 마스킹·시술기록·사진 업로드·결제요청·매출/정산 대시보드",
      "관리자 PC웹 — 예약·결제·적립금·환불·정산 통합관리·계정/권한·키워드 마스터·사진 통제·이력",
      "공통 백엔드·예약 엔진 — 동적 슬롯·임시잠금·idempotency·동시성 제어",
      "결제·적립금 원장 — PG 연동·복합결제·단일 원장 무결성·부분환불",
      "배포 + 매뉴얼 + 원본 소스코드 일체 + 납품 후 2주 안정화",
    ],
    deliverables: "산출물: **화면 설계서 · DB 스키마 설계서 · 원본 소스코드 일체(고객앱·디자이너웹·관리자웹·백엔드) · 관리자/사용자 매뉴얼**. 2차(운영 자동화)·3차(AI) 기능은 제외하되, **확장 가능한 DB 아키텍처로 설계**합니다.",
  },
  estimate: {
    eyebrow: "Estimate",
    title: "견적 (범위 기반 산정)",
    intro: "총 **45,000,000원**. 멀티플랫폼(고객앱 + 디자이너웹 + 관리자웹) + 예약 엔진 + 결제/적립금 원장을 결과물 기준으로 산정했습니다. 2개월 시범운영을 위한 **1차 핵심 흐름에 집중**하고, 2·3차는 확장 가능한 DB 위에 단계적으로 얹습니다.",
    rows: [
      { k: "상세 기획 · 예약엔진/원장 DB 설계 · 디자인 시안 (M1)", v: "6,000,000", n: "3개 화면 기획 · 동시성·원장·권한 스키마 · 시안" },
      { k: "공통 백엔드 + 예약 엔진 + 인증/권한", v: "11,000,000", n: "동적 슬롯·임시잠금·idempotency · 서버 권한 · PG 골격 · 원장 코어" },
      { k: "고객용 앱 (Flutter/RN · iOS·Android)", v: "11,000,000", n: "가입·예약·예약금/잔금 복합결제·적립금·검색·VOC·알림" },
      { k: "디자이너 모바일웹 (시술·사진·정산)", v: "8,000,000", n: "일정·고객 마스킹·시술기록·사진 업로드·결제요청·대시보드" },
      { k: "관리자 PC웹 + 결제/적립금 원장 + 통합 QA·배포", v: "9,000,000", n: "예약/결제/환불/정산·권한·키워드·사진통제 · 원장 무결성·동시성 QA" },
    ],
    total: "45,000,000원",
    totalNote: "· 납품 후 2주 무상 안정화 포함",
    note: "* PG 결제대행 수수료·서버·도메인 등 외부 서비스 실비는 별도입니다. 요구사항 정의서(약 40P)를 기준으로 화면·정책을 확정하며, **안심전화(가상번호)** 는 통신사/벤더 승인 리드타임이 있어 발급 전까지 *번호 마스킹 + 인앱 통화요청*으로 대체 후 발급 즉시 연동합니다. **디자이너용 네이티브 앱 · 운영 자동화(2차) · AI 자동보정(3차)** 은 본 견적에서 제외됩니다.",
  },
  collaboration: {
    eyebrow: "Collaboration",
    title: "협업 & 커뮤니케이션",
    intro: "프로젝트 진행 중 아래 방식으로 소통합니다. 매 단계 동작하는 화면을 직접 보여드리고 함께 점검하여, 결과물이 방향을 벗어나지 않게 합니다.",
    items: [
      { icon: "MessageSquare", k: "실시간 소통", v: "카카오톡(위시켓 채널 포함) · 전화통화" },
      { icon: "Calendar", k: "일정 · 이슈 관리", v: "Notion (진행상황 · 마일스톤 공유)" },
      { icon: "Camera", k: "화상 미팅", v: "Google Meet (주 1회 정기 + 필요 시 수시)" },
      { icon: "Users", k: "오프라인 미팅", v: "필요시 또는 고객 요청시 가능" },
    ],
    note: "* 클라이언트께서 선호하시는 다른 도구가 있으면 맞춰 드립니다.",
  },
  footer: {
    left: "공유미용실 예약·결제·고객관리 통합 플랫폼 · 신규 구축 제안서",
    right: "본 문서는 제안용이며, 세부 사항은 협의 후 확정됩니다.",
  },
};
