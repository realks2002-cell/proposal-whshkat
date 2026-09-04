"use client";

import { useState } from "react";
import { Phone, TabBar } from "@/components/demo/app/phone";
import { HomeScreen } from "@/components/demo/app/home";
import { DoctorDetail } from "@/components/demo/app/doctor-detail";
import { BookingScreen } from "@/components/demo/app/booking";
import { IntakeScreen } from "@/components/demo/app/intake";
import { PaymentScreen } from "@/components/demo/app/payment";
import { BookedScreen, CallEndScreen } from "@/components/demo/app/result";
import { CallScreen } from "@/components/demo/app/call";
import { PrescriptionsScreen } from "@/components/demo/app/prescriptions";
import { PharmacyScreen } from "@/components/demo/app/pharmacy";
import { ReviewScreen } from "@/components/demo/app/review";
import { MyPageScreen } from "@/components/demo/app/mypage";
import { useDemo } from "@/lib/demo/store";
import { DOCTORS, type Booking } from "@/lib/demo/data";
import { emptyDraft, PATIENT, type Draft, type Screen } from "@/lib/demo/nav";
import { uid } from "@/lib/demo/util";

const TAB_KEYS = ["home", "prescriptions", "pharmacy", "my"];

export default function UserApp() {
  const { bookings, addBooking, addPayment, notify } = useDemo();
  const [screen, setScreen] = useState<Screen>({ k: "home" });
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [lastId, setLastId] = useState<string | null>(null);

  const find = (id: string | null): Booking | undefined => bookings.find((b) => b.id === id);

  const pay = () => {
    const d = DOCTORS.find((x) => x.id === draft.doctorId)!;
    const fee = draft.type === "초진" ? d.firstFee : d.followFee;
    const id = uid("b");
    addBooking({
      id,
      doctorId: d.id,
      doctorName: d.name,
      hospital: d.hospital,
      patientName: PATIENT.name,
      patientAge: PATIENT.age,
      type: draft.type,
      date: draft.date,
      time: draft.time,
      minutes: draft.type === "초진" ? 30 : 15,
      fee,
      status: "확정",
      paid: true,
      intake: { symptoms: draft.symptoms, meds: draft.meds, concern: draft.concern },
    });
    addPayment({
      id: uid("pay"),
      at: "2026-08-31 09:41",
      patientName: PATIENT.name,
      doctorName: d.name,
      kind: "결제",
      amount: fee,
      method: "신한카드 4412",
      bookingId: id,
    });
    setLastId(id);
    notify("결제가 완료되었습니다");
    setScreen({ k: "booked" });
  };

  const tabKey = TAB_KEYS.includes(screen.k) ? screen.k : screen.k === "doctor" || screen.k === "booking" ? "home" : "";
  const showTabs = TAB_KEYS.includes(screen.k);

  return (
    <Phone tone={screen.k === "call" ? "dark" : "light"} tabbar={showTabs ? <TabBar current={tabKey} go={(k) => setScreen({ k } as Screen)} /> : undefined}>
      {screen.k === "home" && (
        <HomeScreen
          onPick={(id) => {
            setDraft({ ...emptyDraft, doctorId: id });
            setScreen({ k: "doctor", id });
          }}
        />
      )}

      {screen.k === "doctor" && (
        <DoctorDetail
          id={screen.id}
          onBack={() => setScreen({ k: "home" })}
          onBook={() => setScreen({ k: "booking", id: screen.id })}
        />
      )}

      {screen.k === "booking" && (
        <BookingScreen
          draft={draft}
          setDraft={setDraft}
          onBack={() => setScreen({ k: "doctor", id: draft.doctorId })}
          onNext={() => setScreen({ k: "intake" })}
        />
      )}

      {screen.k === "intake" && (
        <IntakeScreen
          draft={draft}
          setDraft={setDraft}
          onBack={() => setScreen({ k: "booking", id: draft.doctorId })}
          onNext={() => setScreen({ k: "payment" })}
        />
      )}

      {screen.k === "payment" && (
        <PaymentScreen draft={draft} setDraft={setDraft} onBack={() => setScreen({ k: "intake" })} onPaid={pay} />
      )}

      {screen.k === "booked" && find(lastId) && (
        <BookedScreen
          booking={find(lastId)!}
          onCall={() => setScreen({ k: "call", bookingId: lastId! })}
          onMy={() => setScreen({ k: "my" })}
        />
      )}

      {screen.k === "call" && find(screen.bookingId) && (
        <CallScreen
          booking={find(screen.bookingId)!}
          onEnd={() => setScreen({ k: "callEnd", bookingId: screen.bookingId })}
        />
      )}

      {screen.k === "callEnd" && find(screen.bookingId) && (
        <CallEndScreen
          booking={find(screen.bookingId)!}
          onReview={() => setScreen({ k: "review", bookingId: screen.bookingId })}
          onPrescription={() => setScreen({ k: "prescriptions" })}
          onHome={() => setScreen({ k: "home" })}
        />
      )}

      {screen.k === "review" && find(screen.bookingId) && (
        <ReviewScreen
          booking={find(screen.bookingId)!}
          onBack={() => setScreen({ k: "my" })}
          onDone={() => setScreen({ k: "my" })}
        />
      )}

      {screen.k === "prescriptions" && <PrescriptionsScreen onPharmacy={() => setScreen({ k: "pharmacy" })} />}

      {screen.k === "pharmacy" && <PharmacyScreen />}

      {screen.k === "my" && (
        <MyPageScreen
          onCall={(b) => setScreen({ k: "call", bookingId: b.id })}
          onReview={(b) => setScreen({ k: "review", bookingId: b.id })}
        />
      )}
    </Phone>
  );
}
