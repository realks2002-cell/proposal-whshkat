import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "강사-학생 1:1 매칭 추천 시스템 | 구축 제안서",
  description: "사람이 수작업으로 하던 강사-학생 배정을, 데이터 기반 콘텐츠 추천 엔진으로 전환하는 알고리즘·API 구축.",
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
