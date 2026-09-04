# CoachHub 데모 — 확정 컬러 토큰 (Blue · 신뢰)

사용자 승인 색: **Blue** (2026-07-12 선택). 바이올렛 폐기. 이 토큰으로만 데모 재제작.

## globals.css 토큰
```css
:root {
  /* 브랜드 */
  --primary: #2563EB;        /* Primary (주요 액션·강조) */
  --primary-hover: #1D4ED8;  /* Primary hover */
  --accent: #0EA5E9;         /* Accent (sky) */

  /* 중립 (slate 틴트) */
  --bg: #FFFFFF;             /* 앱/페이지 배경 */
  --surface: #FFFFFF;        /* 카드 표면 */
  --soft: #EFF4FF;           /* 소프트 배경(연한 블루) */
  --line: #E2E8F5;           /* 보더·구분선 */
  --muted: #64748B;          /* 보조 텍스트 (slate-500) */
  --ink: #0F172A;            /* 본문 텍스트 (slate-900) */

  /* 기능색 */
  --success: #10B981;        /* 성공 (emerald) */
  --warning: #F59E0B;        /* 경고 (amber) */
  --danger:  #EF4444;        /* 위험 (red) */
  --info:    #2563EB;        /* 정보 (primary 톤) */

  /* 포커스 링 */
  --ring: #93C5FD;           /* blue-300 */
}
```

## 대비 검증
- ink(#0F172A) on bg(#FFFFFF): AAA
- muted(#64748B) on bg(#FFFFFF): ~4.6:1 AA(본문 통과)
- #FFFFFF on primary(#2563EB): ~4.5:1 AA(버튼 글자 통과)
- ring 3px는 소프트/흰 배경 모두 식별 가능

## 규칙
- 진행바·도넛·강조·활성 상태 = primary. 표 숫자 우측정렬·tabular-nums.
- 기능색은 의미 고정: 성공 emerald / 경고 amber / 위험 red.
- 컴포넌트에 raw hex 금지 → 토큰(var) 참조.
