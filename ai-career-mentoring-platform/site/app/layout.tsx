import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 기반 IT 커리어 진단 · 멘토링 매칭 플랫폼 구축 · 제안서",
  description:
    "5단계 자가진단을 Claude가 맞춤 IT 커리어 로드맵으로 풀어주고, 적합한 현업 멘토와의 1:1 화상 상담을 예약·결제·Zoom·정산까지 한 흐름으로 잇는 매칭 플랫폼. React 반응형 웹 · Flutter 앱 · Node.js/Express · PostgreSQL 기반 신규 구축 제안서.",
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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
