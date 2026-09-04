import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "과외 관리 올인원 SaaS 제안서 | 멀티테넌트 · AI 리포트",
  description: "과외 브랜드 사이트 + 학생관리 + AI 리포트 자동화를 하나로. Next.js 15 · Supabase 멀티테넌트 SaaS 구축 제안서.",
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
