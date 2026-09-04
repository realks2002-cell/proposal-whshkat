// FORMFACTORY 백엔드 과업 맞춤 목업 — 순수 백엔드(REST API/DB/S3)라 UI 화면 대신
// ① REST API 명세(Swagger 스타일) ② 데이터 흐름 아키텍처를 시각화. (디자인 토큰만 사용)
import { Server, Database, HardDrive, Globe, ShieldCheck, ArrowRight } from "lucide-react";

const METHODS = [
  { m: "GET", c: "text-accent bg-accent/12", p: "/api/orders", d: "서면 설계 주문 목록 조회" },
  { m: "POST", c: "text-primary bg-primary/12", p: "/api/orders", d: "신규 주문 생성 (트랜잭션)" },
  { m: "PUT", c: "text-[#d43e76] bg-[#d43e76]/12", p: "/api/orders/:id", d: "주문 상태 변경 (행 락)" },
  { m: "POST", c: "text-primary bg-primary/12", p: "/api/uploads/presign", d: "2GB S3 Presigned URL 발급" },
  { m: "GET", c: "text-accent bg-accent/12", p: "/api/admin/dashboard", d: "관리자 10탭 집계" },
];

function FlowNode({ icon: Icon, label, sub }: { icon: React.ElementType; label: string; sub: string }) {
  return (
    <div className="flex-1 min-w-[92px] rounded-[5px] border border-line bg-surface px-3 py-3 text-center">
      <span className="mx-auto grid h-9 w-9 place-items-center rounded-[5px] bg-soft text-accent"><Icon className="h-5 w-5" /></span>
      <p className="mt-2 text-[13px] font-bold text-ink leading-tight">{label}</p>
      <p className="text-[11px] text-muted leading-tight">{sub}</p>
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="w-full overflow-hidden rounded-[8px] border border-line bg-surface">
      {/* 헤더 바 */}
      <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="ml-1.5 rounded-[5px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">FORMFACTORY REST API · Swagger</span>
      </div>

      <div className="grid lg:grid-cols-2">
        {/* API 명세 패널 */}
        <div className="border-b lg:border-b-0 lg:border-r border-line p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-accent">Endpoints · 25개 中 발췌</p>
          <div className="space-y-1.5">
            {METHODS.map((e) => (
              <div key={e.m + e.p} className="flex items-center gap-2.5 rounded-[5px] border border-line bg-bg px-2.5 py-2">
                <span className={`shrink-0 rounded-[4px] px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${e.c}`}>{e.m}</span>
                <code className="shrink-0 text-[12px] font-semibold text-ink">{e.p}</code>
                <span className="ml-auto truncate text-[11px] text-muted">{e.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 아키텍처 흐름 패널 */}
        <div className="p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-accent">Data Flow</p>
          <div className="flex items-stretch gap-1.5">
            <FlowNode icon={Globe} label="브라우저" sub="완성 프론트 fetch()" />
            <span className="grid place-items-center text-line"><ArrowRight className="h-4 w-4" /></span>
            <FlowNode icon={Server} label="REST API" sub="Node · Express" />
          </div>
          <div className="my-2 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" /> JWT · Rate Limit · 검증
          </div>
          <div className="flex items-stretch gap-1.5">
            <FlowNode icon={Database} label="PostgreSQL" sub="RDS · 트랜잭션" />
            <FlowNode icon={HardDrive} label="AWS S3" sub="2GB 다이렉트" />
          </div>
        </div>
      </div>
    </div>
  );
}
