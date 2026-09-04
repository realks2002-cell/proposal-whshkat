export const won = (n: number) => `${n < 0 ? "-" : ""}${Math.abs(n).toLocaleString("ko-KR")}원`;

export const mmss = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

export const TODAY = new Date("2026-08-31T09:00:00");

export function addDays(base: Date, n: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
}

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
export const weekday = (d: Date) => WEEK[d.getDay()];

export const korDate = (isoStr: string) => {
  const [y, m, d] = isoStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return `${m}월 ${d}일 (${WEEK[dt.getDay()]})`;
};

export const SLOT_TIMES = [
  "10:00", "10:30", "11:00", "11:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
];

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function slotTaken(doctorId: string, date: string, time: string) {
  return hash(`${doctorId}|${date}|${time}`) % 100 < 38;
}

export const uid = (p: string) => `${p}${Math.random().toString(36).slice(2, 8)}`;
