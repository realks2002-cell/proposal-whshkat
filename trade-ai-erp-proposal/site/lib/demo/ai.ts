// 자연어 ERP 검색 — 데모용 룰베이스 목업 (실제 구축 시 OpenAI function-calling + 임베딩으로 대체)
import { type DemoState, quoteTotal, poTotal, daysUntil } from "./data";

export interface SearchHit {
  kind: "quote" | "order" | "shipment" | "claim" | "project" | "mail";
  title: string;
  subtitle: string;
  meta: string;
  href: string;
}

export interface SearchResult {
  interpretation: string; // AI가 이해한 의도(데모 설명)
  hits: SearchHit[];
}

const has = (q: string, ...kw: string[]) => kw.some((k) => q.includes(k));

export function naturalSearch(state: DemoState, raw: string): SearchResult {
  const q = raw.trim().toLowerCase();
  if (!q) return { interpretation: "검색어를 입력하세요.", hits: [] };

  const hits: SearchHit[] = [];
  const filters: string[] = [];

  // 의도 신호 추출
  const wantQuote = has(q, "견적", "quote", "qt");
  const wantOrder = has(q, "발주", "po", "order", "주문");
  const wantShip = has(q, "선적", "shipment", "선박", "ship", "b/l", "bl");
  const wantClaim = has(q, "클레임", "claim", "불량", "반품");
  const wantMail = has(q, "메일", "mail", "이메일");
  const delayed = has(q, "지연", "임박", "delay", "늦", "납기");
  const japan = has(q, "일본", "japan", "ja", "엔");
  const usa = has(q, "미국", "usa", "us", "달러");
  const china = has(q, "중국", "china", "상해", "上海");
  const pending = has(q, "미회신", "회신", "pending", "대기");
  const accepted = has(q, "수주", "성사", "accepted", "확정");

  const custMatch = (cid?: string) => {
    const c = state.customers.find((x) => x.id === cid);
    if (!c) return false;
    if (japan && c.country === "일본") return true;
    if (usa && c.country === "미국") return true;
    if (china && c.country === "중국") return true;
    return false;
  };
  const anyCountry = japan || usa || china;

  if (japan) filters.push("거래처 국가=일본");
  if (usa) filters.push("거래처 국가=미국");
  if (china) filters.push("거래처 국가=중국");
  if (delayed) filters.push("납기 임박/지연");
  if (accepted) filters.push("상태=수주확정");
  if (pending) filters.push("상태=미회신");

  const includeAll = !wantQuote && !wantOrder && !wantShip && !wantClaim && !wantMail;

  if (wantQuote || includeAll) {
    state.quotes.forEach((qt) => {
      if (anyCountry && !custMatch(qt.customerId)) return;
      if (accepted && qt.status !== "accepted") return;
      const proj = state.projects.find((p) => p.id === qt.projectId);
      hits.push({
        kind: "quote", title: `${qt.no} · ${proj?.name ?? ""}`,
        subtitle: `${qt.items.length}개 품목 · ${qt.currency} ${quoteTotal(qt).toLocaleString()}`,
        meta: qt.status, href: "/demo/quotes",
      });
    });
  }

  if (wantOrder || includeAll) {
    state.orders.forEach((o) => {
      const proj = state.projects.find((p) => p.id === o.projectId);
      if (anyCountry && !custMatch(proj?.customerId)) return;
      if (delayed) {
        const soon = daysUntil(o.dueDate) <= 10; // 10일 내 또는 지연
        if (!soon || o.status === "done") return;
      }
      hits.push({
        kind: "order", title: `${o.no} · ${proj?.name ?? ""}`,
        subtitle: `납기 ${o.dueDate} · ${o.currency} ${poTotal(o).toLocaleString()}`,
        meta: o.status, href: "/demo/orders",
      });
    });
  }

  if (wantShip || includeAll) {
    state.shipments.forEach((s) => {
      const proj = state.projects.find((p) => p.id === s.projectId);
      if (anyCountry && !custMatch(proj?.customerId)) return;
      hits.push({
        kind: "shipment", title: `${s.no} · ${s.vessel}`,
        subtitle: `${s.portLoad} → ${s.portDest} · ETD ${s.etd}`,
        meta: s.status, href: "/demo/shipments",
      });
    });
  }

  if (wantClaim || includeAll) {
    state.claims.forEach((c) => {
      const proj = state.projects.find((p) => p.id === c.projectId);
      if (anyCountry && !custMatch(proj?.customerId)) return;
      hits.push({
        kind: "claim", title: `${c.no} · ${c.type}`,
        subtitle: c.description, meta: c.status, href: "/demo/mail",
      });
    });
  }

  if (wantMail || pending) {
    state.mails.forEach((m) => {
      if (anyCountry && !custMatch(m.customerId)) return;
      if (pending && m.status !== "pending") return;
      hits.push({
        kind: "mail", title: `${m.subject}`,
        subtitle: `${m.fromName} · ${m.aiSummaryKo}`, meta: m.status, href: "/demo/mail",
      });
    });
  }

  const interpretation =
    filters.length > 0
      ? `의도 분석: ${filters.join(", ")} 조건으로 ${hits.length}건을 찾았습니다.`
      : `"${raw}" 관련 ${hits.length}건을 ERP 전체에서 찾았습니다.`;

  return { interpretation, hits };
}

// AI 자동 견적 초안 생성 시 메모(데모 설명)
export const AI_QUOTE_MEMO = "AI 자동 생성 초안 — 수신 메일에서 품목·수량·인코텀즈를 추출해 직전 단가를 적용했습니다. 검토 후 발송하세요.";
