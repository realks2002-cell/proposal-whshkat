import Link from "next/link";
import { Star, Users, Lock } from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Card } from "@/components/ui";
import { INFO, importanceTone, statusTone } from "@/lib/data";

export default function FavoritesPage() {
  const favs = INFO.filter((i) => i.favorite);
  return (
    <AdminShell>
      <Topbar title="즐겨찾기" desc="개인 · 공용 즐겨찾기를 분리해 관리합니다" />
      <div className="mx-auto w-full max-w-7xl space-y-5 p-6">
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#447d9b] px-3 py-2 text-[13px] font-medium text-white">
            <Lock className="h-3.5 w-3.5" /> 내 즐겨찾기
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#d7d7d7] bg-white px-3 py-2 text-[13px] font-medium text-[#091413] hover:bg-[#f5f5f5]">
            <Users className="h-3.5 w-3.5" /> 공용 즐겨찾기
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {favs.map((i) => (
            <Link key={i.id} href={`/info/${i.id}`}>
              <Card className="h-full p-4 transition-colors hover:bg-[#f5f5f5]">
                <div className="flex items-start gap-2">
                  <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#fe7743] text-[#fe7743]" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-medium leading-snug text-[#091413]">
                      {i.title}
                    </div>
                    <div className="mt-1 text-[12px] text-[#6b7280]">
                      {i.store} · {i.region}
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      <Badge className={importanceTone[i.importance]}>
                        {i.importance}
                      </Badge>
                      <Badge className={statusTone[i.status]}>{i.status}</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
