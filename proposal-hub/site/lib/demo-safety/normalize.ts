import type { Alias, Site } from "./data";

const NOISE = ["현장", "신축", "증설", "공사", "프로젝트", "pjt", "site", "주식회사", "㈜"];

export function normalizeKey(raw: string): string {
  let s = (raw ?? "").normalize("NFKC");
  s = s.replace(/[（(\[{][^)\]}）]*[)\]}）]/g, " ");
  s = s.replace(/[·・.,_\-–—/\\|#*'"`~]/g, " ");
  s = s.toLowerCase();
  for (const n of NOISE) s = s.split(n).join(" ");
  s = s.replace(/\s+/g, "");
  return s;
}

export type MatchKind = "일치" | "정규화됨" | "별칭" | "코드";

export type Resolved = {
  code: string;
  matchedBy: MatchKind;
  standardName: string;
};

export function resolveSite(raw: string, sites: Site[], aliases: Alias[]): Resolved | null {
  const input = (raw ?? "").trim();
  if (!input) return null;
  const key = normalizeKey(input);
  if (!key) return null;

  const byCode = sites.find((s) => s.code.toLowerCase() === input.toLowerCase());
  if (byCode) return { code: byCode.code, matchedBy: "코드", standardName: byCode.name };

  const exact = sites.find((s) => s.name === input);
  if (exact) return { code: exact.code, matchedBy: "일치", standardName: exact.name };

  const alias = aliases.find((a) => normalizeKey(a.raw) === key);
  if (alias) {
    const s = sites.find((x) => x.code === alias.code);
    if (s) return { code: s.code, matchedBy: "별칭", standardName: s.name };
  }

  const norm = sites.find((s) => normalizeKey(s.name) === key);
  if (norm) return { code: norm.code, matchedBy: "정규화됨", standardName: norm.name };

  return null;
}

export function siteName(code: string, sites: Site[]): string {
  return sites.find((s) => s.code === code)?.name ?? code;
}
