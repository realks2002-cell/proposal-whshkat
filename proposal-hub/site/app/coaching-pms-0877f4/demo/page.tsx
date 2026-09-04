import DemoApp from "@/components/demo-coaching/demo-app";

export const metadata = {
  title: "동작 데모 | B2B 코칭 관리 플랫폼",
  description:
    "로그인·DB 없이 클릭으로 동작하는 샘플 데모. 피코치 체크인 → 코치 피드백 → 관리자 대시보드 집계가 실시간으로 연동되는 코칭 관리 루프를 시연합니다.",
};

export default function DemoPage() {
  return <DemoApp />;
}
