"use client";

import { useMemo, useState } from "react";
import {
  Ban,
  Bell,
  CreditCard,
  Eye,
  EyeOff,
  Flag,
  Heart,
  LayoutDashboard,
  Megaphone,
  Search,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import {
  PUSH_TARGETS,
  REVENUE_TREND,
  SIGNUP_TREND,
  num,
  won,
} from "@/lib/demo-data";
import { useDemo } from "@/lib/demo-store";
import {
  BarChart,
  Badge,
  Button,
  Modal,
  Pill,
  Stat,
  inputCls,
} from "@/components/demo/ui";

type Nav = "dash" | "members" | "posts" | "reports" | "billing" | "push";

const NAVS: { k: Nav; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { k: "dash", label: "통계 대시보드", icon: LayoutDashboard },
  { k: "members", label: "회원 관리", icon: Users },
  { k: "posts", label: "게시물 관리", icon: Eye },
  { k: "reports", label: "신고 처리", icon: Flag },
  { k: "billing", label: "상품 · 결제", icon: CreditCard },
  { k: "push", label: "푸시 · 공지", icon: Megaphone },
];

const th = "px-3 py-2.5 text-left text-[11px] font-semibold text-muted";
const td = "px-3 py-2.5 text-[12px] text-ink align-middle";

export function AdminView() {
  const { state } = useDemo();
  const [nav, setNav] = useState<Nav>("dash");

  const openReports = state.reports.filter((r) => r.status === "접수").length;

  return (
    <div className="mx-auto flex w-full max-w-[1320px] gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <aside className="hidden w-[196px] shrink-0 lg:block">
        <nav className="sticky top-[76px] space-y-0.5">
          {NAVS.map((n) => {
            const Ico = n.icon;
            const on = nav === n.k;
            return (
              <button
                key={n.k}
                onClick={() => setNav(n.k)}
                className={`flex w-full items-center gap-2 rounded-[5px] px-3 py-2 text-[13px] font-semibold transition-colors ${
                  on
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-soft hover:text-ink"
                }`}
              >
                <Ico size={15} />
                <span className="flex-1 text-left">{n.label}</span>
                {n.k === "reports" && openReports > 0 ? (
                  <span
                    className={`rounded-full px-1.5 text-[10px] font-bold ${
                      on ? "bg-white/25 text-white" : "bg-[#FDEAEA] text-[#B91C1C]"
                    }`}
                  >
                    {openReports}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mb-6 flex gap-1.5 overflow-x-auto lg:hidden">
          {NAVS.map((n) => (
            <button
              key={n.k}
              onClick={() => setNav(n.k)}
              className={`shrink-0 rounded-[5px] border px-3 py-1.5 text-[12px] font-semibold ${
                nav === n.k
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-white text-muted"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        {nav === "dash" ? <Dashboard /> : null}
        {nav === "members" ? <Members /> : null}
        {nav === "posts" ? <Posts /> : null}
        {nav === "reports" ? <Reports /> : null}
        {nav === "billing" ? <Billing /> : null}
        {nav === "push" ? <Push /> : null}
      </main>
    </div>
  );
}

function PageTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-[24px] font-bold tracking-tight text-ink">{title}</h1>
      <p className="mt-0.5 text-[13px] text-muted">{sub}</p>
    </div>
  );
}

function Card({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="rounded-[5px] border border-line bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <h2 className="text-[15px] font-bold tracking-tight text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Dashboard() {
  const { state } = useDemo();

  const paid = state.payments.filter((p) => p.status === "결제완료");
  const revenue = paid.reduce((a, b) => a + b.amount, 0);
  const totalMembers = 8445 + state.profiles.length;
  const active = state.profiles.filter((p) => p.status === "정상").length;

  return (
    <div className="space-y-6">
      <PageTitle title="통계 대시보드" sub="2026년 9월 1일 기준 운영 지표" />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat
          label="누적 가입자"
          value={num(totalMembers)}
          sub="어제 대비 +134"
          icon={<Users size={15} />}
        />
        <Stat
          label="활성 사용자 (DAU)"
          value={num(3182)}
          sub={`전체 프로필 ${active}건 노출 중`}
          icon={<TrendingUp size={15} />}
        />
        <Stat
          label="누적 매칭"
          value={num(1240 + state.threads.length)}
          sub={`오늘 신규 ${state.threads.length}건`}
          icon={<Heart size={15} />}
        />
        <Stat
          label="결제 금액 (7일)"
          value={won(revenue)}
          sub={`결제 ${paid.length}건 · 환불 ${state.payments.length - paid.length}건`}
          icon={<Wallet size={15} />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card title="일별 신규 가입">
          <div className="px-5 py-5">
            <BarChart data={SIGNUP_TREND} format={(n) => String(n)} />
          </div>
        </Card>
        <Card title="일별 결제 금액">
          <div className="px-5 py-5">
            <BarChart
              data={REVENUE_TREND}
              format={(n) => `${Math.round(n / 10000)}만`}
            />
          </div>
        </Card>
      </div>

      <Card title="최근 신고">
        <table className="w-full">
          <thead className="border-b border-line bg-surface">
            <tr>
              <th className={th}>접수 시각</th>
              <th className={th}>신고자</th>
              <th className={th}>대상</th>
              <th className={th}>사유</th>
              <th className={th}>상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {state.reports.slice(0, 5).map((r) => (
              <tr key={r.id}>
                <td className={`${td} text-muted`}>{r.at}</td>
                <td className={td}>{r.reporterName}</td>
                <td className={`${td} font-semibold`}>{r.targetName}</td>
                <td className={td}>{r.reason}</td>
                <td className={td}>
                  <Badge tone={r.status === "접수" ? "alert" : "done"}>
                    {r.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Members() {
  const { state, setMemberStatus } = useDemo();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      state.profiles.filter(
        (p) => !q || p.name.includes(q) || p.region.includes(q)
      ),
    [state.profiles, q]
  );
  const target = state.profiles.find((p) => p.id === sel);

  return (
    <div className="space-y-6">
      <PageTitle title="회원 관리" sub={`총 ${state.profiles.length}명 · 검색 및 상태 변경`} />

      <Card
        title="회원 목록"
        action={
          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="닉네임 · 지역 검색"
              className={`${inputCls} w-[200px] py-1.5 pl-7 text-[12px]`}
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="border-b border-line bg-surface">
              <tr>
                <th className={th}>닉네임</th>
                <th className={th}>나이</th>
                <th className={th}>지역</th>
                <th className={th}>직업</th>
                <th className={th}>가입일</th>
                <th className={th}>최근 접속</th>
                <th className={th}>상태</th>
                <th className={`${th} text-right`}>관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-surface">
                  <td className={`${td} font-semibold`}>
                    <button
                      onClick={() => setSel(p.id)}
                      className="text-accent hover:underline"
                    >
                      {p.name}
                    </button>
                  </td>
                  <td className={td}>{p.age}</td>
                  <td className={td}>{p.region}</td>
                  <td className={`${td} text-muted`}>{p.job}</td>
                  <td className={`${td} text-muted`}>{p.joinedAt}</td>
                  <td className={`${td} text-muted`}>{p.lastSeen}</td>
                  <td className={td}>
                    <Badge
                      tone={
                        p.status === "정상"
                          ? "done"
                          : p.status === "정지"
                            ? "alert"
                            : "wait"
                      }
                    >
                      {p.status}
                    </Badge>
                  </td>
                  <td className={`${td} text-right`}>
                    <div className="inline-flex gap-1.5">
                      {p.status === "정상" ? (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setMemberStatus(p.id, "정지")}
                          >
                            <Ban size={12} />
                            이용 정지
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => setMemberStatus(p.id, "탈퇴")}
                          >
                            탈퇴 처리
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setMemberStatus(p.id, "정상")}
                        >
                          정상 복구
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={!!target}
        onClose={() => setSel(null)}
        title={target ? `${target.name} 회원 상세` : ""}
      >
        {target ? (
          <div className="space-y-3 text-[13px]">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {[
                ["회원 ID", target.id],
                ["나이", `${target.age}세`],
                ["지역", target.region],
                ["직업", target.job],
                ["가입일", target.joinedAt],
                ["최근 접속", target.lastSeen],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-semibold text-muted">{k}</dt>
                  <dd className="mt-0.5 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <span className="text-[11px] font-semibold text-muted">관심사</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {target.interests.map((i) => (
                  <Pill key={i}>{i}</Pill>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-muted">소개글</span>
              <p className="mt-1 whitespace-pre-line text-[12px] leading-relaxed text-ink">
                {target.bio}
              </p>
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setMemberStatus(target.id, "정지");
                  setSel(null);
                }}
              >
                이용 정지
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => {
                  setMemberStatus(target.id, "탈퇴");
                  setSel(null);
                }}
              >
                탈퇴 처리
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

function Posts() {
  const { state, setPostVisible, deletePost } = useDemo();

  return (
    <div className="space-y-6">
      <PageTitle
        title="게시물 관리"
        sub={`총 ${state.posts.length}건 · 비공개 처리 시 앱 피드에서 즉시 사라집니다`}
      />
      <Card title="피드 게시물">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead className="border-b border-line bg-surface">
              <tr>
                <th className={th}>등록 시각</th>
                <th className={th}>작성자</th>
                <th className={th}>내용</th>
                <th className={th}>위치</th>
                <th className={th}>좋아요</th>
                <th className={th}>상태</th>
                <th className={`${th} text-right`}>관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {state.posts.map((p) => (
                <tr key={p.id} className="hover:bg-surface">
                  <td className={`${td} whitespace-nowrap text-muted`}>{p.at}</td>
                  <td className={`${td} font-semibold`}>{p.authorName}</td>
                  <td className={`${td} max-w-[280px] truncate`}>{p.caption}</td>
                  <td className={`${td} text-muted`}>{p.place}</td>
                  <td className={td}>{num(p.likes)}</td>
                  <td className={td}>
                    <Badge
                      tone={p.deleted ? "wait" : p.visible ? "done" : "alert"}
                    >
                      {p.deleted ? "삭제됨" : p.visible ? "공개" : "비공개"}
                    </Badge>
                  </td>
                  <td className={`${td} text-right`}>
                    <div className="inline-flex gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={p.deleted}
                        onClick={() => setPostVisible(p.id, !p.visible)}
                      >
                        {p.visible ? <EyeOff size={12} /> : <Eye size={12} />}
                        {p.visible ? "비공개" : "공개"}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        disabled={p.deleted}
                        onClick={() => deletePost(p.id)}
                      >
                        <Trash2 size={12} />
                        삭제
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

const ACTIONS = ["경고 발송", "이용 정지 7일", "게시물 삭제", "기각"];

function Reports() {
  const { state, resolveReport } = useDemo();
  const open = state.reports.filter((r) => r.status === "접수");
  const done = state.reports.filter((r) => r.status === "처리완료");

  return (
    <div className="space-y-6">
      <PageTitle
        title="신고 처리"
        sub={`미처리 ${open.length}건 · 처리완료 ${done.length}건`}
      />

      <Card title="미처리 신고">
        {open.length === 0 ? (
          <div className="px-4 py-10 text-center text-[13px] text-muted">
            미처리 신고가 없습니다
          </div>
        ) : (
          <div className="divide-y divide-line">
            {open.map((r) => (
              <div key={r.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="alert">{r.reason}</Badge>
                  <Badge tone="soft">{r.source}</Badge>
                  <span className="text-[12px] text-muted">{r.at}</span>
                </div>
                <div className="mt-2 text-[13px] text-ink">
                  <span className="font-semibold">{r.reporterName}</span>
                  <span className="text-muted"> 님이 </span>
                  <span className="font-semibold">{r.targetName}</span>
                  <span className="text-muted"> 님을 신고했습니다</span>
                </div>
                {r.detail ? (
                  <p className="mt-1 rounded-[5px] bg-surface px-3 py-2 text-[12px] text-muted">
                    {r.detail}
                  </p>
                ) : null}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ACTIONS.map((a) => (
                    <Button
                      key={a}
                      size="sm"
                      variant={a === "기각" ? "ghost" : a === "경고 발송" ? "outline" : "danger"}
                      onClick={() => resolveReport(r.id, a)}
                    >
                      {a}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="처리 완료">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px]">
            <thead className="border-b border-line bg-surface">
              <tr>
                <th className={th}>접수 시각</th>
                <th className={th}>신고자</th>
                <th className={th}>대상</th>
                <th className={th}>사유</th>
                <th className={th}>경로</th>
                <th className={th}>조치</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {done.map((r) => (
                <tr key={r.id}>
                  <td className={`${td} whitespace-nowrap text-muted`}>{r.at}</td>
                  <td className={td}>{r.reporterName}</td>
                  <td className={`${td} font-semibold`}>{r.targetName}</td>
                  <td className={td}>{r.reason}</td>
                  <td className={`${td} text-muted`}>{r.source}</td>
                  <td className={td}>
                    <Badge tone="done">{r.action}</Badge>
                  </td>
                </tr>
              ))}
              {done.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[13px] text-muted">
                    처리 완료된 신고가 없습니다
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Billing() {
  const { state, toggleProduct, refundPayment } = useDemo();
  const paid = state.payments.filter((p) => p.status === "결제완료");
  const total = paid.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="space-y-6">
      <PageTitle
        title="상품 · 결제 관리"
        sub={`판매중 상품 ${state.products.filter((p) => p.active).length}종 · 결제 합계 ${won(total)}`}
      />

      <Card title="유료 상품">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="border-b border-line bg-surface">
              <tr>
                <th className={th}>상품명</th>
                <th className={th}>구성</th>
                <th className={th}>가격</th>
                <th className={th}>라벨</th>
                <th className={th}>상태</th>
                <th className={`${th} text-right`}>관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {state.products.map((p) => (
                <tr key={p.id} className="hover:bg-surface">
                  <td className={`${td} font-semibold`}>{p.name}</td>
                  <td className={`${td} text-muted`}>
                    {p.days > 0 ? `이용권 ${p.days}일` : `하트 ${p.hearts}개`}
                  </td>
                  <td className={`${td} font-semibold`}>{won(p.price)}</td>
                  <td className={td}>
                    {p.tag ? <Badge tone="soft">{p.tag}</Badge> : "-"}
                  </td>
                  <td className={td}>
                    <Badge tone={p.active ? "done" : "wait"}>
                      {p.active ? "판매중" : "판매중지"}
                    </Badge>
                  </td>
                  <td className={`${td} text-right`}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleProduct(p.id)}
                    >
                      {p.active ? "판매 중지" : "판매 재개"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="결제 · 환불 내역">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="border-b border-line bg-surface">
              <tr>
                <th className={th}>결제 번호</th>
                <th className={th}>결제 시각</th>
                <th className={th}>구매자</th>
                <th className={th}>상품</th>
                <th className={th}>금액</th>
                <th className={th}>채널</th>
                <th className={th}>상태</th>
                <th className={`${th} text-right`}>관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {state.payments.map((p) => (
                <tr key={p.id} className="hover:bg-surface">
                  <td className={`${td} font-mono text-[11px] text-muted`}>{p.id}</td>
                  <td className={`${td} whitespace-nowrap text-muted`}>{p.at}</td>
                  <td className={`${td} font-semibold`}>{p.buyer}</td>
                  <td className={td}>{p.productName}</td>
                  <td className={`${td} font-semibold`}>{won(p.amount)}</td>
                  <td className={`${td} text-muted`}>{p.channel}</td>
                  <td className={td}>
                    <Badge tone={p.status === "결제완료" ? "done" : "wait"}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className={`${td} text-right`}>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={p.status === "환불"}
                      onClick={() => refundPayment(p.id)}
                    >
                      환불 처리
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Push() {
  const { state, sendNotice } = useDemo();
  const [target, setTarget] = useState(PUSH_TARGETS[0]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const canSend = title.trim().length > 0 && body.trim().length > 0;

  return (
    <div className="space-y-6">
      <PageTitle title="푸시 · 공지 발송" sub="대상을 선택하고 메시지를 발송합니다" />

      <div className="grid gap-4 xl:grid-cols-[400px_1fr]">
        <Card title="새 발송">
          <div className="space-y-4 px-5 py-5">
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-muted">
                발송 대상
              </label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className={inputCls}
              >
                {PUSH_TARGETS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-muted">
                제목
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="푸시 알림 제목"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-muted">
                내용
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={4}
                placeholder="알림 본문을 입력하세요"
                className={`${inputCls} resize-none`}
              />
            </div>

            <div className="rounded-[5px] border border-line bg-surface p-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[5px] bg-primary text-white">
                  <Bell size={13} />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-bold text-ink">
                    {title || "푸시 알림 제목"}
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-[11px] text-muted">
                    {body || "알림 본문 미리보기"}
                  </div>
                </div>
              </div>
            </div>

            <Button
              className="w-full"
              disabled={!canSend}
              onClick={() => {
                sendNotice(target, title.trim(), body.trim());
                setTitle("");
                setBody("");
              }}
            >
              <Megaphone size={14} />
              발송하기
            </Button>
          </div>
        </Card>

        <Card title="발송 이력">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead className="border-b border-line bg-surface">
                <tr>
                  <th className={th}>발송 시각</th>
                  <th className={th}>대상</th>
                  <th className={th}>제목</th>
                  <th className={th}>내용</th>
                  <th className={`${th} text-right`}>발송 수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {state.notices.map((n) => (
                  <tr key={n.id}>
                    <td className={`${td} whitespace-nowrap text-muted`}>{n.at}</td>
                    <td className={td}>
                      <Badge tone="soft">{n.target}</Badge>
                    </td>
                    <td className={`${td} whitespace-nowrap font-semibold`}>
                      {n.title}
                    </td>
                    <td className={`${td} max-w-[260px] truncate text-muted`}>
                      {n.body}
                    </td>
                    <td className={`${td} text-right font-semibold`}>
                      {num(n.sent)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
