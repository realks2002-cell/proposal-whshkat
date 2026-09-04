export const won = (n: number) => n.toLocaleString("ko-KR") + "원";
export const manwon = (n: number) => {
  if (n >= 10000) {
    const man = Math.floor(n / 10000);
    const rest = n % 10000;
    return rest === 0 ? `${man.toLocaleString("ko-KR")}만원` : `${man.toLocaleString("ko-KR")}만 ${rest.toLocaleString("ko-KR")}원`;
  }
  return won(n);
};

const DOW = ["일", "월", "화", "수", "목", "금", "토"];

export function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function nextDays(count: number, from = new Date()) {
  const base = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    return {
      key: dateKey(d),
      month: d.getMonth() + 1,
      day: d.getDate(),
      dow: DOW[d.getDay()],
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
      label: `${d.getMonth() + 1}월 ${d.getDate()}일`,
    };
  });
}

export function labelFromKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${m}월 ${d}일(${DOW[date.getDay()]})`;
}

export function addDaysKey(key: string, days: number) {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d + days);
  return dateKey(date);
}

export function orderNo() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `F${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}
