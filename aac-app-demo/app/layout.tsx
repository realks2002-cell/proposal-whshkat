import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/demo/store";
import { PhoneFrame } from "@/components/demo/phone-frame";

export const metadata: Metadata = {
  title: "보이스카드 · AAC 의사소통 앱 데모",
  description:
    "그림 카드를 눌러 문장을 만들고, 기기 음성으로 대신 말해주는 보완대체의사소통(AAC) 앱 데모.",
};

export const viewport: Viewport = {
  themeColor: "#047857",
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
