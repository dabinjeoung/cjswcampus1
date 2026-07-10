import type { ChatMessage } from "../types";

export const chatMessages: ChatMessage[] = [
  {
    id: "msg-1",
    roomId: "room-1",
    senderId: "user-1",
    body: "다들 통세척 주기 어떻게 잡으세요? 저는 한 달에 한 번 하는데.",
    createdAt: "2026-07-05T09:30:00",
  },
  {
    id: "msg-2",
    roomId: "room-1",
    senderId: "user-3",
    body: "저도 한 달에 한 번이요! 세제 통도 같이 닦아주면 좋아요.",
    createdAt: "2026-07-05T09:32:00",
  },
  {
    id: "msg-3",
    roomId: "room-1",
    senderId: "user-6",
    body: "오 좋은 정보 감사해요 😀",
    createdAt: "2026-07-05T09:35:00",
  },
  {
    id: "msg-4",
    roomId: "room-2",
    senderId: "user-2",
    body: "결재선 잡는 법 공유 감사했습니다. 덕분에 통과했어요!",
    createdAt: "2026-07-05T13:00:00",
  },
  {
    id: "msg-5",
    roomId: "room-3",
    senderId: "user-4",
    body: "합정동 쪽 괜찮은 점심 맛집 있으면 추천 부탁드려요.",
    createdAt: "2026-07-04T12:10:00",
  },
];
