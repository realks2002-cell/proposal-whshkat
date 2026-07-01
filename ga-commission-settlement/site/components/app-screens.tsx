import {
  Dumbbell, Bell, Star, ChevronLeft, Clock, ArrowRight, Check,
  Home as HomeIcon, CalendarDays, Ticket, User, BarChart3, Users,
} from "lucide-react";

const INK = "#171717";
const MAG = "#d43e76";

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="w-[280px] text-center">
      <div className="overflow-hidden rounded-[26px] border-[5px] border-[#d4d4d4] bg-white shadow-md">
        <div className="flex items-center justify-center bg-white py-1.5"><span className="h-1 w-12 rounded-full bg-[#d4d4d4]" /></div>
        <div className="h-[560px] overflow-hidden">{children}</div>
        <div className="flex items-center justify-center bg-white py-2"><span className="h-1 w-20 rounded-full bg-[#d4d4d4]" /></div>
      </div>
      <p className="mt-3 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}

function MemberTabs({ active }: { active: string }) {
  return (
    <div className="flex items-center justify-around border-t border-[#ececec] bg-white py-2">
      {[{ Ic: HomeIcon, l: "홈" }, { Ic: CalendarDays, l: "예약" }, { Ic: Ticket, l: "회차권" }, { Ic: User, l: "내정보" }].map((t) => (
        <div key={t.l} className="flex flex-col items-center gap-0.5" style={{ color: t.l === active ? MAG : "#a3a3a3" }}>
          <t.Ic className="h-3.5 w-3.5" />
          <span className="text-[7px] font-semibold">{t.l}</span>
        </div>
      ))}
    </div>
  );
}

export function AppScreens() {
  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-8">

      {/* 1. 로그인 */}
      <Phone label="로그인">
        <div className="flex h-full flex-col justify-center bg-[#fafafa] px-5 py-7 text-left">
          <div className="mb-5 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-[14px] bg-[#171717]"><Dumbbell className="h-6 w-6" style={{ color: MAG }} /></span>
            <p className="mt-2.5 text-[18px] font-black tracking-tight text-[#171717]">CORE<span style={{ color: MAG }}>FLOW</span></p>
            <p className="text-[9px] text-[#737373]">회차권부터 예약까지, 한 번에</p>
          </div>
          <div className="rounded-[16px] border border-[#ececec] bg-white p-4">
            <p className="text-[8px] font-bold uppercase tracking-wider text-[#a3a3a3]">아이디</p>
            <div className="mt-1 rounded-[8px] border border-[#d4d4d4] px-3 py-2 text-[10px] text-[#171717]">soyeon_pilates</div>
            <p className="mt-2.5 text-[8px] font-bold uppercase tracking-wider text-[#a3a3a3]">비밀번호</p>
            <div className="mt-1 rounded-[8px] border-[1.5px] border-[#171717] px-3 py-2 text-[10px] tracking-widest text-[#171717]">••••••••</div>
            <div className="mt-3 rounded-[8px] bg-[#171717] py-2 text-center text-[10px] font-bold text-white">로그인</div>
            <p className="mt-2 text-center text-[8px] text-[#a3a3a3]">아이디 찾기 · 비밀번호 찾기</p>
            <div className="my-2.5 flex items-center gap-2"><span className="h-px flex-1 bg-[#eee]" /><span className="text-[8px] text-[#a3a3a3]">또는</span><span className="h-px flex-1 bg-[#eee]" /></div>
            <div className="rounded-[8px] bg-[#fee500] py-2 text-center text-[10px] font-bold text-[#171717]">카카오로 시작하기</div>
          </div>
          <p className="mt-4 text-center text-[9px] text-[#737373]">처음이신가요? <b className="text-[#171717]">회원가입</b></p>
        </div>
      </Phone>

      {/* 2. 홈 / 대시보드 */}
      <Phone label="홈 · 대시보드">
        <div className="flex h-full flex-col bg-[#fafafa] text-left">
          <div className="flex items-center justify-between px-3.5 pt-3.5 pb-2">
            <div><p className="text-[9px] text-[#737373]">안녕하세요,</p><p className="text-[15px] font-black text-[#171717]">서연님 🤍</p></div>
            <span className="relative"><Bell className="h-4 w-4 text-[#171717]" /><span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full" style={{ background: MAG }} /></span>
          </div>
          <div className="flex-1 space-y-2.5 overflow-hidden px-3.5 pb-3.5">
            <div className="rounded-[16px] bg-[#171717] p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[8px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>My Pass · 강남점</p>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[7px] font-bold text-white">20회권</span>
              </div>
              <p className="mt-1.5 text-[13px] font-extrabold leading-snug text-white">잔여 <span className="text-[22px]" style={{ color: MAG }}>12</span>회 · 만료 D-38</p>
              <div className="mt-2 h-[5px] rounded-full bg-white/15"><div className="h-full rounded-full" style={{ width: "60%", background: MAG }} /></div>
              <p className="mt-1.5 text-[8px] text-[#a3a3a3]">유효기간 ~ 2026.08.04</p>
            </div>
            <div className="rounded-[12px] border border-[#ececec] bg-white p-2.5">
              <div className="flex items-center justify-between"><span className="text-[8px] font-bold text-[#737373]">다가오는 수업</span><span className="text-[8px] font-extrabold" style={{ color: MAG }}>D-1</span></div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#171717] text-[10px] font-bold text-white">P</span>
                <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">그룹 리포머 · 김하늘 강사</p><p className="text-[8px] text-[#a3a3a3]">6/28(일) 오전 10:00 · 강남점</p></div>
                <span className="rounded-[6px] border border-[#d4d4d4] px-2 py-1 text-[8px] font-bold text-[#171717]">상세</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-0.5"><span className="text-[11px] font-extrabold text-[#171717]">예약 가능한 수업</span><span className="text-[8px] text-[#a3a3a3]">더보기 →</span></div>
            {[{ n: "개인 PT · 코어 집중", o: "박서준 강사 · 오후 2:00", s: "잔여 1", i: "PT" }, { n: "그룹 매트 필라테스", o: "이지은 강사 · 오후 6:00", s: "잔여 4", i: "MAT" }].map((x) => (
              <div key={x.i} className="flex items-center gap-2 rounded-[12px] border border-[#ececec] bg-white p-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#f5f5f5] text-[8px] font-bold text-[#171717]">{x.i}</span>
                <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">{x.n}</p><p className="text-[8px] text-[#a3a3a3]">{x.o}</p></div>
                <span className="rounded-full px-2 py-0.5 text-[8px] font-extrabold text-white" style={{ background: MAG }}>{x.s}</span>
              </div>
            ))}
          </div>
          <MemberTabs active="홈" />
        </div>
      </Phone>

      {/* 3. 수업 예약 캘린더 */}
      <Phone label="수업 예약 · 캘린더">
        <div className="flex h-full flex-col bg-white text-left">
          <div className="px-3.5 pt-3 pb-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>Booking</p>
            <p className="text-[14px] font-extrabold text-[#171717]">수업 예약</p>
          </div>
          <div className="flex-1 overflow-hidden px-3.5">
            <div className="flex items-center justify-between"><span className="text-[10px] font-bold text-[#171717]">날짜 선택</span><span className="text-[8px] text-[#a3a3a3]">2026년 6월</span></div>
            <div className="mt-1.5 grid grid-cols-6 gap-1">
              {[{ d: "수", n: "24" }, { d: "목", n: "25" }, { d: "금", n: "26" }, { d: "토", n: "27", off: true }, { d: "일", n: "28", sel: true }, { d: "월", n: "29" }].map((c) => (
                <div key={c.n} className={`rounded-[8px] py-1.5 text-center ${c.sel ? "bg-[#171717] text-white" : c.off ? "text-[#d4d4d4]" : "text-[#171717]"}`}>
                  <p className="text-[7px]">{c.d}</p><p className="text-[11px] font-bold">{c.n}</p>
                  {!c.off && <span className="mx-auto mt-0.5 block h-0.5 w-0.5 rounded-full" style={{ background: c.sel ? "#fff" : MAG }} />}
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] font-bold text-[#171717]">6/28(일) 수업</p>
            <div className="mt-1.5 space-y-1.5">
              {[
                { t: "10:00", n: "그룹 리포머", g: "김하늘", cap: "잔여 2/6", full: false, sel: true },
                { t: "11:00", n: "그룹 매트", g: "이지은", cap: "잔여 4/8", full: false },
                { t: "14:00", n: "개인 PT", g: "박서준", cap: "잔여 1/1", full: false },
                { t: "18:00", n: "그룹 리포머", g: "김하늘", cap: "마감", full: true },
              ].map((s) => (
                <div key={s.t} className={`flex items-center gap-2.5 rounded-[10px] border p-2.5 ${s.sel ? "border-[1.5px] border-[#171717] bg-[#fafafa]" : s.full ? "border-[#eee] bg-[#fafafa] opacity-60" : "border-[#e5e5e5]"}`}>
                  <div className="text-center"><Clock className="mx-auto h-2.5 w-2.5 text-[#a3a3a3]" /><p className="mt-0.5 text-[10px] font-extrabold text-[#171717] tabular-nums">{s.t}</p></div>
                  <div className="h-7 w-px bg-[#eee]" />
                  <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">{s.n}</p><p className="text-[8px] text-[#a3a3a3]">{s.g} 강사</p></div>
                  <span className="rounded-full px-2 py-0.5 text-[8px] font-bold" style={s.full ? { background: "#f0f0f0", color: "#a3a3a3" } : { background: MAG, color: "#fff" }}>{s.cap}</span>
                </div>
              ))}
            </div>
          </div>
          <MemberTabs active="예약" />
        </div>
      </Phone>

      {/* 4. 수업 상세 · 예약 확정 */}
      <Phone label="수업 상세 · 예약">
        <div className="h-full bg-white text-left">
          <div className="flex items-center justify-between border-b border-[#f5f5f5] px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><span className="text-[11px] font-bold text-[#171717]">수업 상세</span><span className="w-3.5" /></div>
          <div className="p-3.5">
            <div className="rounded-[16px] bg-[#171717] p-[18px]">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>Group Reformer</p>
              <p className="mt-1.5 text-[18px] font-black tracking-tight text-white">그룹 리포머 클래스</p>
              <p className="mt-1 text-[9px] text-[#a3a3a3]">6/28(일) 오전 10:00 · 50분 · 강남점</p>
              <div className="mt-2.5 flex gap-2">
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-white">잔여 <b style={{ color: MAG }}>2</b>/6</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-white">회차권 <b style={{ color: MAG }}>1</b>회 차감</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2.5 rounded-[12px] border border-[#ececec] p-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#f5f5f5] text-[12px] font-bold text-[#171717]">김</span>
              <div className="flex-1"><p className="text-[11px] font-extrabold text-[#171717]">김하늘 강사</p><p className="text-[8px] text-[#737373]">리포머 전문 · 6년차</p></div>
              <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#171717]"><Star className="h-2.5 w-2.5" style={{ fill: MAG, color: MAG }} /> 4.9</span>
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-[#404040]">코어 안정화와 척추 정렬에 집중하는 그룹 리포머 수업입니다. 초·중급 회원 대상이며 개인별 난이도를 조정해 진행합니다.</p>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">예약 안내</p>
            <div className="mt-1.5 space-y-1 text-[9px]">
              <div className="flex justify-between text-[#404040]"><span>사용 회차권</span><span className="font-bold text-[#171717]">20회권 (잔여 12회)</span></div>
              <div className="flex justify-between text-[#404040]"><span>차감 횟수</span><span className="font-bold text-[#171717]">1회</span></div>
              <div className="flex justify-between" style={{ color: MAG }}><span>취소 가능</span><span>수업 12시간 전까지</span></div>
            </div>
          </div>
          <div className="mt-1 flex items-center gap-2 border-t border-[#f5f5f5] p-3">
            <div className="flex-1"><p className="text-[7px] text-[#a3a3a3]">차감 후 잔여</p><p className="text-[12px] font-black text-[#171717]">11회</p></div>
            <span className="flex items-center gap-1 rounded-[8px] px-4 py-2 text-[9px] font-bold text-white" style={{ background: MAG }}>예약 확정 <ArrowRight className="h-2.5 w-2.5" /></span>
          </div>
        </div>
      </Phone>

      {/* 5. 회차권 결제 · 포트원 */}
      <Phone label="회차권 결제 · 포트원">
        <div className="h-full bg-white text-left">
          <div className="flex items-center gap-2 border-b border-[#f5f5f5] px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><span className="text-[11px] font-bold text-[#171717]">회차권 결제</span></div>
          <div className="p-3.5">
            <p className="text-[10px] font-bold text-[#171717]">회차권 선택</p>
            <div className="mt-1.5 space-y-1.5">
              {[{ t: "10회권", d: "유효기간 60일", p: "350,000" }, { t: "20회권", d: "유효기간 90일 · 인기", p: "640,000", sel: true }, { t: "30회권", d: "유효기간 120일", p: "900,000" }].map((p) => (
                <div key={p.t} className={`flex items-center gap-2 rounded-[10px] p-2.5 ${p.sel ? "border-[1.5px] border-[#171717] bg-[#fafafa]" : "border border-[#e5e5e5]"}`}>
                  <span className={`grid h-3.5 w-3.5 place-items-center rounded-full ${p.sel ? "" : "border-2 border-[#d4d4d4]"}`} style={p.sel ? { border: `4px solid ${MAG}` } : {}} />
                  <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">{p.t}</p><p className="text-[8px] text-[#737373]">{p.d}</p></div>
                  <span className="text-[10px] font-extrabold text-[#171717]">₩{p.p}</span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">결제 수단</p>
            <div className="mt-1.5 space-y-1.5">
              {[{ t: "카카오페이", d: "간편결제", sel: true }, { t: "신용 / 체크카드", d: "국내 모든 카드" }].map((p) => (
                <div key={p.t} className={`flex items-center gap-2 rounded-[10px] p-2.5 ${p.sel ? "border-[1.5px] border-[#171717] bg-[#fafafa]" : "border border-[#e5e5e5]"}`}>
                  <span className={`grid h-3.5 w-3.5 place-items-center rounded-full ${p.sel ? "" : "border-2 border-[#d4d4d4]"}`} style={p.sel ? { border: `4px solid ${MAG}` } : {}} />
                  <div><p className="text-[10px] font-bold text-[#171717]">{p.t}</p><p className="text-[8px] text-[#737373]">{p.d}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-3.5 space-y-1 text-[9px]">
              <div className="flex justify-between text-[#404040]"><span>20회권</span><span>₩640,000</span></div>
              <div className="flex justify-between" style={{ color: MAG }}><span>첫 등록 할인</span><span>-₩40,000</span></div>
              <div className="mt-1.5 flex items-center justify-between border-t border-[#e5e5e5] pt-1.5"><span className="text-[10px] font-bold text-[#171717]">총 결제금액</span><span className="text-[13px] font-black text-[#171717]">₩600,000</span></div>
            </div>
            <div className="mt-3 rounded-[8px] py-2 text-center text-[10px] font-bold text-white" style={{ background: MAG }}>₩600,000 결제하기</div>
            <p className="mt-1.5 text-center text-[7px] text-[#a3a3a3]">PortOne 안전결제 · 결제 후 자동 회차권 발급</p>
          </div>
        </div>
      </Phone>

      {/* 6. 내 회차권 · 이용내역 */}
      <Phone label="내 회차권 · 이용내역">
        <div className="flex h-full flex-col bg-[#fafafa] text-left">
          <div className="px-3.5 pt-3 pb-2"><p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>My Pass</p><p className="text-[14px] font-extrabold text-[#171717]">내 회차권</p></div>
          <div className="flex-1 overflow-hidden px-3.5">
            <div className="rounded-[14px] bg-[#171717] p-3.5">
              <div className="flex items-center justify-between"><span className="text-[8px] font-bold text-[#a3a3a3]">20회권 · 강남점</span><span className="rounded-full px-2 py-0.5 text-[7px] font-bold text-white" style={{ background: MAG }}>사용중</span></div>
              <div className="mt-2 flex items-baseline gap-1"><span className="text-[28px] font-black text-white">12</span><span className="text-[10px] text-[#a3a3a3]">/ 20회 남음</span></div>
              <div className="mt-2 h-[6px] rounded-full bg-white/15"><div className="h-full rounded-full" style={{ width: "60%", background: MAG }} /></div>
              <p className="mt-1.5 text-[8px] text-[#a3a3a3]">유효기간 2026.05.06 ~ 2026.08.04 (D-38)</p>
            </div>
            <p className="mt-3 text-[10px] font-bold text-[#171717]">최근 이용내역</p>
            <div className="mt-1.5 space-y-1.5">
              {[
                { d: "6/25(목)", n: "그룹 리포머 · 김하늘", x: "-1회", no: false },
                { d: "6/23(화)", n: "개인 PT · 박서준", x: "-1회", no: false },
                { d: "6/21(일)", n: "그룹 매트 · 이지은", x: "노쇼 -1", no: true },
                { d: "6/18(목)", n: "그룹 리포머 · 김하늘", x: "-1회", no: false },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between rounded-[10px] border border-[#ececec] bg-white px-2.5 py-2">
                  <div><p className="text-[10px] font-bold text-[#171717]">{h.n}</p><p className="text-[8px] text-[#a3a3a3]">{h.d}</p></div>
                  <span className="text-[9px] font-extrabold" style={{ color: h.no ? "#a3a3a3" : MAG }}>{h.x}</span>
                </div>
              ))}
            </div>
          </div>
          <MemberTabs active="회차권" />
        </div>
      </Phone>

      {/* 7. 강사 — 오늘 수업 · 출석 체크 */}
      <Phone label="강사 · 출석 체크">
        <div className="h-full bg-white text-left">
          <div className="border-b border-[#f5f5f5] px-3.5 py-2.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>Trainer · 김하늘</p>
            <p className="text-[14px] font-extrabold text-[#171717]">오늘 수업 출석</p>
          </div>
          <div className="p-3.5">
            <div className="flex items-center justify-between rounded-[12px] bg-[#171717] px-3 py-2.5">
              <div><p className="text-[8px] text-[#a3a3a3]">10:00 · 그룹 리포머</p><p className="text-[12px] font-black text-white">강남점 · 50분</p></div>
              <span className="rounded-full px-2.5 py-1 text-[9px] font-bold text-white" style={{ background: MAG }}>4/6 출석</span>
            </div>
            <p className="mt-3 text-[10px] font-bold text-[#171717]">예약 회원</p>
            <div className="mt-1.5 space-y-1.5">
              {[
                { n: "이서연", p: "20회권 · 잔여 11", st: "출석", on: true },
                { n: "정민지", p: "10회권 · 잔여 3", st: "출석", on: true },
                { n: "한지우", p: "30회권 · 잔여 22", st: "출석", on: true },
                { n: "오세훈", p: "20회권 · 잔여 8", st: "출석", on: true },
                { n: "김나래", p: "10회권 · 잔여 1", st: "노쇼", on: false },
              ].map((m) => (
                <div key={m.n} className="flex items-center gap-2.5 rounded-[10px] border border-[#ececec] px-2.5 py-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#f5f5f5] text-[10px] font-bold text-[#171717]">{m.n[0]}</span>
                  <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">{m.n}</p><p className="text-[8px] text-[#a3a3a3]">{m.p}</p></div>
                  {m.on ? (
                    <span className="flex items-center gap-1 rounded-[7px] px-2.5 py-1 text-[8px] font-bold text-white" style={{ background: MAG }}><Check className="h-2.5 w-2.5" /> {m.st}</span>
                  ) : (
                    <span className="rounded-[7px] border border-[#d4d4d4] px-2.5 py-1 text-[8px] font-bold text-[#a3a3a3]">{m.st}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-[8px] bg-[#171717] py-2 text-center text-[10px] font-bold text-white">출석 저장 · 회차권 차감</div>
          </div>
        </div>
      </Phone>

      {/* 8. 관리자 통계 대시보드 */}
      <Phone label="관리자 통계 대시보드">
        <div className="h-full bg-[#fafafa] text-left">
          <div className="flex items-center justify-between border-b border-[#ececec] bg-white px-3.5 py-2.5">
            <div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-[6px] bg-[#171717]"><BarChart3 className="h-3 w-3" style={{ color: MAG }} /></span><span className="text-[11px] font-black text-[#171717]">관리자 · 전체 지점</span></div>
            <Bell className="h-3.5 w-3.5 text-[#171717]" />
          </div>
          <div className="p-3.5">
            <div className="grid grid-cols-2 gap-2">
              {[{ k: "6월 매출", v: "₩38.4M", d: "+12%" }, { k: "출석률", v: "91%", d: "+3%" }, { k: "신규 회원", v: "47명", d: "+9" }, { k: "활성 회차권", v: "312건", d: "−5" }].map((s) => (
                <div key={s.k} className="rounded-[12px] border border-[#ececec] bg-white p-2.5">
                  <p className="text-[8px] text-[#a3a3a3]">{s.k}</p>
                  <p className="mt-0.5 text-[14px] font-black text-[#171717] tabular-nums">{s.v}</p>
                  <p className="text-[8px] font-bold" style={{ color: MAG }}>{s.d} vs 전월</p>
                </div>
              ))}
            </div>
            <div className="mt-2.5 rounded-[12px] border border-[#ececec] bg-white p-3">
              <div className="flex items-center justify-between"><span className="text-[9px] font-bold text-[#171717]">월별 매출 추이</span><span className="text-[7px] text-[#a3a3a3]">최근 6개월</span></div>
              <div className="mt-2.5 flex h-[68px] items-end justify-between gap-1.5">
                {[42, 55, 48, 67, 74, 90].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: i === 5 ? MAG : "#171717" }} />
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[6px] text-[#a3a3a3]"><span>1월</span><span>2월</span><span>3월</span><span>4월</span><span>5월</span><span>6월</span></div>
            </div>
            <div className="mt-2.5 rounded-[12px] border border-[#ececec] bg-white p-3">
              <div className="flex items-center gap-1.5"><Users className="h-3 w-3 text-[#171717]" /><span className="text-[9px] font-bold text-[#171717]">지점별 매출</span></div>
              <div className="mt-2 space-y-1.5">
                {[{ k: "강남점", v: 100, t: "₩18.2M" }, { k: "판교점", v: 72, t: "₩12.6M" }, { k: "잠실점", v: 44, t: "₩7.6M" }].map((b) => (
                  <div key={b.k}>
                    <div className="flex items-center justify-between text-[8px]"><span className="font-bold text-[#404040]">{b.k}</span><span className="font-bold text-[#171717] tabular-nums">{b.t}</span></div>
                    <div className="mt-0.5 h-[5px] rounded-full bg-[#f0f0f0]"><div className="h-full rounded-full" style={{ width: `${b.v}%`, background: b.k === "강남점" ? MAG : "#171717" }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Phone>

    </div>
  );
}
