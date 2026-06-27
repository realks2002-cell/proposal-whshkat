import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B2B 센서 데이터 REST API + 관리자 웹 구축 · 제안서",
  description:
    "차량 센서 데이터를 B2B 고객사에 안전하게 전달하고, 운영자가 고객사·API Key를 직접 통제하며 모든 접근을 추적·재시도하는 SOC 대비 데이터 제공 인프라를 AWS 위에 구축합니다. Node.js(NestJS)·React(Next.js)·MySQL·AWS 기반 구축 제안서.",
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
