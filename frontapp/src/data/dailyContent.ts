import type { AudienceSegment } from "../types";

interface DailyQuiz {
  question: string;
  options: [string, string];
  correctIndex: 0 | 1;
}

const YOUNG_QUIZZES: DailyQuiz[] = [
  { question: "냉장고 냄새 제거, 가장 효과적인 방법은?", options: ["커피 찌꺼기 두기", "소주 한 잔 뿌리기"], correctIndex: 0 },
  { question: "세탁기 냄새를 없애려면?", options: ["통세척 코스 정기적으로 돌리기", "섬유유연제만 많이 넣기"], correctIndex: 0 },
  { question: "음식물 쓰레기 냄새를 줄이려면?", options: ["물기를 꼭 짜서 버리기", "그냥 봉투에 바로 담기"], correctIndex: 0 },
];

const SENIOR_QUIZZES: DailyQuiz[] = [
  { question: "스마트폰 글씨를 크게 하려면?", options: ["설정에서 글자 크기 조절하기", "화면을 억지로 확대해서 보기"], correctIndex: 0 },
  { question: "키오스크에서 주문이 어려울 때는?", options: ["직원 호출 버튼 누르기", "그냥 포기하고 나가기"], correctIndex: 0 },
  { question: "공공 와이파이는 어떻게 연결하나요?", options: ["와이파이 목록에서 선택 후 연결", "데이터를 꺼야만 연결됨"], correctIndex: 0 },
];

const YOUNG_TIPS = [
  "종량제 봉투는 접어서 보관하면 공간을 절약할 수 있어요!",
  "빨래는 모아서 한 번에 돌리면 물과 전기를 아낄 수 있어요.",
  "영수증은 사진으로 찍어두면 나중에 찾기 편해요.",
];

const SENIOR_TIPS = [
  "글씨가 작아 보이면 마이페이지에서 큰글씨 모드를 켜보세요.",
  "모르는 전화번호는 먼저 검색해보고 받는 게 안전해요.",
  "중요한 문자는 캡처해서 사진첩에 저장해두면 좋아요.",
];

/** 매일 다른 항목이 보이되, 같은 날엔 새로고침해도 항상 같은 걸 보여준다 */
function pickByDay<T>(items: T[]): T {
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return items[dayIndex % items.length];
}

export function getDailyQuiz(segment: AudienceSegment): DailyQuiz {
  return pickByDay(segment === "senior" ? SENIOR_QUIZZES : YOUNG_QUIZZES);
}

export function getDailyTip(segment: AudienceSegment): string {
  return pickByDay(segment === "senior" ? SENIOR_TIPS : YOUNG_TIPS);
}

export type { DailyQuiz };
