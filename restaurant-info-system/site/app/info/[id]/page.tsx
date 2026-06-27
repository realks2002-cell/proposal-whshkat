import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Star,
  Pencil,
  Trash2,
  ExternalLink,
  Phone,
  MapPin,
  User,
  FileText,
  Image as ImageIcon,
  Send,
  Clock,
  UserCheck,
} from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Badge, Button, Card } from "@/components/ui";
import {
  INFO,
  COMMENTS,
  importanceTone,
  statusTone,
  verifyTone,
} from "@/lib/data";

export default async function InfoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = INFO.find((i) => i.id === Number(id));
  if (!item) notFound();

  const meta = [
    { icon: MapPin, label: "지역", value: item.region },
    { icon: User, label: "인물", value: item.person || "—" },
    { icon: Phone, label: "연락처", value: item.phone || "—" },
    { icon: UserCheck, label: "담당자", value: item.owner },
  ];

  return (
    <AdminShell>
      <Topbar title="정보 상세" desc={`#${item.id} · ${item.store}`} />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-6">
        {/* 상단 액션 */}
        <div className="flex items-center justify-between">
          <Link
            href="/info"
            className="flex items-center gap-1.5 text-[13px] text-[#6b7280] hover:text-[#091413]"
          >
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Star
                className={`h-3.5 w-3.5 ${
                  item.favorite ? "fill-[#fe7743] text-[#fe7743]" : ""
                }`}
              />
              즐겨찾기
            </Button>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              수정
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="h-3.5 w-3.5" />
              삭제
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 본문 */}
          <div className="space-y-4 lg:col-span-2">
            <Card className="p-5">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge className={importanceTone[item.importance]}>
                  {item.importance}
                </Badge>
                <Badge className={statusTone[item.status]}>{item.status}</Badge>
                <Badge className={verifyTone[item.verify]}>{item.verify}</Badge>
                <span className="text-[12px] text-[#6b7280]">· {item.category}</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#091413]">
                {item.title}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#091413]">
                {item.summary}
              </p>

              {item.sourceUrl && (
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-[5px] border border-[#d7d7d7] bg-[#f5f5f5] px-3 py-2 text-[12px] text-[#366379] hover:bg-[#eceaea]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  원문 출처 ({item.source}) — {item.sourceUrl}
                </a>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-full bg-[#f5f5f5] px-2.5 py-1 text-[12px] text-[#6b7280]"
                  >
                    #{k}
                  </span>
                ))}
              </div>
            </Card>

            {/* 첨부파일 */}
            <Card className="p-5">
              <h3 className="mb-3 text-sm font-semibold text-[#091413]">
                첨부파일 ({item.files})
              </h3>
              {item.files > 0 ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {Array.from({ length: item.files }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-[5px] border border-[#d7d7d7] px-3 py-2.5 text-[12px] hover:bg-[#f5f5f5]"
                    >
                      {idx % 2 === 0 ? (
                        <ImageIcon className="h-4 w-4 text-[#447d9b]" />
                      ) : (
                        <FileText className="h-4 w-4 text-[#447d9b]" />
                      )}
                      <span className="truncate text-[#091413]">
                        {idx % 2 === 0 ? `현장사진_${idx + 1}.jpg` : `자료_${idx + 1}.pdf`}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-[5px] bg-[#f5f5f5] px-3 py-6 text-center text-[12px] text-[#9ca3af]">
                  첨부된 파일이 없습니다
                </p>
              )}
            </Card>

            {/* 협업 */}
            <Card className="p-5">
              <h3 className="mb-4 text-sm font-semibold text-[#091413]">
                메모 · 댓글 · 처리 이력
              </h3>
              <div className="space-y-4">
                {COMMENTS.map((c) => (
                  <div key={c.id} className="flex gap-3">
                    {c.kind === "history" ? (
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f5f5] text-[#6b7280]">
                        <Clock className="h-3.5 w-3.5" />
                      </div>
                    ) : (
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#447d9b] text-[11px] font-semibold text-white">
                        {c.author[0]}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-[#091413]">
                          {c.author}
                        </span>
                        <span className="text-[10px] text-[#9ca3af]">{c.role}</span>
                        <span className="text-[10px] text-[#d7d7d7]">·</span>
                        <span className="text-[10px] text-[#9ca3af]">{c.time}</span>
                      </div>
                      <p
                        className={`mt-0.5 text-[13px] ${
                          c.kind === "history"
                            ? "italic text-[#6b7280]"
                            : "text-[#091413]"
                        }`}
                      >
                        {c.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 입력 */}
              <div className="mt-4 flex items-center gap-2 border-t border-[#d7d7d7] pt-4">
                <input
                  placeholder="메모나 댓글을 남겨보세요…"
                  className="h-10 flex-1 rounded-[5px] border border-[#d7d7d7] bg-white px-3 text-sm text-[#091413] outline-none focus-visible:ring-2 focus-visible:ring-[#447d9b]"
                />
                <Button size="md">
                  <Send className="h-3.5 w-3.5" />
                  등록
                </Button>
              </div>
            </Card>
          </div>

          {/* 사이드 메타 */}
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="mb-3 text-sm font-semibold text-[#091413]">기본 정보</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-[11px] text-[#9ca3af]">업체명</dt>
                  <dd className="text-[13px] font-medium text-[#091413]">
                    {item.store}
                  </dd>
                </div>
                {meta.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label}>
                      <dt className="flex items-center gap-1 text-[11px] text-[#9ca3af]">
                        <Icon className="h-3 w-3" />
                        {m.label}
                      </dt>
                      <dd className="text-[13px] text-[#091413]">{m.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </Card>

            <Card className="p-5">
              <h3 className="mb-3 text-sm font-semibold text-[#091413]">기록</h3>
              <dl className="space-y-2.5 text-[12px]">
                <div className="flex justify-between">
                  <dt className="text-[#9ca3af]">등록자</dt>
                  <dd className="text-[#091413]">{item.author}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#9ca3af]">등록일</dt>
                  <dd className="tabular-nums text-[#091413]">{item.createdAt}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#9ca3af]">최종 수정</dt>
                  <dd className="tabular-nums text-[#091413]">{item.updatedAt}</dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
