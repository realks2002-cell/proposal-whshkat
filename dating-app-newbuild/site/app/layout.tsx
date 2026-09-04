import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "소개팅 앱 신규 구축 제안서",
  description: "찍은 그 순간의 사진만 올라오는 인앱 카메라 전용 소개팅 앱 신규 구축 제안서 — React Native · PostgreSQL, 90일.",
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
