import {
  Compass, Bell, Star, ChevronLeft, Heart, ArrowRight,
  Home as HomeIcon, ClipboardList, Users, GraduationCap, User,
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

export function AppScreens() {
  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-8">

      {/* 1. 로그인 */}
      <Phone label="로그인">
        <div className="flex h-full flex-col justify-center bg-[#fafafa] px-5 py-7 text-left">
          <div className="mb-5 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-[14px] bg-[#171717]"><Compass className="h-6 w-6" style={{ color: MAG }} /></span>
            <p className="mt-2.5 text-[18px] font-black tracking-tight text-[#171717]">PATH<span style={{ color: MAG }}>FINDER</span></p>
            <p className="text-[9px] text-[#737373]">AI로 찾는 나의 IT 커리어</p>
          </div>
          <div className="rounded-[16px] border border-[#ececec] bg-white p-4">
            <p className="text-[8px] font-bold uppercase tracking-wider text-[#a3a3a3]">아이디</p>
            <div className="mt-1 rounded-[8px] border border-[#d4d4d4] px-3 py-2 text-[10px] text-[#171717]">hyunwoo_dev</div>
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
        <div className="h-full bg-[#fafafa] text-left">
          <div className="flex items-center justify-between px-3.5 pt-3.5 pb-2">
            <div><p className="text-[9px] text-[#737373]">안녕하세요,</p><p className="text-[15px] font-black text-[#171717]">현우님 👋</p></div>
            <span className="relative"><Bell className="h-4 w-4 text-[#171717]" /><span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full" style={{ background: MAG }} /></span>
          </div>
          <div className="space-y-2.5 px-3.5 pb-3.5">
            <div className="rounded-[16px] bg-[#171717] p-3.5">
              <p className="text-[8px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>AI Self-Check</p>
              <p className="mt-1 text-[13px] font-extrabold leading-snug text-white">5분 자가진단으로<br />내게 맞는 IT 직무 찾기</p>
              <span className="mt-2.5 inline-block rounded-[8px] px-3 py-1.5 text-[9px] font-bold text-white" style={{ background: MAG }}>진단 시작하기 →</span>
            </div>
            <div className="rounded-[12px] border border-[#ececec] bg-white p-2.5">
              <div className="flex items-center justify-between"><span className="text-[8px] font-bold text-[#737373]">다가오는 상담</span><span className="text-[8px] font-extrabold" style={{ color: MAG }}>D-2</span></div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#171717] text-[10px] font-bold text-white">김</span>
                <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">김도현 · 백엔드 1:1</p><p className="text-[8px] text-[#a3a3a3]">6/16(수) 오후 2:00 · Zoom</p></div>
                <span className="rounded-[6px] border border-[#d4d4d4] px-2 py-1 text-[8px] font-bold text-[#171717]">입장</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-0.5"><span className="text-[11px] font-extrabold text-[#171717]">추천 멘토</span><span className="text-[8px] text-[#a3a3a3]">더보기 →</span></div>
            {[{ n: "김도현 · 백엔드 개발자", o: "우아한형제들 · 8년차", m: "96%", i: "김" }, { n: "이서연 · 프로덕트 디자이너", o: "토스 · 6년차", m: "91%", i: "이" }].map((x) => (
              <div key={x.i} className="flex items-center gap-2 rounded-[12px] border border-[#ececec] bg-white p-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f5f5] text-[10px] font-bold text-[#171717]">{x.i}</span>
                <div className="flex-1"><p className="text-[10px] font-bold text-[#171717]">{x.n}</p><p className="text-[8px] text-[#a3a3a3]">{x.o}</p></div>
                <span className="text-[10px] font-extrabold" style={{ color: MAG }}>{x.m}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-0.5"><span className="text-[11px] font-extrabold text-[#171717]">추천 프로그램</span><span className="text-[8px] text-[#a3a3a3]">더보기 →</span></div>
            <div className="rounded-[12px] border border-[#ececec] bg-white p-2.5">
              <div className="flex items-center justify-between"><span className="text-[8px] font-bold" style={{ color: MAG }}>자격증</span><span className="rounded bg-[#171717] px-1.5 py-0.5 text-[7px] font-bold text-white">D-6</span></div>
              <p className="mt-1 text-[10px] font-bold text-[#171717]">정보처리기사 실기 단기완성</p>
              <p className="text-[8px] text-[#a3a3a3]">ISOPLAN ACADEMY · 7/14 개강</p>
            </div>
          </div>
          <div className="flex items-center justify-around border-t border-[#ececec] bg-white py-2">
            {[{ Ic: HomeIcon, l: "홈", a: true }, { Ic: ClipboardList, l: "진단" }, { Ic: Users, l: "멘토" }, { Ic: GraduationCap, l: "교육" }, { Ic: User, l: "마이" }].map((t) => (
              <div key={t.l} className="flex flex-col items-center gap-0.5" style={{ color: t.a ? MAG : "#a3a3a3" }}>
                <t.Ic className="h-3.5 w-3.5" />
                <span className="text-[7px] font-semibold">{t.l}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* 3. 진단 시작 인트로 */}
      <Phone label="진단 시작 인트로">
        <div className="flex h-full flex-col bg-white text-left">
          <div className="flex items-center gap-2 px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /></div>
          <div className="flex-1 px-3.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>Self-Diagnosis</p>
            <p className="mt-1.5 text-[16px] font-black leading-tight text-[#171717]">5단계로 알아보는<br />나의 IT 커리어</p>
            <p className="mt-2 text-[9px] leading-relaxed text-[#404040]">가치관부터 강점까지, 다섯 가지 축으로 당신을 진단합니다. 결과는 Claude AI가 분석해 맞춤 직무와 로드맵으로 정리해 드려요.</p>
            <div className="mt-3.5">
              {[{ n: "1", k: "가치관", d: "무엇을 중요하게 여기는가" }, { n: "2", k: "흥미", d: "어떤 일에 끌리는가" }, { n: "3", k: "성격", d: "일하는 방식과 태도" }, { n: "4", k: "행동", d: "문제를 대하는 패턴" }, { n: "5", k: "강점", d: "남보다 잘하는 것" }].map((s) => (
                <div key={s.n} className="flex items-center gap-2.5 border-t border-[#f3f3f3] py-2 first:border-t-0">
                  <span className="grid h-6 w-6 place-items-center rounded-full border-[1.5px] border-[#171717] text-[9px] font-bold text-[#171717]">{s.n}</span>
                  <div><p className="text-[11px] font-bold text-[#171717]">{s.k}</p><p className="text-[8px] text-[#737373]">{s.d}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex rounded-[12px] bg-[#fafafa] p-2.5">
              <div className="flex-1 border-r border-[#e5e5e5]"><p className="text-[8px] text-[#a3a3a3]">소요 시간</p><p className="text-[11px] font-bold text-[#171717]">약 5분</p></div>
              <div className="flex-1 pl-3"><p className="text-[8px] text-[#a3a3a3]">문항 수</p><p className="text-[11px] font-bold text-[#171717]">30문항</p></div>
            </div>
          </div>
          <div className="p-3.5"><div className="rounded-[8px] bg-[#171717] py-2 text-center text-[10px] font-bold text-white">진단 시작하기 →</div></div>
        </div>
      </Phone>

      {/* 4. AI 리포트 — 결과 + 로드맵 */}
      <Phone label="AI 리포트 · 결과+로드맵">
        <div className="h-full bg-white text-left">
          <div className="flex items-center justify-between border-b border-[#f5f5f5] px-3.5 py-2.5">
            <ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><span className="text-[11px] font-bold text-[#171717]">진단 리포트</span><span className="w-3.5" />
          </div>
          <div className="p-3.5">
            <div className="rounded-[16px] bg-[#171717] p-[18px]">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>AI Career Report</p>
              <p className="mt-2 text-[9px] text-[#a3a3a3]">당신에게 가장 잘 맞는 직무</p>
              <p className="mt-0.5 text-[22px] font-black tracking-tight text-white">백엔드 개발자</p>
              <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-white">적합도 <b className="font-black" style={{ color: MAG }}>96%</b></span>
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-[#404040]">논리적 문제해결과 시스템 사고가 뛰어나, 복잡한 구조를 설계하는 백엔드 직무에 강하게 부합합니다.</p>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">강점 프로필</p>
            <div className="mt-2 space-y-2">
              {[{ k: "논리적 문제해결", v: 92 }, { k: "시스템 사고", v: 85 }, { k: "학습 지구력", v: 78 }, { k: "협업 커뮤니케이션", v: 70 }].map((b) => (
                <div key={b.k}>
                  <div className="flex items-center justify-between text-[9px]"><span className="font-bold text-[#404040]">{b.k}</span><span className="font-bold text-[#171717] tabular-nums">{b.v}%</span></div>
                  <div className="mt-1 h-[6px] rounded-full bg-[#f0f0f0]"><div className="h-full rounded-full bg-[#171717]" style={{ width: `${b.v}%` }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">성장 로드맵</p>
            <div className="relative mt-2 ml-[34px] border-l border-[#e5e5e5]">
              {[{ t: "NOW", n: "기초 다지기 — 자료구조·Git" }, { t: "3개월", n: "백엔드 입문 — Node·REST·DB" }, { t: "6개월", n: "실전 프로젝트 — Docker 배포" }, { t: "12개월", n: "취업 준비 — 포트폴리오·면접" }].map((m, i) => (
                <div key={i} className="relative pl-3 pb-2.5 last:pb-0">
                  <span className="absolute -left-[3px] top-[3px] h-1.5 w-1.5 rounded-full" style={{ background: MAG }} />
                  <span className="absolute -left-[34px] top-0 w-[28px] text-right text-[8px] font-extrabold text-[#171717]">{m.t}</span>
                  <p className="text-[9px] font-medium text-[#404040]">{m.n}</p>
                </div>
              ))}
            </div>
            <div className="mt-3.5 flex gap-2">
              <span className="rounded-[8px] border border-[#d4d4d4] px-3 py-1.5 text-[9px] font-bold text-[#171717]">PDF 저장</span>
              <span className="flex flex-1 items-center justify-center gap-1 rounded-[8px] bg-[#171717] px-3 py-1.5 text-[9px] font-bold text-white">추천 멘토 보기 <ArrowRight className="h-2.5 w-2.5" /></span>
            </div>
          </div>
        </div>
      </Phone>

      {/* 5. 적합도 분석 대시보드 */}
      <Phone label="적합도 분석">
        <div className="h-full bg-white text-left">
          <div className="flex items-center gap-2 border-b border-[#f5f5f5] px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><span className="text-[11px] font-bold text-[#171717]">적합도 분석</span></div>
          <div className="p-3.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>Job Fit</p>
            <p className="mt-1.5 text-[15px] font-black leading-tight text-[#171717]">진단 결과,<br />가장 잘 맞는 직무 3</p>
            <div className="mt-3 space-y-2.5">
              {[{ k: "백엔드 개발자", v: 96, top: true }, { k: "데이터 엔지니어", v: 88 }, { k: "DevOps 엔지니어", v: 81 }].map((j) => (
                <div key={j.k}>
                  <div className="flex items-center justify-between text-[10px]"><span className="font-bold text-[#171717]">{j.k}</span><span className="font-extrabold tabular-nums" style={{ color: j.top ? MAG : INK }}>{j.v}%</span></div>
                  <div className="mt-1 h-[7px] rounded-full bg-[#f0f0f0]"><div className="h-full rounded-full" style={{ width: `${j.v}%`, background: j.top ? MAG : INK }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10px] font-bold text-[#171717]">핵심 가치</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {["성장지향", "전문성", "자율성"].map((t) => <span key={t} className="rounded-full bg-[#171717] px-2 py-0.5 text-[8px] font-semibold text-white">{t}</span>)}
            </div>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">추천 학습 키워드</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {["Node.js", "SQL", "시스템설계", "Docker", "알고리즘", "REST API", "클라우드"].map((t) => <span key={t} className="rounded-full border border-[#ececec] bg-[#fafafa] px-2 py-0.5 text-[8px] text-[#737373]">{t}</span>)}
            </div>
            <div className="mt-3.5 rounded-[12px] bg-[#fafafa] p-3">
              <p className="text-[9px] font-bold text-[#171717]">다음 단계는 멘토와 함께</p>
              <p className="text-[8px] text-[#737373]">백엔드 현직 멘토 12명 매칭됨</p>
              <div className="mt-2 rounded-[8px] bg-[#171717] py-1.5 text-center text-[9px] font-bold text-white">맞춤 멘토 추천 받기 →</div>
            </div>
          </div>
        </div>
      </Phone>

      {/* 6. 멘토 매칭 · 추천 */}
      <Phone label="멘토 매칭 · 추천">
        <div className="h-full bg-white text-left">
          <div className="border-b border-[#f5f5f5] px-3.5 py-2.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MAG }}>AI Matched</p>
            <p className="text-[14px] font-extrabold text-[#171717]">맞춤 멘토 12명</p>
          </div>
          <div className="space-y-2 p-3.5">
            {[{ nm: "김도현", job: "백엔드 개발자", org: "우아한형제들 · 8년차", rate: "4.9", price: "45,000", match: "96", tags: ["Node.js", "시스템설계"], i: "김" }, { nm: "이서연", job: "프로덕트 디자이너", org: "토스 · 6년차", rate: "4.8", price: "50,000", match: "91", tags: ["UX리서치", "포트폴리오"], i: "이" }, { nm: "박준영", job: "데이터 엔지니어", org: "네이버 · 7년차", rate: "5.0", price: "55,000", match: "88", tags: ["Python", "파이프라인"], i: "박" }].map((m) => (
              <div key={m.nm} className="flex gap-2.5 rounded-[14px] border border-[#ececec] p-2.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#f5f5f5] text-[12px] font-bold text-[#171717]">{m.i}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between"><p className="text-[11px] font-extrabold text-[#171717]">{m.nm}</p><span className="text-[9px] font-extrabold" style={{ color: MAG }}>매치 {m.match}%</span></div>
                  <p className="text-[9px] text-[#404040]">{m.job}</p>
                  <p className="text-[8px] text-[#a3a3a3]">{m.org}</p>
                  <div className="mt-1 flex items-center gap-2 text-[8px] text-[#737373]"><span className="flex items-center gap-0.5"><Star className="h-2 w-2" style={{ fill: MAG, color: MAG }} /> {m.rate}</span><span className="font-bold text-[#171717]">₩{m.price}/회</span></div>
                  <div className="mt-1 flex flex-wrap gap-1">{m.tags.map((t) => <span key={t} className="rounded-full border border-[#ececec] bg-[#fafafa] px-1.5 py-0.5 text-[7px] text-[#737373]">{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* 7. 멘토 프로필 · 예약 */}
      <Phone label="멘토 프로필 · 예약">
        <div className="h-full bg-white text-left">
          <div className="flex items-center justify-between px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><Heart className="h-3.5 w-3.5 text-[#a3a3a3]" /></div>
          <div className="px-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-14 w-14 place-items-center rounded-[16px] bg-[#171717] text-[16px] font-bold text-white">김</span>
              <div><p className="text-[15px] font-extrabold text-[#171717]">김도현</p><p className="text-[9px] text-[#737373]">백엔드 개발자 · 우아한형제들</p><p className="mt-0.5 flex items-center gap-1 text-[8px] text-[#737373]"><Star className="h-2 w-2" style={{ fill: MAG, color: MAG }} /> 4.9 · 리뷰 127</p></div>
            </div>
            <p className="mt-2.5 border-b-[6px] border-[#f5f5f5] pb-3 text-[9px] leading-relaxed text-[#404040]">8년차 백엔드 개발자입니다. 대규모 트래픽 시스템 설계와 신입 개발자 온보딩 경험을 살려 커리어 전환·취업 준비를 현실적으로 도와드립니다.</p>
            <div className="mt-3 flex items-center justify-between"><span className="text-[10px] font-bold text-[#171717]">날짜 선택</span><span className="text-[8px] text-[#a3a3a3]">2026년 6월</span></div>
            <div className="mt-1.5 grid grid-cols-6 gap-1">
              {[{ d: "월", n: "14", off: true }, { d: "화", n: "15" }, { d: "수", n: "16", sel: true }, { d: "목", n: "17" }, { d: "금", n: "18", off: true }, { d: "토", n: "19" }].map((c) => (
                <div key={c.n} className={`rounded-[8px] py-1.5 text-center ${c.sel ? "bg-[#171717] text-white" : c.off ? "text-[#d4d4d4]" : "text-[#171717]"}`}>
                  <p className="text-[7px]">{c.d}</p><p className="text-[11px] font-bold">{c.n}</p>
                  {!c.off && <span className="mx-auto mt-0.5 block h-0.5 w-0.5 rounded-full" style={{ background: c.sel ? "#fff" : MAG }} />}
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] font-bold text-[#171717]">시간 선택</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {["10:00", "11:00", "14:00", "15:00", "16:00", "17:00"].map((t) => (
                <div key={t} className={`rounded-[8px] border py-1.5 text-center text-[9px] font-semibold ${t === "14:00" ? "border-[#171717] bg-[#171717] text-white" : "border-[#e5e5e5] text-[#171717]"}`}>{t}</div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-[#f5f5f5] p-3">
            <div className="flex-1"><p className="text-[7px] text-[#a3a3a3]">60분 · 14:00</p><p className="text-[12px] font-black text-[#171717]">₩45,000</p></div>
            <span className="flex items-center gap-1 rounded-[8px] bg-[#171717] px-4 py-2 text-[9px] font-bold text-white">예약하기 <ArrowRight className="h-2.5 w-2.5" /></span>
          </div>
        </div>
      </Phone>

      {/* 8. 결제 (포트원) */}
      <Phone label="결제 · 포트원">
        <div className="h-full bg-white text-left">
          <div className="flex items-center gap-2 border-b border-[#f5f5f5] px-3.5 py-2.5"><ChevronLeft className="h-3.5 w-3.5 text-[#171717]" /><span className="text-[11px] font-bold text-[#171717]">결제</span></div>
          <div className="p-3.5">
            <div className="flex items-center gap-2 rounded-[12px] bg-[#fafafa] p-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#171717] text-[10px] font-bold text-white">김</span>
              <div><p className="text-[10px] font-bold text-[#171717]">김도현 멘토 · 1:1 상담</p><p className="text-[8px] text-[#a3a3a3]">6/16(수) 14:00 · 60분 · Zoom</p></div>
            </div>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">결제 수단</p>
            <div className="mt-1.5 space-y-1.5">
              {[{ t: "카카오페이", d: "간편결제 · 즉시 할인", sel: true }, { t: "토스페이", d: "토스 앱으로 간편 결제" }, { t: "신용 / 체크카드", d: "국내 모든 카드" }].map((p) => (
                <div key={p.t} className={`flex items-center gap-2 rounded-[10px] p-2.5 ${p.sel ? "border-[1.5px] border-[#171717] bg-[#fafafa]" : "border border-[#e5e5e5]"}`}>
                  <span className={`grid h-3.5 w-3.5 place-items-center rounded-full ${p.sel ? "" : "border-2 border-[#d4d4d4]"}`} style={p.sel ? { border: `4px solid ${MAG}` } : {}} />
                  <div><p className="text-[10px] font-bold text-[#171717]">{p.t}</p><p className="text-[8px] text-[#737373]">{p.d}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[10px] font-bold text-[#171717]">결제 금액</p>
            <div className="mt-1.5 space-y-1 text-[9px]">
              <div className="flex justify-between text-[#404040]"><span>멘토링 60분</span><span>₩45,000</span></div>
              <div className="flex justify-between text-[#404040]"><span>플랫폼 이용료</span><span>₩2,000</span></div>
              <div className="flex justify-between" style={{ color: MAG }}><span>첫 결제 할인</span><span>-₩5,000</span></div>
              <div className="mt-1.5 flex items-center justify-between border-t border-[#e5e5e5] pt-1.5"><span className="text-[10px] font-bold text-[#171717]">총 결제금액</span><span className="text-[13px] font-black text-[#171717]">₩42,000</span></div>
            </div>
            <div className="mt-3.5 rounded-[8px] py-2 text-center text-[10px] font-bold text-white" style={{ background: MAG }}>₩42,000 결제하기</div>
            <p className="mt-1.5 text-center text-[7px] text-[#a3a3a3]">VAT 포함 · 상담 24시간 전 무료 취소</p>
          </div>
        </div>
      </Phone>

    </div>
  );
}
