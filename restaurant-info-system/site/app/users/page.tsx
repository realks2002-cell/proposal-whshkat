import { UserPlus, ShieldCheck, MoreHorizontal } from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Button, Card } from "@/components/ui";
import { USERS } from "@/lib/data";

const roleTone: Record<string, string> = {
  관리자: "bg-[#273f4f] text-white ring-[#273f4f]",
  에디터: "bg-[#447d9b]/10 text-[#366379] ring-[#447d9b]/25",
  리서처: "bg-[#f5f5f5] text-[#6b7280] ring-[#d7d7d7]",
  뷰어: "bg-[#f5f5f5] text-[#9ca3af] ring-[#d7d7d7]",
};

export default function UsersPage() {
  return (
    <AdminShell>
      <Topbar title="사용자 · 권한 관리" desc="허가된 계정만 접근 — 역할별 권한 차등" />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-[5px] border border-[#d7d7d7] bg-white px-3 py-2 text-[12px] text-[#6b7280]">
            <ShieldCheck className="h-4 w-4 text-[#447d9b]" />
            폐쇄형 — 가입 없이 관리자가 계정을 직접 발급합니다
          </div>
          <Button size="md">
            <UserPlus className="h-4 w-4" />
            계정 발급
          </Button>
        </div>

        <Card className="overflow-hidden">
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="border-b border-[#d7d7d7] bg-[#f5f5f5] text-left text-[11px] text-[#6b7280]">
                <th className="px-4 py-2.5 font-medium">이름</th>
                <th className="px-3 py-2.5 font-medium">계정(ID)</th>
                <th className="px-3 py-2.5 font-medium">역할</th>
                <th className="px-3 py-2.5 font-medium">권한</th>
                <th className="px-3 py-2.5 font-medium">소속</th>
                <th className="px-3 py-2.5 font-medium">상태</th>
                <th className="px-3 py-2.5 font-medium">최근 접속</th>
                <th className="px-3 py-2.5 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d7d7d7]">
              {USERS.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-[#f5f5f5]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#447d9b] text-[11px] font-semibold text-white">
                        {u.name[0]}
                      </div>
                      <span className="text-[13px] font-medium text-[#091413]">
                        {u.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px] text-[#6b7280]">
                    {u.account}
                  </td>
                  <td className="px-3 py-3">
                    <Badge className={`ring-1 ring-inset ${roleTone[u.role]}`}>
                      {u.role}
                    </Badge>
                  </td>
                  <td className="px-3 py-3 text-[12px] text-[#091413]">{u.perm}</td>
                  <td className="px-3 py-3 text-[12px] text-[#6b7280]">{u.dept}</td>
                  <td className="px-3 py-3">
                    {u.status === "활성" ? (
                      <span className="inline-flex items-center gap-1 text-[12px] text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        활성
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#9ca3af]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d7d7d7]" />
                        비활성
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 tabular-nums text-[11px] text-[#6b7280]">
                    {u.last}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[#6b7280] hover:bg-[#d7d7d7]">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <p className="text-[12px] text-[#9ca3af]">
          역할: 관리자(전체) · 에디터(조회·등록·수정) · 리서처(조회·등록) · 뷰어(조회). 모든
          접속·작업은 로그로 자동 기록됩니다.
        </p>
      </div>
    </AdminShell>
  );
}
