"use client";

import { createContext, useContext, useMemo, useState, useCallback } from "react";
import { CORPS, PERIODS, CURRENT, UNCLOSED, type CloseState } from "./data";

export type Lang = "ko" | "en" | "zh";

export const T: Record<Lang, Record<string, string>> = {
  ko: {
    app: "고정자산·연결결산", org: "본사 재무회계팀",
    grpAsset: "자산 관리", grpClose: "결산", grpAdmin: "기준정보",
    dashboard: "대시보드", assets: "자산 등록·조회", upload: "엑셀 일괄 업로드",
    policy: "회계정책 마스터", close: "월별 마감", cfs: "연결결산 (CFS)", migration: "데이터 이관 대사",
    period: "기간", user: "김재무 · 본사 관리자",
    entity: "법인 및 결산기수", scope: "연결 총괄", mainMenu: "로컬 메인 메뉴",
    serverOk: "통합서버 정상", roleAdmin: "최고관리자", closeFix: "본결산 (확정)",
  },
  en: {
    app: "Fixed Assets · CFS", org: "HQ Finance & Accounting",
    grpAsset: "Assets", grpClose: "Closing", grpAdmin: "Master Data",
    dashboard: "Dashboard", assets: "Asset Register", upload: "Bulk Upload",
    policy: "Accounting Policy", close: "Monthly Close", cfs: "Consolidation (CFS)", migration: "Migration Reconciliation",
    period: "Period", user: "J. Kim · HQ Admin",
    entity: "Entity & Fiscal Period", scope: "Global Consolidated", mainMenu: "Main Menu",
    serverOk: "Server Normal", roleAdmin: "Super Admin", closeFix: "Final Close",
  },
  zh: {
    app: "固定资产·合并结算", org: "总部财务会计部",
    grpAsset: "资产管理", grpClose: "结算", grpAdmin: "基础信息",
    dashboard: "仪表板", assets: "资产登记·查询", upload: "Excel 批量上传",
    policy: "会计政策主数据", close: "月度关账", cfs: "合并结算 (CFS)", migration: "数据迁移对账",
    period: "期间", user: "金财务 · 总部管理员",
    entity: "法人及结算期", scope: "合并总括", mainMenu: "主菜单",
    serverOk: "服务器正常", roleAdmin: "超级管理员", closeFix: "正式结算",
  },
};

type CloseMap = Record<string, Record<string, CloseState>>; // corp -> period -> state

function initialClose(): CloseMap {
  const m: CloseMap = {};
  for (const c of CORPS) {
    m[c.code] = {};
    for (const p of PERIODS) {
      const isLast = p === CURRENT;
      m[c.code][p] = isLast && UNCLOSED.includes(c.code) ? "open" : "closed";
    }
  }
  return m;
}

export type LogRow = { at: string; corp: string; period: string; action: string; by: string; reason?: string };

type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string;
  period: string; setPeriod: (p: string) => void;
  closeMap: CloseMap; setClose: (corp: string, period: string, s: CloseState) => void;
  reopen: (corp: string, period: string, reason: string) => void;
  logs: LogRow[];
  toast: string | null; notify: (m: string) => void;
  uploaded: string[]; markUploaded: (corp: string) => void;
  migApproved: boolean; approveMig: () => void;
};

const C = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ko");
  const [period, setPeriod] = useState(CURRENT);
  const [closeMap, setCloseMap] = useState<CloseMap>(initialClose);
  const [logs, setLogs] = useState<LogRow[]>([
    { at: "2026-07-02 14:21", corp: "CN-01", period: "2026-05", action: "마감", by: "이상해 · 상해법인" },
    { at: "2026-07-02 11:08", corp: "US-01", period: "2026-06", action: "마감", by: "박미주 · 미국법인" },
    { at: "2026-07-01 17:44", corp: "TW-01", period: "2026-06", action: "마감", by: "陳雅婷 · 대만법인" },
  ]);
  const [toast, setToast] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [migApproved, setMig] = useState(false);

  const notify = useCallback((m: string) => { setToast(m); setTimeout(() => setToast(null), 2600); }, []);

  const setClose = useCallback((corp: string, p: string, s: CloseState) => {
    setCloseMap((m) => ({ ...m, [corp]: { ...m[corp], [p]: s } }));
    setLogs((l) => [{ at: "2026-07-03 09:15", corp, period: p, action: s === "closed" ? "마감" : "재계산 대기", by: "김재무 · 본사 관리자" }, ...l]);
  }, []);

  const reopen = useCallback((corp: string, p: string, reason: string) => {
    setCloseMap((m) => {
      const next = { ...m[corp], [p]: "open" as CloseState };
      // 재오픈 시 이후 월은 재계산 대기
      for (const q of PERIODS) if (q > p && next[q] === "closed") next[q] = "pending";
      return { ...m, [corp]: next };
    });
    setLogs((l) => [{ at: "2026-07-03 09:22", corp, period: p, action: "마감 재오픈", by: "김재무 · 본사 관리자", reason }, ...l]);
  }, []);

  const t = useCallback((k: string) => T[lang][k] ?? k, [lang]);

  const value = useMemo<Ctx>(() => ({
    lang, setLang, t, period, setPeriod, closeMap, setClose, reopen, logs, toast, notify,
    uploaded, markUploaded: (c: string) => setUploaded((u) => (u.includes(c) ? u : [...u, c])),
    migApproved, approveMig: () => setMig(true),
  }), [lang, t, period, closeMap, setClose, reopen, logs, toast, notify, uploaded, migApproved]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useDemo() {
  const v = useContext(C);
  if (!v) throw new Error("useDemo outside provider");
  return v;
}
