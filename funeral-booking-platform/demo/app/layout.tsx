import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/demo/store";

export const metadata: Metadata = {
  title: "모심 · 장례식장 예약과 용품 견적",
  description: "전국 장례식장 빈소 현황을 확인하고 예약, 장례용품 견적, 모바일 부고장까지 한 곳에서.",
};

export const viewport: Viewport = {
  themeColor: "#243447",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
