import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/demo/store";
import { PhoneFrame } from "@/components/demo/phone-frame";

export const metadata: Metadata = {
  title: "핏핏 · 사이즈·핏 추천 위젯 데모",
  description:
    "쇼핑몰 상품페이지에 붙는 임베드 위젯 — 신체정보로 룰기반 핏스코어를 계산해 딱 맞는 사이즈를 추천하는 데모.",
};

export const viewport: Viewport = {
  themeColor: "#4F46E5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <DemoProvider>
          <PhoneFrame>{children}</PhoneFrame>
        </DemoProvider>
      </body>
    </html>
  );
}
