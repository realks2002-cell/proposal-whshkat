import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "제안서 | 게임 로열티 정산·보고서 자동화 시스템",
  description: "채널별 로우 데이터 수집부터 게임별 로열티 산출, 보고서 출력까지 — 사내 정산 시스템 구축 제안서.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full">{children}  <Analytics />
      </body>
    </html>
  );
}
