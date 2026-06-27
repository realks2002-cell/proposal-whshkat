import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "맛집 정보 통합 관리 시스템 · 데모",
  description:
    "허가된 내부 인원이 한 곳에서 맛집 정보를 등록·검색·협업하는 폐쇄형 관리 시스템 데모 (1차 MVP)",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full">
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
