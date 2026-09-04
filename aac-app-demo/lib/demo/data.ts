// AAC 데모 시드 데이터 — 카테고리(색상코딩) → 단어카드 계층
// 그림 아이콘은 이모지(컬러 픽토그램)로 표현: 자체 완결·에셋 불필요, AAC 상징에 자연스러움.
// hue = Fitzgerald Key 식 범주 색상코딩 (사람=노랑, 행동=초록, 감정=파랑, 사물=주황 …)

export interface WordCard {
  id: string;
  label: string; // TTS 발화 텍스트이자 표시 라벨
  emoji: string;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
  hue: string; // 범주 식별 색 (데이터 값 — raw hex 허용)
  words: WordCard[];
}

const w = (id: string, label: string, emoji: string): WordCard => ({ id, label, emoji });

export const CATEGORIES: Category[] = [
  {
    id: "social",
    label: "인사·표현",
    emoji: "👋",
    hue: "#D63A5C",
    words: [
      w("s1", "안녕하세요", "👋"),
      w("s2", "고마워요", "🙏"),
      w("s3", "네", "⭕"),
      w("s4", "아니요", "❌"),
      w("s5", "도와주세요", "🆘"),
      w("s6", "미안해요", "😔"),
      w("s7", "좋아요", "👍"),
      w("s8", "싫어요", "👎"),
    ],
  },
  {
    id: "people",
    label: "나·사람",
    emoji: "🙋",
    hue: "#B26A00",
    words: [
      w("p1", "나", "🙋"),
      w("p2", "엄마", "👩"),
      w("p3", "아빠", "👨"),
      w("p4", "선생님", "🧑‍🏫"),
      w("p5", "친구", "🧒"),
      w("p6", "너", "👉"),
    ],
  },
  {
    id: "action",
    label: "하고 싶어요",
    emoji: "✋",
    hue: "#16794C",
    words: [
      w("a1", "먹고 싶어요", "🍽️"),
      w("a2", "마시고 싶어요", "🥤"),
      w("a3", "가고 싶어요", "🚶"),
      w("a4", "자고 싶어요", "😴"),
      w("a5", "놀고 싶어요", "🧸"),
      w("a6", "보고 싶어요", "👀"),
      w("a7", "화장실 가고 싶어요", "🚻"),
      w("a8", "쉬고 싶어요", "🛌"),
    ],
  },
  {
    id: "feeling",
    label: "기분·감정",
    emoji: "😊",
    hue: "#3A5BD6",
    words: [
      w("f1", "기뻐요", "😄"),
      w("f2", "슬퍼요", "😢"),
      w("f3", "아파요", "🤕"),
      w("f4", "무서워요", "😨"),
      w("f5", "화나요", "😠"),
      w("f6", "배고파요", "🍚"),
      w("f7", "졸려요", "💤"),
      w("f8", "심심해요", "🥱"),
    ],
  },
  {
    id: "food",
    label: "먹을 것",
    emoji: "🍎",
    hue: "#E5590F",
    words: [
      w("d1", "물", "💧"),
      w("d2", "밥", "🍚"),
      w("d3", "우유", "🥛"),
      w("d4", "빵", "🍞"),
      w("d5", "과일", "🍎"),
      w("d6", "과자", "🍪"),
      w("d7", "아이스크림", "🍦"),
      w("d8", "주스", "🧃"),
    ],
  },
  {
    id: "place",
    label: "장소",
    emoji: "🏠",
    hue: "#8145C6",
    words: [
      w("l1", "집", "🏠"),
      w("l2", "학교", "🏫"),
      w("l3", "병원", "🏥"),
      w("l4", "화장실", "🚻"),
      w("l5", "공원", "🌳"),
      w("l6", "마트", "🏬"),
      w("l7", "영화관", "🎬"),
      w("l8", "밖", "🌤️"),
    ],
  },
  {
    id: "body",
    label: "몸·건강",
    emoji: "🩺",
    hue: "#0E8A7C",
    words: [
      w("b1", "머리", "🤯"),
      w("b2", "배", "🫃"),
      w("b3", "손", "✋"),
      w("b4", "다리", "🦵"),
      w("b5", "열이 나요", "🌡️"),
      w("b6", "어지러워요", "😵"),
      w("b7", "약", "💊"),
      w("b8", "간지러워요", "🤲"),
    ],
  },
  {
    id: "play",
    label: "놀이·활동",
    emoji: "🎨",
    hue: "#A03DB0",
    words: [
      w("y1", "게임", "🎮"),
      w("y2", "그림 그리기", "🎨"),
      w("y3", "음악", "🎵"),
      w("y4", "산책", "🚶"),
      w("y5", "블록", "🧱"),
      w("y6", "책", "📚"),
      w("y7", "텔레비전", "📺"),
      w("y8", "공놀이", "⚽"),
    ],
  },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

// 보호자 프리셋 시드 — 자주 쓰는 문장(빠른 발화 힌트)
export interface PresetSeed {
  id: string;
  text: string;
  emoji: string;
}

export const PRESET_SEEDS: PresetSeed[] = [
  { id: "seed-1", text: "물을 마시고 싶어요", emoji: "💧" },
  { id: "seed-2", text: "화장실에 가고 싶어요", emoji: "🚻" },
  { id: "seed-3", text: "배가 아파요", emoji: "🤕" },
  { id: "seed-4", text: "집에 가고 싶어요", emoji: "🏠" },
];
