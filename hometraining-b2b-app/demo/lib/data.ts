export const USER = {
  name: "김민준",
  dept: "경영지원팀",
  group: "현대헬스케어 임직원 그룹",
  period: "9월 1일 ~ 9월 7일",
  cycle: "주간 미션 · 1주차",
};

export type DayRecord = {
  date: string;
  label: string;
  reps: number;
  minutes: number;
  items: string[];
};

export const WEEK_RECORDS: DayRecord[] = [
  { date: "09.01", label: "월", reps: 42, minutes: 14, items: ["스쿼트 22회", "크런치 20회"] },
  { date: "08.31", label: "일", reps: 0, minutes: 0, items: [] },
  { date: "08.30", label: "토", reps: 35, minutes: 11, items: ["글루트브릿지 20회", "크런치 15회"] },
  { date: "08.29", label: "금", reps: 58, minutes: 19, items: ["스쿼트 30회", "글루트브릿지 28회"] },
  { date: "08.28", label: "목", reps: 24, minutes: 9, items: ["크런치 24회"] },
  { date: "08.27", label: "수", reps: 46, minutes: 16, items: ["스쿼트 26회", "플랭크 3분 20초"] },
  { date: "08.26", label: "화", reps: 31, minutes: 12, items: ["글루트브릿지 31회"] },
];

export type Group = {
  id: string;
  name: string;
  company: string;
  members: number;
};

export const GROUPS: Group[] = [
  { id: "hyundai", name: "현대헬스케어 임직원 그룹", company: "현대헬스케어", members: 700 },
  { id: "daesung", name: "대성물산 임직원 그룹", company: "대성물산", members: 240 },
  { id: "hanbit", name: "한빛에너지 임직원 그룹", company: "한빛에너지", members: 180 },
];

export type Employee = {
  name: string;
  dept: string;
  joined: boolean;
  squat: number;
  bridge: number;
  crunch: number;
  plankSec: number;
  gender: "men" | "women";
};

export const DEPARTMENTS = [
  "경영지원팀",
  "마케팅팀",
  "연구개발1팀",
  "연구개발2팀",
  "영업1팀",
  "영업2팀",
  "고객지원팀",
  "생산관리팀",
];

export const EMPLOYEES: Employee[] = [
  { name: "김민준", dept: "경영지원팀", joined: true, squat: 92, bridge: 100, crunch: 47, plankSec: 500, gender: "men" },
  { name: "이서연", dept: "마케팅팀", joined: true, squat: 150, bridge: 100, crunch: 120, plankSec: 900, gender: "women" },
  { name: "박도현", dept: "연구개발1팀", joined: true, squat: 138, bridge: 84, crunch: 96, plankSec: 720, gender: "men" },
  { name: "최지우", dept: "고객지원팀", joined: true, squat: 61, bridge: 45, crunch: 38, plankSec: 260, gender: "women" },
  { name: "정하윤", dept: "영업1팀", joined: false, squat: 0, bridge: 0, crunch: 0, plankSec: 0, gender: "women" },
  { name: "강시우", dept: "생산관리팀", joined: true, squat: 121, bridge: 96, crunch: 88, plankSec: 640, gender: "men" },
  { name: "윤채원", dept: "연구개발2팀", joined: true, squat: 84, bridge: 72, crunch: 60, plankSec: 430, gender: "women" },
  { name: "임준서", dept: "마케팅팀", joined: true, squat: 147, bridge: 100, crunch: 112, plankSec: 880, gender: "men" },
  { name: "한소율", dept: "경영지원팀", joined: true, squat: 33, bridge: 28, crunch: 19, plankSec: 150, gender: "women" },
  { name: "오태윤", dept: "영업2팀", joined: false, squat: 0, bridge: 0, crunch: 0, plankSec: 0, gender: "men" },
  { name: "서예린", dept: "고객지원팀", joined: true, squat: 110, bridge: 78, crunch: 94, plankSec: 610, gender: "women" },
  { name: "배건우", dept: "연구개발1팀", joined: true, squat: 76, bridge: 60, crunch: 51, plankSec: 380, gender: "men" },
  { name: "신다은", dept: "영업1팀", joined: true, squat: 129, bridge: 92, crunch: 105, plankSec: 760, gender: "women" },
  { name: "조현우", dept: "생산관리팀", joined: true, squat: 48, bridge: 36, crunch: 30, plankSec: 210, gender: "men" },
  { name: "문지호", dept: "연구개발2팀", joined: false, squat: 0, bridge: 0, crunch: 0, plankSec: 0, gender: "men" },
  { name: "황수아", dept: "마케팅팀", joined: true, squat: 143, bridge: 100, crunch: 118, plankSec: 840, gender: "women" },
  { name: "권민재", dept: "영업2팀", joined: true, squat: 95, bridge: 70, crunch: 66, plankSec: 470, gender: "men" },
  { name: "노가은", dept: "경영지원팀", joined: true, squat: 118, bridge: 88, crunch: 82, plankSec: 590, gender: "women" },
  { name: "장우진", dept: "고객지원팀", joined: true, squat: 27, bridge: 22, crunch: 14, plankSec: 120, gender: "men" },
  { name: "유하진", dept: "연구개발1팀", joined: true, squat: 134, bridge: 95, crunch: 100, plankSec: 700, gender: "women" },
];

export const WEEKLY_TARGETS = { squat: 150, bridge: 100, crunch: 120, plank: 900 };

export function achievementRate(e: Employee): number {
  if (!e.joined) return 0;
  const parts = [
    Math.min(1, e.squat / WEEKLY_TARGETS.squat),
    Math.min(1, e.bridge / WEEKLY_TARGETS.bridge),
    Math.min(1, e.crunch / WEEKLY_TARGETS.crunch),
    Math.min(1, e.plankSec / WEEKLY_TARGETS.plank),
  ];
  return Math.round((parts.reduce((a, b) => a + b, 0) / 4) * 100);
}

export type DeptStat = { dept: string; total: number; joined: number };

export const DEPT_STATS: DeptStat[] = [
  { dept: "경영지원팀", total: 84, joined: 68 },
  { dept: "마케팅팀", total: 96, joined: 81 },
  { dept: "연구개발1팀", total: 132, joined: 94 },
  { dept: "연구개발2팀", total: 118, joined: 77 },
  { dept: "영업1팀", total: 104, joined: 71 },
  { dept: "영업2팀", total: 88, joined: 52 },
  { dept: "고객지원팀", total: 46, joined: 38 },
  { dept: "생산관리팀", total: 32, joined: 24 },
];

export type WeekStat = { week: string; joined: number; rate: number };

export const WEEK_STATS: WeekStat[] = [
  { week: "1주차", joined: 505, rate: 41 },
  { week: "2주차", joined: 548, rate: 57 },
  { week: "3주차", joined: 512, rate: 65 },
  { week: "4주차", joined: 476, rate: 62 },
];

export type InviteCode = {
  code: string;
  group: string;
  validFrom: string;
  validTo: string;
  used: number;
  quota: number;
  status: "active" | "expired" | "scheduled";
};

export const INVITE_CODES: InviteCode[] = [
  { code: "HN2601", group: "현대헬스케어 임직원 그룹", validFrom: "2026.09.01", validTo: "2026.09.28", used: 612, quota: 700, status: "active" },
  { code: "HN2602", group: "현대헬스케어 임직원 그룹 (2차)", validFrom: "2026.10.05", validTo: "2026.11.29", used: 0, quota: 700, status: "scheduled" },
  { code: "DS1180", group: "대성물산 임직원 그룹", validFrom: "2026.08.10", validTo: "2026.09.20", used: 187, quota: 240, status: "active" },
  { code: "HB0930", group: "한빛에너지 임직원 그룹", validFrom: "2026.07.01", validTo: "2026.08.28", used: 164, quota: 180, status: "expired" },
];

const AVATAR_POOL = 90;

export function avatarUrl(name: string, gender: "men" | "women"): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 9973;
  return `https://randomuser.me/api/portraits/${gender}/${h % AVATAR_POOL}.jpg`;
}

export function avatarFallback(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 17 + name.charCodeAt(i)) % 997;
  return `https://picsum.photos/seed/${h}/64/64`;
}
