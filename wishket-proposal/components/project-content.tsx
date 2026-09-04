import { Fragment } from "react";
import { type Shot } from "@/lib/projects";

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((s, i) =>
        s.length > 4 && s.startsWith("**") && s.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">{s.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{s}</Fragment>
        ),
      )}
    </>
  );
}

const SECTION = /^(프로젝트 배경|프로젝트 상세|프로젝트 목표|프로젝트 성과|프로젝트 소개|주안점|핵심 기능)$/;

export function ProjectContent({ content, images = [] }: { content: string; images?: Shot[] }) {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
  let imgIdx = 0;

  const Header = ({ label, first }: { label: string; first: boolean }) => (
    <h3 className={`mb-3 flex items-center gap-2.5 text-[16px] font-bold tracking-tight text-ink ${first ? "" : "!mt-9"}`}>
      <span className="h-4 w-1 rounded-full bg-accent" />
      {label}
    </h3>
  );

  return (
    <div className="space-y-1">
      {lines.map((t, i) => {
        const first = i === 0;

        // 이미지 마커: 위시켓 본문 순서대로 인라인 렌더
        if (t === "@@IMG@@") {
          const im = images[imgIdx++];
          if (!im) return null;
          return (
            <figure key={i} className="!mt-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt={im.caption || "화면"} loading="lazy" className="w-full border border-line" />
              {im.caption && (
                <figcaption className="mt-3 border-l-2 border-accent pl-3.5 text-[15px] leading-relaxed text-muted">
                  {im.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        // markdown heading: #, ##, ###
        if (/^#{1,4}\s/.test(t)) {
          return <Header key={i} label={t.replace(/^#+\s*/, "")} first={first} />;
        }
        // section header: ■ 프로젝트 배경, < 핵심 기능 >, "프로젝트 성과"
        if (/^[<■【▣]/.test(t) || SECTION.test(t)) {
          return <Header key={i} label={t.replace(/^[<■【▣\s]+|[>\s]+$/g, "")} first={first} />;
        }
        // numbered item: "1. 거래처별..."
        if (/^\d+\.\s/.test(t)) {
          return (
            <p key={i} className="!mt-6 text-[16px] font-semibold text-ink">
              <Inline text={t} />
            </p>
          );
        }
        // sub header: "1) 개발배경"
        if (/^\d+\)\s/.test(t)) {
          return (
            <p key={i} className="!mt-5 text-[15px] font-semibold text-accent-bright">
              <Inline text={t} />
            </p>
          );
        }
        // effect / arrow
        if (/^→|^-\s*→|효과\s*:/.test(t)) {
          return (
            <p key={i} className="!mt-2 rounded-lg border border-accent/20 bg-accent/[0.06] px-3.5 py-2 text-[14.5px] leading-relaxed text-accent-bright">
              <Inline text={t.replace(/^-\s*/, "")} />
            </p>
          );
        }
        // bullet: -, ·, •, ▶, ❍
        if (/^[-·•▶❍◦]\s/.test(t)) {
          return (
            <div key={i} className="flex gap-2.5 pl-1 text-[15px] leading-relaxed text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
              <span className="text-pretty"><Inline text={t.replace(/^[-·•▶❍◦]\s/, "")} /></span>
            </div>
          );
        }
        // paragraph
        return (
          <p key={i} className="text-pretty text-[15px] leading-relaxed text-muted">
            <Inline text={t} />
          </p>
        );
      })}
    </div>
  );
}
