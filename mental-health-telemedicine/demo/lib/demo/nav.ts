export type Screen =
  | { k: "home" }
  | { k: "doctor"; id: string }
  | { k: "booking"; id: string }
  | { k: "intake" }
  | { k: "payment" }
  | { k: "booked" }
  | { k: "call"; bookingId: string }
  | { k: "callEnd"; bookingId: string }
  | { k: "prescriptions" }
  | { k: "pharmacy" }
  | { k: "review"; bookingId: string }
  | { k: "my" };

export type Draft = {
  doctorId: string;
  type: "초진" | "재진";
  date: string;
  time: string;
  symptoms: string[];
  meds: string;
  concern: string;
  cardId: string;
};

export const emptyDraft: Draft = {
  doctorId: "",
  type: "초진",
  date: "",
  time: "",
  symptoms: [],
  meds: "복용 중인 약 없음",
  concern: "",
  cardId: "c1",
};

export const PATIENT = { name: "윤가영", age: 31 };
