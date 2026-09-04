import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "로열티 정산 시스템 · 콘솔게임 유통사업부",
  description: "판매 채널 통합 매출 · 게임별 로열티 정산 · 정산 대상별 보고서",
};

export const viewport: Viewport = {
  themeColor: "#16325C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}  <Analytics />
      </body>
    </html>
  );
}
