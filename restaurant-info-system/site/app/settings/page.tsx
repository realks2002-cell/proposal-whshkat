import { Plus, GripVertical, Pencil } from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Button, Card } from "@/components/ui";

const GROUPS = [
  {
    title: "카테고리",
    desc: "정보 분류 기준",
    items: ["협업 후보", "리스크 모니터링", "콘텐츠 협업", "지역 확장", "기획 발굴"],
  },
  {
    title: "중요도",
    desc: "처리 우선순위",
    items: ["긴급", "중요", "일반"],
  },
  {
    title: "처리 상태",
    desc: "업무 진행 단계",
    items: ["확인전", "확인중", "완료", "보류"],
  },
  {
    title: "출처 유형",
    desc: "정보 신뢰 기준",
    items: ["공식자료", "언론보도", "커뮤니티", "블로그", "직접등록"],
  },
  {
    title: "검증 상태",
    desc: "사실 확인 단계",
    items: ["검증완료", "확인필요", "미확인"],
  },
];

export default function SettingsPage() {
  return (
    <AdminShell>
      <Topbar title="분류 · 상태 설정" desc="관리자가 직접 분류·상태 값을 추가·수정합니다" />
      <div className="mx-auto w-full max-w-5xl space-y-4 p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GROUPS.map((g) => (
            <Card key={g.title} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#091413]">{g.title}</h3>
                  <p className="text-[11px] text-[#9ca3af]">{g.desc}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Plus className="h-3.5 w-3.5" />
                  추가
                </Button>
              </div>
              <div className="mt-3 space-y-1.5">
                {g.items.map((it) => (
                  <div
                    key={it}
                    className="flex items-center gap-2 rounded-[5px] border border-[#d7d7d7] px-2.5 py-2 text-[13px] text-[#091413] hover:bg-[#f5f5f5]"
                  >
                    <GripVertical className="h-3.5 w-3.5 text-[#d7d7d7]" />
                    <span className="flex-1">{it}</span>
                    <button className="text-[#9ca3af] hover:text-[#447d9b]">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
