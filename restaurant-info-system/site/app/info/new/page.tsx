import Link from "next/link";
import { ArrowLeft, UploadCloud, Save } from "lucide-react";
import { AdminShell, Topbar } from "@/components/admin-shell";
import { Button, Card, Input, Select } from "@/components/ui";

function Field({
  label,
  children,
  required,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1 text-[13px] font-medium text-[#091413]">
        {label}
        {required && <span className="text-[#dc2626]">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-[#9ca3af]">{hint}</p>}
    </div>
  );
}

export default function NewInfoPage() {
  return (
    <AdminShell>
      <Topbar title="정보 등록" desc="새로운 맛집 정보를 등록합니다" />
      <div className="mx-auto w-full max-w-4xl space-y-4 p-6">
        <Link
          href="/info"
          className="flex items-center gap-1.5 text-[13px] text-[#6b7280] hover:text-[#091413]"
        >
          <ArrowLeft className="h-4 w-4" />
          목록으로
        </Link>

        <Card className="p-6">
          <div className="space-y-5">
            <Field label="제목" required>
              <Input placeholder="예) 성수동 신규 오마카세 '하루' — 디저트 협업 가능성 검토" />
            </Field>

            <Field label="본문 / 내용 요약">
              <textarea
                rows={4}
                placeholder="정보 내용을 입력하세요"
                className="w-full rounded-[5px] border border-[#d7d7d7] bg-white px-3 py-2.5 text-sm text-[#091413] outline-none placeholder:text-[#9ca3af] focus-visible:ring-2 focus-visible:ring-[#447d9b]"
              />
            </Field>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="업체명" required>
                <Input placeholder="예) 스시 하루" />
              </Field>
              <Field label="지역">
                <Input placeholder="예) 서울 성동구 성수동" />
              </Field>
              <Field label="인물명">
                <Input placeholder="예) 김도윤 대표" />
              </Field>
              <Field label="연락처">
                <Input placeholder="예) 02-466-2200" />
              </Field>
            </div>

            <Field label="원문 URL" hint="동일 URL이 이미 등록돼 있으면 자동으로 중복을 차단합니다.">
              <Input placeholder="https://" />
            </Field>

            <Field label="키워드" hint="쉼표로 구분 — 예) 오마카세, 성수동, 디저트협업">
              <Input placeholder="키워드 입력" />
            </Field>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              <Field label="카테고리">
                <Select className="w-full">
                  <option>협업 후보</option>
                  <option>리스크 모니터링</option>
                  <option>콘텐츠 협업</option>
                  <option>지역 확장</option>
                  <option>기획 발굴</option>
                </Select>
              </Field>
              <Field label="중요도">
                <Select className="w-full">
                  <option>일반</option>
                  <option>중요</option>
                  <option>긴급</option>
                </Select>
              </Field>
              <Field label="출처 유형">
                <Select className="w-full">
                  <option>직접등록</option>
                  <option>공식자료</option>
                  <option>언론보도</option>
                  <option>커뮤니티</option>
                  <option>블로그</option>
                </Select>
              </Field>
              <Field label="처리 상태">
                <Select className="w-full">
                  <option>확인전</option>
                  <option>확인중</option>
                  <option>완료</option>
                  <option>보류</option>
                </Select>
              </Field>
            </div>

            <Field label="첨부파일" hint="이미지 · PDF · 문서 (최대 20MB)">
              <div className="flex flex-col items-center justify-center gap-2 rounded-[5px] border border-dashed border-[#d7d7d7] bg-[#f5f5f5] px-4 py-8 text-center">
                <UploadCloud className="h-7 w-7 text-[#9ca3af]" />
                <p className="text-[13px] text-[#6b7280]">
                  파일을 끌어다 놓거나 클릭해서 업로드
                </p>
                <Button variant="outline" size="sm" type="button">
                  파일 선택
                </Button>
              </div>
            </Field>
          </div>

          <div className="mt-6 flex items-center justify-end gap-2 border-t border-[#d7d7d7] pt-5">
            <Link href="/info">
              <Button variant="outline" size="md" type="button">
                취소
              </Button>
            </Link>
            <Button size="md" type="button">
              <Save className="h-4 w-4" />
              등록하기
            </Button>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
