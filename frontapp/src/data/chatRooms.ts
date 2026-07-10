import { CURRENT_USER_ID, type ChatRoom } from "../types";
import { getUser } from "./users";

export const chatRooms: ChatRoom[] = [
  {
    id: "room-1",
    name: "신림동 자취생 모임",
    isGroup: true,
    participantIds: ["user-1", "user-3", "user-6"],
    description: "관악구 신림동 자취생들의 생활 정보 공유방",
  },
  {
    id: "room-2",
    name: "회사 신입 정보방",
    isGroup: true,
    participantIds: ["user-2", "user-6"],
    description: "신입 직장인들의 회사 생활 꿀팁 공유방",
  },
  {
    id: "room-3",
    name: "동네 맛집 공유방",
    isGroup: true,
    participantIds: ["user-1", "user-2", "user-4"],
    description: "동네 맛집과 카페 정보를 나누는 방",
  },
  {
    id: "room-4",
    name: "관악구 나눔 소식방",
    isGroup: true,
    participantIds: ["user-1", "user-4", "user-5"],
    description: "관악구 나눔 물품 알림방",
  },
];

/** dm-<userId> rooms aren't seeded — they're resolved on demand from the target user's profile. */
export function resolveDmRoom(userId: string): ChatRoom | null {
  const target = getUser(userId);
  if (!target) return null;
  return {
    id: `dm-${userId}`,
    name: target.nickname,
    isGroup: false,
    participantIds: [CURRENT_USER_ID, userId],
  };
}
