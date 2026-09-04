"use client";

import { useState } from "react";
import { Download, FileText, Check } from "lucide-react";
import { AppBar } from "./phone";
import { Button, Card, Badge } from "@/components/demo/ui";
import { useDemo } from "@/lib/demo/store";
import { korDate } from "@/lib/demo/util";
import { PATIENT } from "@/lib/demo/nav";

export function PrescriptionsScreen({ onPharmacy }: { onPharmacy: () => void }) {
  const { prescriptions, notify } = useDemo();
  const [saved, setSaved] = useState<string[]>([]);
  const mine = prescriptions.filter((p) => p.patientName === PATIENT.name);

  return (
    <div>
      <AppBar title="처방전" />
      <div className="space-y-3 px-4 py-4">
        {mine.map((p) => (
          <Card key={p.id} className="overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line bg-page px-4 py-3">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-[14px] font-bold">처방전</span>
              <Badge tone="success" className="ml-auto">발급 완료</Badge>
            </div>
            <div className="px-4 py-3">
              <div className="grid grid-cols-2 gap-y-1.5 text-[12px]">
                <Meta label="발행일" value={korDate(p.issuedAt)} />
                <Meta label="환자" value={p.patientName} />
                <Meta label="의사" value={p.doctorName} />
                <Meta label="의료기관" value={p.hospital} />
              </div>

              <div className="mt-3 space-y-2">
                {p.items.map((it, i) => (
                  <div key={i} className="rounded-[12px] border border-line p-3">
                    <p className="text-[14px] font-bold">{it.product}</p>
                    <p className="text-[12px] text-muted">{it.ingredient}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[12px]">
                      <span className="rounded-[8px] bg-soft px-2 py-1 font-semibold">1회 {it.dose}</span>
                      <span className="rounded-[8px] bg-soft px-2 py-1 font-semibold">{it.freq}</span>
                      <span className="rounded-[8px] bg-soft px-2 py-1 font-semibold">{it.days}일분</span>
                    </div>
                  </div>
                ))}
              </div>

              {p.note && (
                <p className="mt-3 rounded-[12px] bg-primary-soft px-3 py-2.5 text-[12px] leading-relaxed text-primary">
                  {p.note}
                </p>
              )}

              <div className="mt-3 flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => { setSaved((s) => [...s, p.id]); notify("처방전을 기기에 저장했습니다"); }}
                  disabled={saved.includes(p.id)}
                >
                  {saved.includes(p.id) ? <><Check className="h-4 w-4" />저장됨</> : <><Download className="h-4 w-4" />저장하기</>}
                </Button>
                <Button className="flex-1" onClick={onPharmacy}>약국 찾기</Button>
              </div>
            </div>
          </Card>
        ))}

        {mine.length === 0 && (
          <div className="rounded-[16px] border border-dashed border-line px-4 py-14 text-center">
            <FileText className="mx-auto h-8 w-8 text-line" />
            <p className="mt-3 text-[14px] font-semibold">아직 받은 처방전이 없습니다</p>
            <p className="mt-1 text-[13px] text-muted">상담이 끝나면 이곳에 도착합니다</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-muted">{label}</span>
      <span className="block font-semibold text-ink">{value}</span>
    </div>
  );
}
