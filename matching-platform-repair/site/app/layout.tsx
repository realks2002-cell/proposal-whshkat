import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "매칭 플랫폼 MVP 기능 수정·안정화 제안서",
  description: "헬퍼 등록·카테고리·관리자 매칭 실시간·거래완료/리뷰 4개 오류를 근본 원인부터 해결하고 전체 사이클을 정상화합니다.",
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
