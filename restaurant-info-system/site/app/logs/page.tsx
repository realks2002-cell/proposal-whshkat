import {
  LogIn,
  FilePlus2,
  Pencil,
  Trash2,
  RotateCcw,
  Download,
} from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Card } from "@/components/ui";

const LOGS = [
  { icon: LogIn, who: "이서연", act: "로그인", target: "—", time: "2026-06-18 09:32", ip: "211.45.x.x", tone: "text-[#447d9b]" },
  { icon: FilePlus2, who: "이서연", act: "정보 등록", target: "#1041 리코타 가든", time: "2026-06-18 08:40", ip: "211.45.x.x", tone: "text-emerald-600" },
  { icon: Pencil, who: "박지훈", act: "상태 변경", target: "#1042 (확인전→확인중)", time: "2026-06-18 09:10", ip: "121.78.x.x", tone: "text-[#447d9b]" },
  { icon: Download, who: "한지우", act: "검색 결과 내보내기", target: "협업 후보 42건", time: "2026-06-17 17:20", ip: "58.120.x.x", tone: "text-[#6b7280]" },
  { icon: Trash2, who: "최민재", act: "정보 삭제", target: "#1029 (휴지통 이동)", time: "2026-06-17 15:02", ip: "121.78.x.x", tone: "text-red-600" },
  { icon: RotateCcw, who: "이서연", act: "삭제 복구", target: "#1029 복원", time: "2026-06-17 15:40", ip: "211.45.x.x", tone: "text-amber-600" },
  { icon: Pencil, who: "박지훈", act: "권한 변경", target: "한지우 (리서처→뷰어)", time: "2026-06-16 11:18", ip: "121.78.x.x", tone: "text-[#447d9b]" },
];

export default function LogsPage() {
  return (
    <AdminShell>
      <Topbar title="작업 로그" desc="접속·작업 이력 자동 기록 (감사 로그)" />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-6">
        <Card className="overflow-hidden">
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="border-b border-[#d7d7d7] bg-[#f5f5f5] text-left text-[11px] text-[#6b7280]">
                <th className="px-4 py-2.5 font-medium">작업</th>
                <th className="px-3 py-2.5 font-medium">사용자</th>
                <th className="px-3 py-2.5 font-medium">대상</th>
                <th className="px-3 py-2.5 font-medium">시각</th>
                <th className="px-3 py-2.5 font-medium">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d7d7d7]">
              {LOGS.map((l, idx) => {
                const Icon = l.icon;
                return (
                  <tr key={idx} className="transition-colors hover:bg-[#f5f5f5]">
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2 text-[13px] font-medium text-[#091413]">
                        <Icon className={`h-3.5 w-3.5 ${l.tone}`} />
                        {l.act}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[12px] text-[#091413]">{l.who}</td>
                    <td className="px-3 py-3 text-[12px] text-[#6b7280]">{l.target}</td>
                    <td className="px-3 py-3 tabular-nums text-[11px] text-[#6b7280]">
                      {l.time}
                    </td>
                    <td className="px-3 py-3 font-mono text-[11px] text-[#9ca3af]">
                      {l.ip}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      </div>
    </AdminShell>
  );
}
