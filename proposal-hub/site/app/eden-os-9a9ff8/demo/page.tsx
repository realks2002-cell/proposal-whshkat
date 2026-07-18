import DemoApp from "@/components/demo-eden/demo-app";

export const metadata = {
  title: "동작 데모 | EDEN OS 철강 통합 운영 시스템",
  description:
    "로그인·DB 없이 클릭으로 동작하는 샘플 데모. 견적 원가 자동산출 → BH Cutting Plan 네스팅 최적화 → 발주·생산·품질(QMS)·자금 → 경영 대시보드가 실시간 연동되는 철강 운영 흐름을 시연합니다.",
};

export default function DemoPage() {
  return <DemoApp />;
}
