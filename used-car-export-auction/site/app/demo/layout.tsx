import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "카엑스포트 | 중고차 수출 역경매",
  description: "소비자와 수출 바이어를 잇는 2단계 역경매 플랫폼.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
