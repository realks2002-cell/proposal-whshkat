export type Role = "영업사원" | "팀장" | "관리자";

export type LeadStatus =
  | "신규"
  | "상담중"
  | "부재"
  | "견적발송"
  | "계약완료"
  | "계약취소"
  | "진행의사없음"
  | "결번·중복";

export type CallResult =
  | "통화성공"
  | "1차부재"
  | "2차부재"
  | "3차부재"
  | "상담중"
  | "진행의사없음";

export type EventType =
  | "유입"
  | "배정"
  | "통화"
  | "상담"
  | "견적"
  | "오픈"
  | "획득"
  | "계약"
  | "취소"
  | "종결";

export type OpenReason = "3차부재" | "7일 무접촉";

export type DeliveryStatus = "출고대기" | "출고완료" | "계약취소";

export interface Rep {
  id: string;
  name: string;
  team: string;
  role: Role;
  phone: string;
  dailyLimit: number;
  active: boolean;
  joinedAt: string;
}

export interface Media {
  id: string;
  name: string;
  channel: string;
  spend: number;
  active: boolean;
}

export interface Campaign {
  id: string;
  code: string;
  name: string;
  mediaId: string;
  spend: number;
}

export interface LeadEvent {
  id: string;
  at: string;
  ts: number;
  type: EventType;
  repId: string | null;
  text: string;
  result?: CallResult;
  reason?: OpenReason;
  mode?: "자동배정" | "수동배정" | "오픈DB 획득";
}

export interface Contract {
  product: "장기렌트" | "운용리스";
  car: string;
  term: number;
  deposit: number;
  monthly: number;
  commission: number;
  signedAt: string;
  delivery: DeliveryStatus;
  cancelReason?: string;
  repId: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  car: string;
  mediaId: string;
  campaignId: string;
  createdAt: string;
  createdTs: number;
  firstRepId: string;
  repId: string | null;
  status: LeadStatus;
  valid: boolean;
  absent: number;
  openCount: number;
  openReason: OpenReason | null;
  isOpen: boolean;
  openedAt: string | null;
  nextCallAt: string | null;
  memo: string;
  events: LeadEvent[];
  contract: Contract | null;
}

export interface AuditLog {
  id: string;
  at: string;
  user: string;
  target: string;
  action: string;
  before: string;
  after: string;
}

export interface Settings {
  openAbsentStage: number;
  openIdleDays: number;
  openRunAt: string;
  defaultDailyLimit: number;
  autoAssignMode: "순번제" | "실적가중";
}

export interface DB {
  reps: Rep[];
  media: Media[];
  campaigns: Campaign[];
  leads: Lead[];
  logs: AuditLog[];
  settings: Settings;
  statuses: { name: LeadStatus; color: string; order: number; countAsWorking: boolean }[];
  me: string;
  picksToday: Record<string, number>;
  seq: number;
}
