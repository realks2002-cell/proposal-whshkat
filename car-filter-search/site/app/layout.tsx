import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "수입차 차대번호·품번 매칭 필터 검색 웹사이트 구축 · 제안서",
  description:
    "정비소·대리점 회원이 차대번호(VIN) 앞자리 또는 순정·타사 품번을 입력하면 자사 필터 품번을 즉시 조회하는 B2B 반응형 검색 플랫폼 구축 제안서. Next.js + Supabase + 엑셀 임포트 기반.",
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
