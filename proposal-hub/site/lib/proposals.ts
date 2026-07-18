export type Proposal = {
  slug: string;
  token: string; // 추측 불가능한 URL 조각 (고객 격리용). 경로 = /<slug>-<token>
  title: string;
  sidebar: string;
  tagline: string;
  category: string;
  amount: string;
  period: string;
};

// 새 제안서 추가법:
//  1) app/<slug>-<token>/page.tsx + components/screens/<slug>.tsx 추가
//  2) 아래 배열에 항목 1개 추가 (token은 openssl rand -hex 3 등으로)
// 지난 제안서 숨기기: 콘솔 화면 카드의 × 버튼(브라우저 저장). 완전 삭제는 폴더+아래 항목 제거 후 재배포.
export const PROPOSALS: Proposal[] = [
  {
    slug: "eden-os",
    token: "9a9ff8",
    title: "철강 제조·유통 통합 운영 시스템(EDEN OS) 구축",
    sidebar: "철강 통합 운영 시스템",
    tagline: "수주 전 예상이익 분석 → 발주·생산·품질(QMS)·출하·수금 → 최종 손익까지 하나로 잇는 철강 전용 운영체계. BH Cutting Plan 절단 최적화(네스팅)·실시간 환율 연동·경영 대시보드. Next.js+FastAPI(Python)+PostgreSQL 신규 구축 · 동작 데모 포함",
    category: "제조·유통 · ERP",
    amount: "4,800만원",
    period: "120일",
  },
  {
    slug: "coaching-pms",
    token: "0877f4",
    title: "B2B 코칭 프로젝트 관리·성과 대시보드 구축",
    sidebar: "코칭 관리 플랫폼",
    tagline: "5역할 RBAC(RLS) + 코칭목표·행동지표 4단계 위저드 + 주간 자기점검·코치 피드백 루프 + 성과 대시보드(KPI·Top10·역량비중·주간추이·엑셀) — Next.js+Supabase 신규 MVP 구축 · 동작 데모 포함",
    category: "코칭 · B2B 플랫폼",
    amount: "700만원",
    period: "60일",
  },
  {
    slug: "lbs-brokerage",
    token: "daf953",
    title: "위치 기반(LBS) 중개 플랫폼 구축",
    sidebar: "LBS 중개 플랫폼",
    tagline: "현재 위치(GPS) 기준 PostGIS 반경 검색 → 카카오맵 매장 정보 → 예약·커뮤니티 → 관리자 CMS(주소→좌표 자동 변환). 웹(PWA)+하이브리드 앱(Android/iOS) 신규 구축 · 동작 데모 포함",
    category: "위치기반 · 플랫폼",
    amount: "1,500만원",
    period: "60일",
  },
  {
    slug: "formfactory",
    token: "eba914",
    title: "FORMFACTORY 행정사 스마트 서면설계 백엔드 구축",
    sidebar: "FORMFACTORY 백엔드 구축",
    tagline: "완성된 프론트에 무너지지 않는 백엔드를 이어붙이는 순수 백엔드(REST API·PostgreSQL·AWS S3) 구축 — LocalStorage 25개 1:1 치환, 2GB S3 다이렉트 업로드, 코어 보안, 파손 제로",
    category: "백엔드 · API",
    amount: "400만원",
    period: "30일",
  },
  {
    slug: "k-tourism-safety-map",
    token: "6716de",
    title: "K-관광안심지도 데이터 시각화 웹 구축",
    sidebar: "K-관광안심지도",
    tagline: "한국관광공사 '유쾌한 참견' 모니터링 데이터(엑셀)를 카카오맵 위에 마커·등급/지역 필터·상세 팝업으로 시각화 + 관리자 엑셀/CSV 대량 업로드(지오코딩·upsert). Next.js + 카카오맵 + Supabase",
    category: "공공 · 지도 시각화",
    amount: "400만원",
    period: "45일",
  },
  {
    slug: "franchise-data",
    token: "2867a7",
    title: "가맹점·식자재 정보 수집 데이터 전산화 시스템",
    sidebar: "가맹점 정보 전산화",
    tagline: "고객이 웹으로 매장·상품(범용/전용)·OEM 입력 → 관리자 통합 조회·필터·검색 → 기존 엑셀 양식(4시트) 그대로 추출. 상품 반복행 그리드 + VAT 자동계산 · 동작 데모 포함",
    category: "데이터 · 전산화",
    amount: "350만원",
    period: "30일",
  },
  {
    slug: "graduate-career",
    token: "6b2973",
    title: "대학 졸업생 취업지원·포트폴리오 아카이빙 플랫폼",
    sidebar: "졸업생 취업지원 플랫폼",
    tagline: "학생·교원·관리자 3역할 RBAC + 포트폴리오 아카이브 + 취업현황·피드백 + 실시간 통계 대시보드 (Next.js + Supabase)",
    category: "교육 · 플랫폼",
    amount: "1,500만원",
    period: "100일",
  },
  {
    slug: "martial-arts-vod",
    token: "227543",
    title: "무술 VOD 교육·용품 커머스 글로벌 플랫폼",
    sidebar: "무술 VOD 플랫폼",
    tagline: "Gracie University형 — VOD 단계별 패키지·기간권 + 실물 이커머스 + 국/영문 다국어 + 해외결제 통합",
    category: "VOD · 커머스",
    amount: "2,200만원",
    period: "75일",
  },
  {
    slug: "tutor-saas",
    token: "7a5828",
    title: "과외 관리 올인원 SaaS",
    sidebar: "과외 SaaS",
    tagline: "브랜드 사이트 + 학생관리 + AI 4단 리포트를 멀티테넌트(tenant_id·RLS)로 통합",
    category: "SaaS · AI",
    amount: "1,400만원",
    period: "60일",
  },
  {
    slug: "ga-commission",
    token: "8ea7c1",
    title: "GA 수수료·시책 통합 정산/대사 시스템",
    sidebar: "GA 정산·대사",
    tagline: "30개 원수사 엑셀 동적 매핑·룰엔진·대사·월마감 자동화 백오피스",
    category: "정산 · 핀테크",
    amount: "2,500만원",
    period: "90일",
  },
  {
    slug: "kr-jp-medical",
    token: "4e8796",
    title: "한·일 병원 정보·예약 플랫폼 MVP",
    sidebar: "한·일 병원 예약",
    tagline: "성형·치과 병원 정보 제공 + 예약 접수, 다국어·3역할·최고관리자 콘솔",
    category: "플랫폼 · 다국어",
    amount: "800만원",
    period: "45일",
  },
  {
    slug: "donation-pledge",
    token: "571edb",
    title: "대학 발전기금 전자 기부약정서 PWA",
    sidebar: "전자 기부약정서",
    tagline: "태블릿 입력폼 + 전자서명 + 원본 동일 PDF 자동생성 + 관리자",
    category: "공공 · 서식",
    amount: "250만원",
    period: "20일",
  },
];
