import { Boxes } from "lucide-react";

export const metadata = {
  title: "Proposal",
  description: "",
  robots: { index: false, follow: false },
};

// 루트는 목록을 노출하지 않는 중립 페이지 (고객 격리). 관리 대시보드는 비공개 콘솔 경로에 있음.
export default function Root() {
  return (
    <main className="grid min-h-svh place-items-center bg-bg text-ink">
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-[8px] bg-primary text-white"><Boxes className="h-6 w-6" /></span>
        <p className="text-lg font-semibold tracking-tight">제안서</p>
        <p className="max-w-sm text-sm text-muted leading-relaxed">
          받으신 전용 링크로 접속해 주세요. 링크가 없으시면 담당자에게 문의 바랍니다.
        </p>
      </div>
    </main>
  );
}
