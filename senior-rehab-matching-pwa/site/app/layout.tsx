import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "제안서 | 시니어 방문재활 매칭 PWA 고도화",
  description: "역경매를 계약금 결제 구조로 전환하는 방문재활 매칭 PWA 고도화 제안서. 90일 / 2,000만원.",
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
