import * as XLSX from "xlsx";
import { ACTION_STATUS, GRADES, IRR_TYPES, type Alias, type BatchDelta, type Site } from "./data";
import { resolveSite, type MatchKind } from "./normalize";

export const UPLOAD_HEADERS = [
  "일자",
  "현장명",
  "지적유형",
  "위험등급",
  "지적내용",
  "건수",
  "조치상태",
  "확인자",
] as const;

const PEOPLE = ["김○○ 안전관리자", "이○○ 안전기사", "최○○ 공무담당", "한○○ 공사팀장", "서○○ 감독"];

const CONTENTS = [
  "3층 계단 개구부 안전난간 결속 불량",
  "이동식 사다리 미끄럼방지 패드 파손",
  "용접 작업 중 불티방지포 미설치",
  "고소작업대 안전대 부착설비 미고정",
  "배전반 커버 개방 상태 방치",
  "자재 적치 높이 기준 초과",
  "클린룸 반입 자재 모서리 보호캡 누락",
  "가설통로 조도 부족 구간 발생",
  "지게차 후방 경광등 미작동",
  "화기작업 허가서 미게시",
  "안전모 턱끈 미체결 작업자 확인",
  "밀폐공간 산소농도 측정기록 누락",
  "그라인더 방호덮개 임의 제거",
  "전선 피복 손상부 절연테이프 임시 조치",
  "슬링벨트 마모 한계 초과 사용",
  "달비계 로프 이중화 미적용",
  "소화기 압력게이지 불량",
  "굴착면 기울기 기준 미준수",
  "타워크레인 신호수 배치 미흡",
  "폐자재 집하장 통로 점유",
];

const SITE_FORMS_CLEAN = [
  "평택 하이테크 2현장",
  "평택하이테크2현장",
  "평택 하이테크2현장 (신축)",
  "평택 하이테크 2현장 ",
];

function d(day: number) {
  return `2026-07-${String(day).padStart(2, "0")}`;
}

function cleanRows(): string[][] {
  const rows: string[][] = [];
  for (let i = 0; i < 28; i++) {
    rows.push([
      d((i % 27) + 1),
      SITE_FORMS_CLEAN[i % SITE_FORMS_CLEAN.length],
      IRR_TYPES[i % IRR_TYPES.length],
      GRADES[i % GRADES.length],
      CONTENTS[i % CONTENTS.length],
      "1",
      ACTION_STATUS[i % ACTION_STATUS.length],
      PEOPLE[i % PEOPLE.length],
    ]);
  }
  return rows;
}

function dirtyRows(): string[][] {
  const rows = cleanRows();
  rows[3] = [d(4), "평택 하이테크 2현장", "설비점검", "중", "컨베이어 비상정지 스위치 표식 미부착", "1", "조치중", PEOPLE[1]];
  rows[7] = [d(8), "평택 HT2 신축현장", "고소작업", "상", "외부 비계 발판 고정핀 누락", "1", "미조치", PEOPLE[2]];
  rows[11] = [d(12), "평택 하이테크 2현장", "정리돈", "하", "자재창고 통로 폭 미확보", "1", "조치완료", PEOPLE[0]];
  rows[15] = [d(16), "평택 하이테크 2현장", "개인보호구", "중", "보안경 미착용 작업자 적발", "다섯", "조치완료", PEOPLE[3]];
  rows[19] = [d(20), "", "화기·전기", "상", "가스용기 전도방지 조치 미흡", "1", "조치중", PEOPLE[4]];
  rows[23] = [d(24), "평택 하이테크 2현장", "작업방법", "최상", "중량물 2인 1조 미준수", "1", "조치완료", ""];
  rows.push([d(28), "평택 하이테크 2현장", "설비·기계", "중", "펌프 커플링 방호커버 미설치", "2", "조치중", PEOPLE[0]]);
  rows.push([d(29), "평택 하이테크 2현장", "고소작업", "하", "안전난간 상부 레일 높이 미달", "1", "조치완료", PEOPLE[1]]);
  return rows;
}

function toWorkbook(rows: string[][]) {
  const aoa = [UPLOAD_HEADERS as unknown as string[], ...rows];
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = [{ wch: 12 }, { wch: 24 }, { wch: 12 }, { wch: 10 }, { wch: 38 }, { wch: 7 }, { wch: 11 }, { wch: 16 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "불합리 발생 대장");
  return wb;
}

export function downloadSample(kind: "clean" | "dirty") {
  const wb = toWorkbook(kind === "clean" ? cleanRows() : dirtyRows());
  const name =
    kind === "clean"
      ? "불합리발생대장_평택하이테크2현장_202607.xlsx"
      : "불합리발생대장_평택하이테크2현장_202607_오류포함.xlsx";
  XLSX.writeFile(wb, name);
}

export async function readWorkbook(file: File): Promise<string[][]> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  if (!ws) return [];
  const aoa = XLSX.utils.sheet_to_json<string[]>(ws, { header: 1, raw: false, defval: "" });
  const body = aoa.slice(1).filter((r) => r.some((c) => String(c ?? "").trim() !== ""));
  return body.map((r) => UPLOAD_HEADERS.map((_, i) => String(r[i] ?? "").trim()));
}

export type ErrReason = "필수값 누락" | "형식 오류" | "미등록 코드값" | "미매핑 현장명" | "권한 없는 현장";

export type RowError = { column: string; value: string; reason: ErrReason };

export type ParsedRow = {
  rowNo: number;
  date: string;
  siteInput: string;
  siteCode: string | null;
  standardName: string | null;
  matchedBy: MatchKind | null;
  type: string;
  grade: string;
  title: string;
  count: number;
  status: string;
  owner: string;
  errors: RowError[];
};

const DATE_RE = /^\d{4}[-./]\d{1,2}[-./]\d{1,2}$/;

function isoDate(v: string): string | null {
  if (!DATE_RE.test(v)) return null;
  const [y, m, d2] = v.split(/[-./]/).map((n) => parseInt(n, 10));
  if (m < 1 || m > 12 || d2 < 1 || d2 > 31) return null;
  return `${y}-${String(m).padStart(2, "0")}-${String(d2).padStart(2, "0")}`;
}

export function validateRows(
  rows: string[][],
  sites: Site[],
  aliases: Alias[],
  allowedSite: string | null,
): ParsedRow[] {
  return rows.map((r, i) => {
    const [rawDate, siteInput, type, grade, title, count, status, owner] = r;
    const errors: RowError[] = [];

    const date = isoDate(rawDate);
    if (!rawDate) errors.push({ column: "일자", value: "(빈 값)", reason: "필수값 누락" });
    else if (!date) errors.push({ column: "일자", value: rawDate, reason: "형식 오류" });

    let siteCode: string | null = null;
    let standardName: string | null = null;
    let matchedBy: MatchKind | null = null;
    if (!siteInput) {
      errors.push({ column: "현장명", value: "(빈 값)", reason: "필수값 누락" });
    } else {
      const hit = resolveSite(siteInput, sites, aliases);
      if (!hit) {
        errors.push({ column: "현장명", value: siteInput, reason: "미매핑 현장명" });
      } else {
        siteCode = hit.code;
        standardName = hit.standardName;
        matchedBy = hit.matchedBy;
        if (allowedSite && hit.code !== allowedSite) {
          errors.push({ column: "현장명", value: siteInput, reason: "권한 없는 현장" });
        }
      }
    }

    if (!type) errors.push({ column: "지적유형", value: "(빈 값)", reason: "필수값 누락" });
    else if (!IRR_TYPES.includes(type as (typeof IRR_TYPES)[number]))
      errors.push({ column: "지적유형", value: type, reason: "미등록 코드값" });

    if (!grade) errors.push({ column: "위험등급", value: "(빈 값)", reason: "필수값 누락" });
    else if (!GRADES.includes(grade as (typeof GRADES)[number]))
      errors.push({ column: "위험등급", value: grade, reason: "미등록 코드값" });

    if (!title) errors.push({ column: "지적내용", value: "(빈 값)", reason: "필수값 누락" });

    const n = Number(String(count).replace(/,/g, ""));
    if (!count) errors.push({ column: "건수", value: "(빈 값)", reason: "필수값 누락" });
    else if (!Number.isFinite(n) || n <= 0) errors.push({ column: "건수", value: String(count), reason: "형식 오류" });

    if (!status) errors.push({ column: "조치상태", value: "(빈 값)", reason: "필수값 누락" });
    else if (!ACTION_STATUS.includes(status as (typeof ACTION_STATUS)[number]))
      errors.push({ column: "조치상태", value: status, reason: "미등록 코드값" });

    if (!owner) errors.push({ column: "확인자", value: "(빈 값)", reason: "필수값 누락" });

    return {
      rowNo: i + 2,
      date: date ?? rawDate,
      siteInput,
      siteCode,
      standardName,
      matchedBy,
      type,
      grade,
      title,
      count: Number.isFinite(n) ? n : 0,
      status,
      owner,
      errors,
    };
  });
}

export function buildDelta(rows: ParsedRow[]): BatchDelta {
  const byType: Record<string, number> = {};
  const byGrade: Record<string, number> = {};
  let irrational = 0;
  for (const r of rows) {
    irrational += r.count;
    byType[r.type] = (byType[r.type] ?? 0) + r.count;
    byGrade[r.grade] = (byGrade[r.grade] ?? 0) + r.count;
  }
  return { irrational, byType, byGrade };
}

export function detectPeriod(rows: ParsedRow[]): { year: number; month: number } | null {
  const tally = new Map<string, number>();
  for (const r of rows) {
    const m = /^(\d{4})-(\d{2})/.exec(r.date);
    if (!m) continue;
    const k = `${m[1]}-${m[2]}`;
    tally.set(k, (tally.get(k) ?? 0) + 1);
  }
  const top = [...tally.entries()].sort((a, b) => b[1] - a[1])[0];
  if (!top) return null;
  const [y, mo] = top[0].split("-");
  return { year: Number(y), month: Number(mo) };
}

export function detectSite(rows: ParsedRow[]): string | null {
  const tally = new Map<string, number>();
  for (const r of rows) if (r.siteCode) tally.set(r.siteCode, (tally.get(r.siteCode) ?? 0) + 1);
  return [...tally.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}
