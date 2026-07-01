# 제안서 정본 베이스 (_proposal-base)

이 폴더(`_proposal-base`)는 **모든 위시켓 제안서의 정본 베이스**입니다.
새 제안서를 만들 때 이 폴더를 통째로 복제한 뒤, **구조·디자인·표준 섹션은 그대로 두고 텍스트·데이터 상수만 교체**합니다.
도메인(필라테스 등) 특정 내용은 모두 중립 플레이스홀더(`— 교체`, `OO`, `[ ... ]`)로 비워져 있습니다.

> 디자인/팔레트/컴포넌트(GlowCard · GridPattern · ReportCircle · Section · Eyebrow), `globals.css`,
> 블루 `#1D4ED8` · 틸 `#0F766E` · 마젠타 `#d43e76` 토큰은 **절대 변경하지 않습니다.**

## 포함된 표준 섹션 (순서 고정)

`site/app/page.tsx` 한 페이지에 아래 섹션이 순서대로 들어 있습니다.

1. **Hero** — Eyebrow / H1 / 과업 이해 한 줄 / KPI 4칸(총기간·견적·스택·핵심)
2. **Core Features** — 기능 모듈 4종 (FEATURES)
3. **End-to-End Flow** — 핵심 흐름 5단계 (FLOW)
4. **Stack & Design** — 기술 스택 6종(STACK) + 모바일 화면 목업(AppScreens)
5. **Timeline** — 개발 일정·마일스톤 W1~W6 (TIMELINE)
6. **Management & Reporting** — "이렇게 관리하고 보고합니다" 보고 섹션 (기본 포함)
   - REPORT_POINTS(실시간 대시보드·실데이터 보고·주간 정기보고·품질/리스크 가시화)
   - 원형 차트 4종(전체 진척률·작업 상태·주별 진행·단계별 완료율, 순수 CSS)
   - 차트 수치는 "실제 제공되는 진행 리포트 예시" 더미값 (도메인 무관, 그대로 유지)
7. **Scope** — 작업 범위 & 산출물 (SCOPE_IN)
8. **Estimate** — 견적 5줄 + 총액 (항목명/금액 플레이스홀더)
9. **Collaboration** — 협업·소통 채널(CHANNELS) + **단계별 고객 확인 6단계**(STEP_CONFIRM, 기본 포함)
10. **After Service** — 납품 후 유지보수 6항목(품질보증·무료업그레이드·서버호스팅·유지관리·역제안·고도화). **도메인 무관 표준이므로 그대로 사용**
11. **footer**

> Management & Reporting(보고 섹션)과 Collaboration(협업·단계별 고객확인) 섹션은 **모든 제안서에 기본 포함**됩니다.

## 함께 들어 있는 텍스트 제안서

- `../wishket-text-proposal.txt` — 위시켓 입력창용 텍스트 제안서 서식(회사소개·기능 구현 방식·기술스택·유사 프로젝트·협업·납기관리 6단계). 도메인 부분만 플레이스홀더로 비워져 있음.

## 사용법

1. **폴더 복제** — `_proposal-base`를 새 제안서 폴더로 복사 (예: `~/Desktop/Task/Proposal/<프로젝트>/`)
2. **내용 교체** — `app/page.tsx`의 상수(FEATURES · FLOW · STACK · TIMELINE · SCOPE_IN · 견적 배열 · STEP_CONFIRM)와 Hero/nav/footer 텍스트, `app/layout.tsx`의 metadata를 실제 프로젝트 내용으로 교체. `../wishket-text-proposal.txt`도 함께 교체.
   - 차트 더미 수치(WEEK_BARS · STAGE_BARS · 68% 등), REPORT_POINTS, CHANNELS, After Service 6항목은 **건드리지 않음**
   - `AppScreens`(모바일 화면 목업)는 프로젝트에 맞춰 화면 내용을 교체하거나 다른 시안으로 대체
3. **빌드 & 확인**
   ```bash
   cd site
   pnpm install
   pnpm build
   open http://localhost:3000   # 또는 pnpm dev 후 접속
   ```
4. 배포는 **사용자 승인 후 별도로** 진행 (자동 배포 금지)
