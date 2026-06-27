"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Star,
  Paperclip,
  MessageSquare,
  SlidersHorizontal,
  Search,
  X,
} from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Button, Select } from "@/components/ui";
import { INFO, importanceTone, statusTone, verifyTone } from "@/lib/data";

const ALL = "전체";
const categories = [ALL, ...Array.from(new Set(INFO.map((i) => i.category)))];
const importances = [ALL, "긴급", "중요", "일반"];
const statuses = [ALL, "확인전", "확인중", "완료", "보류"];

export default function InfoListPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(ALL);
  const [imp, setImp] = useState(ALL);
  const [st, setSt] = useState(ALL);

  const filtered = useMemo(() => {
    return INFO.filter((i) => {
      const hay = (
        i.title +
        i.store +
        i.region +
        (i.person ?? "") +
        (i.phone ?? "") +
        i.keywords.join(" ")
      ).toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (cat !== ALL && i.category !== cat) return false;
      if (imp !== ALL && i.importance !== imp) return false;
      if (st !== ALL && i.status !== st) return false;
      return true;
    });
  }, [q, cat, imp, st]);

  const active = cat !== ALL || imp !== ALL || st !== ALL || q !== "";
  const reset = () => {
    setQ("");
    setCat(ALL);
    setImp(ALL);
    setSt(ALL);
  };

  return (
    <AdminShell>
      <Topbar title="정보 관리" desc="등록된 맛집 정보 통합 검색·필터" />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-6">
        {/* 검색·필터 바 */}
        <div className="rounded-[5px] border border-[#d7d7d7] bg-white p-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[240px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="제목·본문·업체·인물·연락처·키워드 통합 검색"
                className="h-10 w-full rounded-[5px] border border-[#d7d7d7] bg-white pl-9 pr-3 text-sm text-[#091413] outline-none focus-visible:ring-2 focus-visible:ring-[#447d9b]"
              />
            </div>
            <Select value={cat} onChange={(e) => setCat(e.target.value)}>
              {categories.map((c) => (
                <option key={c}>{c === ALL ? "카테고리 전체" : c}</option>
              ))}
            </Select>
            <Select value={imp} onChange={(e) => setImp(e.target.value)}>
              {importances.map((c) => (
                <option key={c}>{c === ALL ? "중요도 전체" : c}</option>
              ))}
            </Select>
            <Select value={st} onChange={(e) => setSt(e.target.value)}>
              {statuses.map((c) => (
                <option key={c}>{c === ALL ? "상태 전체" : c}</option>
              ))}
            </Select>
            <Button variant="outline" size="md">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              상세
            </Button>
            {active && (
              <Button variant="ghost" size="md" onClick={reset}>
                <X className="h-3.5 w-3.5" />
                초기화
              </Button>
            )}
          </div>
        </div>

        {/* 결과 헤더 */}
        <div className="flex items-center justify-between">
          <p className="text-[13px] text-[#6b7280]">
            총 <span className="font-semibold text-[#091413]">{filtered.length}</span>건
            {active && " (필터 적용됨)"}
          </p>
          <Link href="/info/new">
            <Button size="md">
              <Plus className="h-4 w-4" />
              정보 등록
            </Button>
          </Link>
        </div>

        {/* 테이블 */}
        <div className="overflow-hidden rounded-[5px] border border-[#d7d7d7] bg-white shadow-sm">
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="border-b border-[#d7d7d7] bg-[#f5f5f5] text-left text-[11px] text-[#6b7280]">
                <th className="px-4 py-2.5 font-medium">정보</th>
                <th className="px-3 py-2.5 font-medium">카테고리</th>
                <th className="px-3 py-2.5 font-medium">중요도</th>
                <th className="px-3 py-2.5 font-medium">상태</th>
                <th className="px-3 py-2.5 font-medium">검증</th>
                <th className="px-3 py-2.5 font-medium">담당</th>
                <th className="px-3 py-2.5 font-medium">등록일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d7d7d7]">
              {filtered.map((i) => (
                <tr
                  key={i.id}
                  className="group cursor-pointer transition-colors hover:bg-[#f5f5f5]"
                >
                  <td className="px-4 py-3">
                    <Link href={`/info/${i.id}`} className="block max-w-[420px]">
                      <div className="flex items-center gap-1.5">
                        {i.favorite && (
                          <Star className="h-3 w-3 shrink-0 fill-[#fe7743] text-[#fe7743]" />
                        )}
                        <span className="truncate text-[13px] font-medium text-[#091413] group-hover:text-[#366379]">
                          {i.title}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-[#6b7280]">
                        <span>{i.store}</span>
                        <span className="text-[#d7d7d7]">·</span>
                        <span>{i.region}</span>
                        {i.files > 0 && (
                          <span className="flex items-center gap-0.5">
                            <Paperclip className="h-3 w-3" />
                            {i.files}
                          </span>
                        )}
                        {i.comments > 0 && (
                          <span className="flex items-center gap-0.5">
                            <MessageSquare className="h-3 w-3" />
                            {i.comments}
                          </span>
                        )}
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-[12px] text-[#091413]">{i.category}</td>
                  <td className="px-3 py-3">
                    <Badge className={importanceTone[i.importance]}>{i.importance}</Badge>
                  </td>
                  <td className="px-3 py-3">
                    <Badge className={statusTone[i.status]}>{i.status}</Badge>
                  </td>
                  <td className="px-3 py-3">
                    <Badge className={verifyTone[i.verify]}>{i.verify}</Badge>
                  </td>
                  <td className="px-3 py-3 text-[12px] text-[#091413]">{i.owner}</td>
                  <td className="px-3 py-3 tabular-nums text-[11px] text-[#6b7280]">
                    {i.createdAt.split(" ")[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
              <Search className="h-8 w-8 text-[#d7d7d7]" />
              <p className="text-sm text-[#6b7280]">조건에 맞는 정보가 없습니다</p>
              <Button variant="outline" size="sm" onClick={reset}>
                필터 초기화
              </Button>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
