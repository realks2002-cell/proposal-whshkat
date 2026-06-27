import { Archive, RotateCcw } from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Button, Card } from "@/components/ui";

const ARCHIVED = [
  { id: 980, title: "2025 연말 시즌 협업 후보 12곳 — 종료", store: "묶음 아카이브", date: "2026-01-08", by: "이서연" },
  { id: 942, title: "홍대 디저트 카페 '슈가힐' — 폐업 확인 후 보관", store: "슈가힐", date: "2025-12-20", by: "최민재" },
  { id: 915, title: "부산 해운대 팝업 협업 결과 리포트", store: "오션테라스", date: "2025-11-30", by: "박지훈" },
];

export default function ArchivePage() {
  return (
    <AdminShell>
      <Topbar title="보관함" desc="장기 보관용 아카이브 — 일반 정보와 분리 관리" />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-6">
        <div className="flex items-center gap-2 rounded-[5px] border border-[#d7d7d7] bg-white px-3 py-2 text-[12px] text-[#6b7280]">
          <Archive className="h-4 w-4 text-[#447d9b]" />
          보관 처리된 정보는 검색 기본 결과에서 제외되며, 필요 시 복원할 수 있습니다.
        </div>
        <Card className="divide-y divide-[#d7d7d7]">
          {ARCHIVED.map((a) => (
            <div
              key={a.id}
              className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#f5f5f5]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] bg-[#f5f5f5] text-[#9ca3af]">
                <Archive className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium text-[#091413]">
                  {a.title}
                </div>
                <div className="mt-0.5 text-[11px] text-[#6b7280]">
                  {a.store} · 보관 {a.date} · {a.by}
                </div>
              </div>
              <Badge className="bg-[#f5f5f5] text-[#6b7280] ring-[#d7d7d7]">보관됨</Badge>
              <Button variant="outline" size="sm">
                <RotateCcw className="h-3.5 w-3.5" />
                복원
              </Button>
            </div>
          ))}
        </Card>
      </div>
    </AdminShell>
  );
}
