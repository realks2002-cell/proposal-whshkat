import type { Submission, ProductRow, OemRow } from "./types";

function p(partial: Partial<ProductRow> & { id: string; kind: ProductRow["kind"]; name: string }): ProductRow {
  return {
    spec: "",
    tax: "과세",
    supplier: "",
    brand: "",
    orderUnit: "",
    leadTime: "",
    monthlyUsage: "",
    price: "",
    boxQty: "",
    storeOrderUnit: "",
    storage: "냉동",
    hqPriceExVat: "",
    sellPriceExVat: "",
    ...partial,
  };
}

function o(partial: Partial<OemRow> & { id: string; name: string }): OemRow {
  return {
    currentUsage: "",
    recipe: "",
    requestPrice: "",
    extraRequest: "",
    ...partial,
  };
}

export const SEED: Submission[] = [
  {
    id: "sub-happykimbap-gangnam",
    submittedAt: "2026-06-28T09:12:00.000Z",
    attachedFileName: "행복김밥_강남점_품목표.xlsx",
    store: {
      ownership: "가맹",
      storeName: "행복김밥 강남점",
      insurance: "서울보증보험 5,000만원",
      avgSales: "48,000,000",
      address: "서울특별시 강남구 테헤란로 152, 1층",
      email: "gangnam@happykimbap.co.kr",
      lock: "디지털 도어락 (S-100)",
      bizNo: "214-81-45123",
      ceo: "김민수",
      storePhone: "02-538-1245",
      managerPhone: "010-2345-6789",
      paymentDate: "2026-07-25",
      note: "점심 피크 물량 많음. 김·계란 리드타임 짧게 요청.",
    },
    products: [
      p({ id: "p1", kind: "범용", supplier: "대상㈜", brand: "청정원", name: "구운김 (전장)", spec: "속/100매", orderUnit: "속", leadTime: "1일", monthlyUsage: "80", price: "9800", tax: "과세" }),
      p({ id: "p2", kind: "범용", supplier: "CJ프레시웨이", brand: "백설", name: "맛술 (미림)", spec: "PT/1.8L", orderUnit: "PT", leadTime: "2일", monthlyUsage: "12", price: "6400", tax: "과세" }),
      p({ id: "p3", kind: "범용", supplier: "농협하나로", brand: "-", name: "단무지 (김밥용)", spec: "BOX/10kg", orderUnit: "BOX", leadTime: "1일", monthlyUsage: "20", price: "18500", tax: "면세" }),
      p({ id: "p4", kind: "전용", name: "행복특제 참기름소스", spec: "PK/500g", boxQty: "20", storeOrderUnit: "PK", storage: "실온", tax: "과세", hqPriceExVat: "3200", sellPriceExVat: "4500" }),
      p({ id: "p5", kind: "전용", name: "냉동 유부초밥 세트", spec: "PK/1kg", boxQty: "10", storeOrderUnit: "PK", storage: "냉동", tax: "과세", hqPriceExVat: "5800", sellPriceExVat: "7900" }),
      p({ id: "p6", kind: "범용", supplier: "동원F&B", brand: "동원", name: "참치 (라이트 스탠다드)", spec: "CAN/1.88kg", orderUnit: "CAN", leadTime: "2일", monthlyUsage: "24", price: "12900", tax: "과세" }),
    ],
    oems: [
      o({ id: "oem1", name: "행복 김밥 전용 단무지", currentUsage: "월 20BOX", recipe: "무 90%, 정제염, 빙초산, 치자색소. 아삭한 식감 유지 (당도 Brix 8)", requestPrice: "16,500원/BOX", extraRequest: "무첨가 색소 옵션도 검토 요청" }),
      o({ id: "oem2", name: "특제 김밥 참기름", currentUsage: "월 40PK", recipe: "국산 참깨 100% 압착, 산가 1.5 이하", requestPrice: "3,000원/PK", extraRequest: "500g 파우치 포장 통일" }),
    ],
  },
  {
    id: "sub-cheonwoo-chicken-hq",
    submittedAt: "2026-07-02T14:40:00.000Z",
    attachedFileName: "천우치킨_본점_식자재.xlsx",
    store: {
      ownership: "직영",
      storeName: "천우치킨 본점",
      insurance: "직영 (해당없음)",
      avgSales: "72,000,000",
      address: "경기도 성남시 분당구 판교역로 235, 2층",
      email: "hq@cheonwoo.kr",
      lock: "지문 인식 도어락",
      bizNo: "129-86-77210",
      ceo: "박정호",
      storePhone: "031-702-8800",
      managerPhone: "010-8812-3300",
      paymentDate: "2026-07-31",
      note: "신메뉴 테스트 매장. 소스류 전용 품목 다수.",
    },
    products: [
      p({ id: "p1", kind: "전용", name: "천우 시그니처 양념소스", spec: "PK/2kg", boxQty: "6", storeOrderUnit: "PK", storage: "냉장", tax: "과세", hqPriceExVat: "7400", sellPriceExVat: "9800" }),
      p({ id: "p2", kind: "전용", name: "오징어(다리)튀김가루", spec: "PK/1kg", boxQty: "12", storeOrderUnit: "PK", storage: "실온", tax: "과세", hqPriceExVat: "2600", sellPriceExVat: "3600" }),
      p({ id: "p3", kind: "전용", name: "냉동 순살 염지육", spec: "BOX/10kg", boxQty: "1", storeOrderUnit: "BOX", storage: "냉동", tax: "면세", hqPriceExVat: "42000", sellPriceExVat: "48000" }),
      p({ id: "p4", kind: "범용", supplier: "삼양사", brand: "삼양", name: "튀김유 (대두)", spec: "CAN/18L", orderUnit: "CAN", leadTime: "2일", monthlyUsage: "40", price: "38900", tax: "과세" }),
      p({ id: "p5", kind: "범용", supplier: "오뚜기", brand: "오뚜기", name: "치킨무", spec: "BOX/10kg", orderUnit: "BOX", leadTime: "1일", monthlyUsage: "30", price: "17800", tax: "면세" }),
      p({ id: "p6", kind: "범용", supplier: "롯데칠성", brand: "펩시", name: "콜라 (355ml)", spec: "BOX/24EA", orderUnit: "BOX", leadTime: "1일", monthlyUsage: "50", price: "16200", tax: "과세" }),
      p({ id: "p7", kind: "전용", name: "천우 마늘간장 베이스", spec: "PK/1.5kg", boxQty: "8", storeOrderUnit: "PK", storage: "냉장", tax: "과세", hqPriceExVat: "5100", sellPriceExVat: "6800" }),
    ],
    oems: [
      o({ id: "oem1", name: "천우 시그니처 양념소스", currentUsage: "월 60PK", recipe: "고추장 베이스, 물엿·마늘·생강, 청양 5%. 매운맛 3단계 중 2단계", requestPrice: "7,000원/PK", extraRequest: "2kg 파우치 유지, 유통기한 12개월 이상" }),
    ],
  },
  {
    id: "sub-namu-cafe-hongdae",
    submittedAt: "2026-07-04T11:05:00.000Z",
    attachedFileName: "",
    store: {
      ownership: "가맹",
      storeName: "나무카페 홍대점",
      insurance: "SGI서울보증 3,000만원",
      avgSales: "31,500,000",
      address: "서울특별시 마포구 양화로 63, 3층",
      email: "hongdae@namucafe.com",
      lock: "번호키 (임대주 관리)",
      bizNo: "105-92-33471",
      ceo: "이서연",
      storePhone: "02-322-7788",
      managerPhone: "010-5566-1212",
      paymentDate: "2026-07-20",
      note: "원두·디저트 위주. 냉장 보관 품목 검수 철저.",
    },
    products: [
      p({ id: "p1", kind: "범용", supplier: "동서식품", brand: "맥심", name: "에스프레소 원두 (블렌드A)", spec: "PK/1kg", orderUnit: "PK", leadTime: "3일", monthlyUsage: "35", price: "14500", tax: "과세" }),
      p({ id: "p2", kind: "범용", supplier: "매일유업", brand: "매일", name: "우유 (1L)", spec: "EA/1L", orderUnit: "EA", leadTime: "1일", monthlyUsage: "180", price: "2450", tax: "면세" }),
      p({ id: "p3", kind: "전용", name: "나무 시그니처 바닐라시럽", spec: "PT/1L", boxQty: "12", storeOrderUnit: "PT", storage: "실온", tax: "과세", hqPriceExVat: "4200", sellPriceExVat: "5600" }),
      p({ id: "p4", kind: "전용", name: "냉동 수제 티라미수", spec: "PK/6조각", boxQty: "8", storeOrderUnit: "PK", storage: "냉동", tax: "과세", hqPriceExVat: "9800", sellPriceExVat: "13500" }),
      p({ id: "p5", kind: "범용", supplier: "삼립", brand: "SPC삼립", name: "크로플 생지", spec: "BOX/40EA", orderUnit: "BOX", leadTime: "2일", monthlyUsage: "16", price: "22400", tax: "과세" }),
    ],
    oems: [
      o({ id: "oem1", name: "나무 시그니처 바닐라시럽", currentUsage: "월 24PT", recipe: "설탕시럽 베이스, 천연 바닐라향 3%, 무색소", requestPrice: "3,900원/PT", extraRequest: "펌프캡 포함 납품" }),
    ],
  },
];
