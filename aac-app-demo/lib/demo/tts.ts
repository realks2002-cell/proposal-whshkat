// 기기 내장 TTS(Web Speech API) 발화 — 실제 프로덕트에서는 expo-speech / react-native-tts로 대응.
// 데모에서는 브라우저 speechSynthesis로 동일한 UX를 그대로 재현한다.

export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

let koVoice: SpeechSynthesisVoice | null = null;

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  if (!ttsSupported()) return null;
  if (koVoice) return koVoice;
  const voices = window.speechSynthesis.getVoices();
  koVoice =
    voices.find((v) => v.lang?.toLowerCase().startsWith("ko")) ??
    voices.find((v) => /korean/i.test(v.name)) ??
    null;
  return koVoice;
}

// 일부 브라우저는 voices가 비동기 로드 → 이벤트로 캐시 갱신
if (ttsSupported()) {
  window.speechSynthesis.onvoiceschanged = () => {
    koVoice = null;
    pickKoreanVoice();
  };
}

export interface SpeakHandlers {
  onStart?: () => void;
  onEnd?: () => void;
}

export function speak(text: string, rate = 1, handlers: SpeakHandlers = {}): boolean {
  if (!ttsSupported() || !text.trim()) return false;
  const synth = window.speechSynthesis;
  synth.cancel(); // 이전 발화 중단
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = rate;
  u.pitch = 1;
  const v = pickKoreanVoice();
  if (v) u.voice = v;
  if (handlers.onStart) u.onstart = handlers.onStart;
  if (handlers.onEnd) {
    u.onend = handlers.onEnd;
    u.onerror = handlers.onEnd;
  }
  synth.speak(u);
  return true;
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
}
