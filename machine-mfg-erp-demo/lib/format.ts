export const won = (n: number) => "₩" + Math.round(n).toLocaleString("ko-KR");
export const num = (n: number) => Math.round(n).toLocaleString("ko-KR");
export const ym = (d: string) => d.slice(0, 7);

export function orderTotals(lines: { qty: number; unitPrice: number }[], discount = 0) {
  const gross = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
  const supply = Math.max(0, gross - discount);
  const vat = Math.round(supply * 0.1);
  return { gross, discount, supply, vat, total: supply + vat };
}

export function downloadCSV(filename: string, rows: (string | number)[][]) {
  const body = rows
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
  const blob = new Blob(["﻿" + body], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function daysAgo(from: string, to: string) {
  return Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000);
}

export function addDays(date: string, n: number) {
  const d = new Date(date + "T00:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

const KD = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
const KU = ["", "십", "백", "천"];
const KB = ["", "만", "억", "조"];

export function koreanAmount(n: number): string {
  if (n === 0) return "영";
  let s = "";
  let block = 0;
  let rest = Math.floor(n);
  while (rest > 0) {
    const part = rest % 10000;
    if (part > 0) {
      let ps = "";
      let p = part;
      let d = 0;
      while (p > 0) {
        const digit = p % 10;
        if (digit > 0) ps = KD[digit] + KU[d] + ps;
        p = Math.floor(p / 10);
        d++;
      }
      s = ps + KB[block] + s;
    }
    rest = Math.floor(rest / 10000);
    block++;
  }
  return s;
}
