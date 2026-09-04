"use client";

import { useState } from "react";
import { Building2, Factory, Users, FileSpreadsheet, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemo } from "@/lib/demo-eden/store";
import { useToast } from "../toast";
import { C, ROLES, MODULE_ACCESS, fmtWon, type ModuleKey } from "@/lib/demo-eden/data";
import { PageHeader, Card, SectionTitle, Button, Badge, Table, Th, Td } from "../ui";

type Tab = "clients" | "steelmakers" | "users";
const TABS: { key: Tab; label: string; icon: typeof Building2 }[] = [
  { key: "clients", label: "거래처", icon: Building2 },
  { key: "steelmakers", label: "제강사", icon: Factory },
  { key: "users", label: "사용자 · 권한", icon: Users },
];

const MODULE_LABELS: { key: ModuleKey; label: string }[] = [
  { key: "projects", label: "프로젝트" },
  { key: "quote", label: "견적" },
  { key: "cutting", label: "커팅" },
  { key: "orders", label: "발주" },
  { key: "production", label: "생산" },
  { key: "quality", label: "품질" },
  { key: "shipping", label: "출하" },
  { key: "distribution", label: "유통" },
  { key: "finance", label: "자금" },
  { key: "masters", label: "기준정보" },
];

export default function MastersScreen() {
  const { state } = useDemo();
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("clients");

  return (
    <div className="space-y-5">
      <PageHeader
        title="기준정보"
        right={
          <Button variant="outline" size="md" onClick={() => toast("엑셀 양식으로 일괄 등록됩니다")}>
            <FileSpreadsheet className="h-4 w-4" /> 엑셀 일괄 업로드
          </Button>
        }
      />

      <div className="flex items-center gap-1 rounded-[6px] border border-line bg-surface p-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-[5px] px-3 py-2 text-[13px] font-medium transition-colors",
                tab === t.key ? "bg-primary text-white shadow-sm" : "text-muted hover:bg-soft hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "clients" && (
        <Card>
          <SectionTitle right={<span className="text-[11px] text-muted">{state.clients.length}개사</span>}>거래처</SectionTitle>
          <Table>
            <thead>
              <tr>
                <Th>코드</Th>
                <Th>거래처명</Th>
                <Th>국가</Th>
                <Th>구분</Th>
                <Th>담당자</Th>
                <Th>신용등급</Th>
              </tr>
            </thead>
            <tbody>
              {state.clients.map((c) => (
                <tr key={c.id}>
                  <Td className="font-semibold text-primary">{c.id}</Td>
                  <Td className="font-medium">{c.name}</Td>
                  <Td>
                    <Badge>{c.country}</Badge>
                  </Td>
                  <Td className="text-muted">{c.type}</Td>
                  <Td>{c.manager}</Td>
                  <Td>
                    <Badge color={C.emerald}>{c.credit}</Badge>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "steelmakers" && (
        <Card>
          <SectionTitle right={<span className="text-[11px] text-muted">{state.steelmakers.length}개사</span>}>제강사</SectionTitle>
          <Table>
            <thead>
              <tr>
                <Th>코드</Th>
                <Th>제강사명</Th>
                <Th className="text-right">단가(원/kg)</Th>
                <Th className="text-right">운임(원/톤)</Th>
                <Th className="text-right">리드타임</Th>
                <Th>비고</Th>
              </tr>
            </thead>
            <tbody>
              {state.steelmakers.map((s) => (
                <tr key={s.id}>
                  <Td className="font-semibold text-primary">{s.id}</Td>
                  <Td className="font-medium">{s.name}</Td>
                  <Td className="text-right tabular-nums">{s.unitPrice.toLocaleString()}</Td>
                  <Td className="text-right tabular-nums">{fmtWon(s.freight)}</Td>
                  <Td className="text-right tabular-nums">{s.leadDays}일</Td>
                  <Td className="text-muted">{s.note}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "users" && (
        <div className="space-y-5">
          <Card>
            <SectionTitle right={<span className="text-[11px] text-muted">{state.users.length}명</span>}>사용자</SectionTitle>
            <Table>
              <thead>
                <tr>
                  <Th>ID</Th>
                  <Th>이름</Th>
                  <Th>부서</Th>
                  <Th>직급</Th>
                  <Th>이메일</Th>
                  <Th>상태</Th>
                </tr>
              </thead>
              <tbody>
                {state.users.map((u) => (
                  <tr key={u.id}>
                    <Td className="font-semibold text-primary">{u.id}</Td>
                    <Td className="font-medium">{u.name}</Td>
                    <Td>
                      <Badge>{u.dept}</Badge>
                    </Td>
                    <Td className="text-muted">{u.role}</Td>
                    <Td className="tabular-nums text-muted">{u.email}</Td>
                    <Td>
                      <Badge color={u.active ? C.emerald : C.slate}>{u.active ? "활성" : "비활성"}</Badge>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          <Card>
            <SectionTitle right={<span className="text-[11px] text-muted">부서 × 모듈 접근</span>}>권한 매트릭스</SectionTitle>
            <Table>
              <thead>
                <tr>
                  <Th>부서</Th>
                  {MODULE_LABELS.map((m) => (
                    <Th key={m.key} className="text-center">
                      {m.label}
                    </Th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROLES.map((r) => (
                  <tr key={r.key}>
                    <Td>
                      <span className="flex items-center gap-1.5 font-medium">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
                        {r.dept}
                      </span>
                    </Td>
                    {MODULE_LABELS.map((m) => {
                      const ok = MODULE_ACCESS[m.key].includes(r.key);
                      return (
                        <Td key={m.key} className="text-center">
                          {ok ? (
                            <Check className="mx-auto h-4 w-4 text-emerald-500" />
                          ) : (
                            <X className="mx-auto h-4 w-4 text-slate-300" />
                          )}
                        </Td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>
      )}
    </div>
  );
}
