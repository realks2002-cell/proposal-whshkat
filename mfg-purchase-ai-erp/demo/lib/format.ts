export const won = (n: number) => "₩" + Math.round(n).toLocaleString("ko-KR");

export const num = (n: number) => Math.round(n).toLocaleString("ko-KR");

export const eok = (n: number) => (n / 100000000).toFixed(2) + "억";

export const pct = (n: number, digits = 1) =>
  (n > 0 ? "+" : "") + n.toFixed(digits) + "%";
