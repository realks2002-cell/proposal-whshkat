"use client";

import { useState } from "react";
import Link from "next/link";
import { Store, Boxes, FlaskConical, Paperclip, CheckCircle2, Send, ArrowRight } from "lucide-react";
import { DemoTopBar, Label, TextInput, SelectInput, TextArea } from "@/components/demo/ui";
import { ProductGrid } from "@/components/demo/product-grid";
import { OemGrid } from "@/components/demo/oem-grid";
import { addSubmission, emptyStore, emptyProduct, emptyOem, rowId } from "@/lib/demo/storage";
import type { StoreInfo, ProductRow, OemRow, Ownership } from "@/lib/demo/types";

export default function SubmitPage() {
  const [store, setStore] = useState<StoreInfo>(emptyStore);
  const [products, setProducts] = useState<ProductRow[]>(() => [emptyProduct("범용"), emptyProduct("전용")]);
  const [oems, setOems] = useState<OemRow[]>(() => [emptyOem()]);
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState<{ storeName: string; products: number } | null>(null);

  function setField<K extends keyof StoreInfo>(key: K, value: StoreInfo[K]) {
    setStore((s) => ({ ...s, [key]: value }));
  }

  function validate(): string[] {
    const errs: string[] = [];
    if (!store.storeName.trim()) errs.push("매장명을 입력해 주세요.");
    if (!store.bizNo.trim()) errs.push("사업자번호를 입력해 주세요.");
    if (!store.ceo.trim()) errs.push("대표자명을 입력해 주세요.");
    const filledProducts = products.filter((p) => p.name.trim());
    if (filledProducts.length === 0) errs.push("상품명이 입력된 상품이 최소 1개 필요합니다.");
    return errs;
  }

  function handleSubmit() {
    const errs = validate();
    setErrors(errs);
    if (errs.length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const cleanProducts = products.filter((p) => p.name.trim());
    const cleanOems = oems.filter((o) => o.name.trim());
    addSubmission({
      id: rowId("sub"),
      store,
      products: cleanProducts,
      oems: cleanOems,
      attachedFileName: fileName,
      submittedAt: new Date().toISOString(),
    });
    setDone({ storeName: store.storeName, products: cleanProducts.length });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (done) {
    return (
      <div className="min-h-svh bg-bg">
        <DemoTopBar active="submit" />
        <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <div className="rounded-[5px] border border-line bg-surface p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h1 className="mt-5 text-xl font-bold text-ink">제출이 완료되었습니다</h1>
            <p className="mt-2 text-sm text-muted">
              <span className="font-semibold text-ink">{done.storeName}</span> 매장 정보와{" "}
              <span className="font-semibold text-ink">{done.products}개 상품</span>이 저장되었습니다.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
              <Link
                href="/franchise-data-2867a7/demo/admin"
                className="inline-flex items-center justify-center gap-1.5 rounded-[5px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                관리자에서 보기
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={() => {
                  setStore(emptyStore());
                  setProducts([emptyProduct("범용"), emptyProduct("전용")]);
                  setOems([emptyOem()]);
                  setFileName("");
                  setErrors([]);
                  setDone(null);
                }}
                className="inline-flex items-center justify-center rounded-[5px] border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:bg-soft"
              >
                다른 매장 입력하기
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-bg">
      <DemoTopBar active="submit" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="text-2xl font-bold tracking-tight text-ink">가맹점 정보 입력</h1>
        <p className="mt-2 text-sm text-muted">
          매장 정보 · 상품 리스트 · OEM 요청을 입력하고 제출합니다. <span className="text-primary">*</span> 표시는 필수 항목입니다.
        </p>

        {errors.length > 0 && (
          <div className="mt-5 rounded-[5px] border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-medium text-red-700">입력을 확인해 주세요</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-red-600">
              {errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 매장 정보 */}
        <Section icon={Store} title="매장 정보" subtitle="가맹점 기본 정보">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Label required>직영여부</Label>
              <SelectInput value={store.ownership} onChange={(e) => setField("ownership", e.target.value as Ownership)}>
                <option value="가맹">가맹</option>
                <option value="직영">직영</option>
              </SelectInput>
            </div>
            <FieldText label="매장명" required value={store.storeName} onChange={(v) => setField("storeName", v)} placeholder="행복김밥 강남점" />
            <FieldText label="사업자번호" required value={store.bizNo} onChange={(v) => setField("bizNo", v)} placeholder="000-00-00000" />
            <FieldText label="대표자명" required value={store.ceo} onChange={(v) => setField("ceo", v)} placeholder="홍길동" />
            <FieldText label="보증보험" value={store.insurance} onChange={(v) => setField("insurance", v)} placeholder="서울보증보험 5,000만원" />
            <FieldText label="평균매출액(월)" value={store.avgSales} onChange={(v) => setField("avgSales", v)} placeholder="48,000,000" />
            <FieldText label="이메일주소" value={store.email} onChange={(v) => setField("email", v)} placeholder="store@example.com" />
            <FieldText label="점포연락처" value={store.storePhone} onChange={(v) => setField("storePhone", v)} placeholder="02-000-0000" />
            <FieldText label="담당자연락처" value={store.managerPhone} onChange={(v) => setField("managerPhone", v)} placeholder="010-0000-0000" />
            <FieldText label="잠금장치" value={store.lock} onChange={(v) => setField("lock", v)} placeholder="디지털 도어락" />
            <div>
              <Label>결제일자</Label>
              <TextInput type="date" value={store.paymentDate} onChange={(e) => setField("paymentDate", e.target.value)} />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <Label>주소</Label>
              <TextInput value={store.address} onChange={(e) => setField("address", e.target.value)} placeholder="서울특별시 강남구 ..." />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <Label>비고</Label>
              <TextArea value={store.note} onChange={(e) => setField("note", e.target.value)} rows={2} placeholder="특이사항 · 요청사항" />
            </div>
          </div>
        </Section>

        {/* 상품 리스트 */}
        <Section icon={Boxes} title="상품 리스트" subtitle="범용 / 전용 상품">
          <ProductGrid rows={products} onChange={setProducts} />
        </Section>

        {/* OEM */}
        <Section icon={FlaskConical} title="OEM 리스트" subtitle="자체 제작 요청 품목">
          <OemGrid rows={oems} onChange={setOems} />
        </Section>

        {/* 첨부 */}
        <Section icon={Paperclip} title="기존 엑셀 첨부" subtitle="선택 사항 (데모에서는 파일명만 표시)">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:bg-soft">
              <Paperclip className="h-4 w-4" />
              파일 선택
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              />
            </label>
            <span className="text-sm text-muted">{fileName || "선택된 파일 없음"}</span>
          </div>
        </Section>

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <Send className="h-4 w-4" />
            제출하기
          </button>
        </div>
      </main>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6 rounded-[5px] border border-line bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-[5px] bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function FieldText({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <TextInput value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}
