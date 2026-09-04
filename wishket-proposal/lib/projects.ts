import data from "./projects.json";

export interface Shot {
  src: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  workscope: string[];
  platforms: string[];
  fields: string[];
  period: string;
  rate: string;
  client: string;
  role: string;
  tech: string[];
  resultUrl: string;
  thumbnail: string;
  images: Shot[];
  content: string;
}

export const projects: Project[] = data as Project[];

/** "건설현장 관리 - GPS 출퇴근..." → { main, sub } */
export function splitTitle(title: string) {
  const cleaned = title.replace(/^\[[^\]]+\]\s*/, (m) => m); // keep tags
  const parts = cleaned.split(/\s[-—]\s/);
  return { main: parts[0].trim(), sub: parts.slice(1).join(" — ").trim() };
}

const TECH_FIX: Record<string, string> = {
  "verce": "Vercel", "vercce": "Vercel", "vercel": "Vercel",
  "next.js": "Next.js", "nextjs": "Next.js",
  "node.js": "Node.js", "nodejs": "Node.js",
  "react native": "React Native",
  "fcm": "FCM", "pg연동": "PG 연동", "pg사연동": "PG 연동",
  "openai": "OpenAI", "openai api": "OpenAI API",
  "google api": "Google API", "google maps api": "Google Maps API",
  "recharts": "Recharts", "rechart": "Recharts",
  "supabase": "Supabase", "postgresql": "PostgreSQL",
  "tailwindcss": "Tailwind CSS", "shadcn": "shadcn/ui", "shadcn/ui": "shadcn/ui",
  "typescript": "TypeScript", "javascript": "JavaScript",
  "mariadb": "MariaDB", "mysql": "MySQL", "aws": "AWS",
  "github action": "GitHub Actions", "webrtc": "WebRTC",
  "html": "HTML", "html5": "HTML5", "css": "CSS", "css/html": "HTML/CSS",
  "html css javascript/jquery": "HTML/CSS/jQuery", "expressjs": "Express",
  "express": "Express", "flutter": "Flutter", "firebase": "Firebase",
  "claude": "Claude", "canvas": "Canvas", "wordpress": "WordPress",
  "php": "PHP", "php7": "PHP", "asp": "ASP", "json": "JSON",
  "pdf": "pdf-lib", "database": "Database", "sql": "SQL", "json ": "JSON",
};

export function fixTech(t: string): string {
  const key = t.trim().toLowerCase();
  return TECH_FIX[key] || t.trim();
}

export function projectTech(p: Project): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of p.tech) {
    const f = fixTech(t);
    const k = f.toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push(f); }
  }
  return out;
}

/** 카드 대표 썸네일(위시켓 목록 썸네일 우선) */
export function cover(p: Project): string | null {
  return p.thumbnail || p.images[0]?.src || null;
}

/** 기사 요약(dek): 부제 우선, 없으면 본문 첫 설명 문장 */
export function dek(p: Project): string {
  const { sub } = splitTitle(p.title);
  if (sub) return sub;
  const lines = p.content.split("\n").map((l) => l.trim());
  const sentence = lines.find(
    (l) => l.length > 24 && !/^[<■【\d→-]/.test(l) && !/핵심 기능|프로젝트/.test(l),
  );
  if (sentence) return sentence.length > 130 ? sentence.slice(0, 128) + "…" : sentence;
  return p.fields.join(" · ");
}

/** 분야 → 대표 카테고리(필터용) */
export const CATEGORY_MAP: { key: string; label: string; match: (p: Project) => boolean }[] = [
  { key: "all", label: "전체", match: () => true },
  { key: "platform", label: "매칭·플랫폼", match: (p) => p.fields.some((f) => /매칭|플랫폼/.test(f)) },
  { key: "ai", label: "AI·자동화", match: (p) => p.fields.some((f) => /AI|GPT|챗봇|자동화|RPA|Gen/.test(f)) || p.tech.some((t) => /openai|claude|gpt/i.test(t)) },
  { key: "saas", label: "SaaS·솔루션", match: (p) => p.fields.some((f) => /SaaS|솔루션|키오스크|POS/.test(f)) },
  { key: "data", label: "데이터·관리", match: (p) => p.fields.some((f) => /데이터|BI|ERP|EIS|창고|재고|SCM/.test(f)) },
  { key: "web", label: "웹·홈페이지", match: (p) => p.fields.some((f) => /홈페이지|게시판|랜딩|퍼블리싱|워드프레스/.test(f)) },
];

export function categoryKeys(p: Project): string[] {
  return CATEGORY_MAP.filter((c) => c.key !== "all" && c.match(p)).map((c) => c.key);
}

export function siteStats() {
  const techSet = new Set<string>();
  const fieldSet = new Set<string>();
  let minY = 9999, maxY = 0;
  for (const p of projects) {
    projectTech(p).forEach((t) => techSet.add(t.toLowerCase()));
    p.fields.forEach((f) => fieldSet.add(f));
    const ys = [...p.period.matchAll(/(\d{4})\./g)].map((m) => +m[1]);
    ys.forEach((y) => { if (y < minY) minY = y; if (y > maxY) maxY = y; });
  }
  return {
    projects: projects.length,
    tech: techSet.size,
    fields: fieldSet.size,
    yearFrom: minY === 9999 ? 2025 : minY,
    yearTo: maxY || 2026,
  };
}

/** 외부 결과물 링크 라벨 */
export function resultLabel(url: string): string {
  if (!url) return "";
  if (/github\.com/.test(url)) return "GitHub";
  return "Live";
}
