import { CURRENT_USER_ID, type User } from "../types";

export const users: User[] = [
  {
    id: CURRENT_USER_ID,
    nickname: "나",
    neighborhood: "관악구 신림동",
    joinedAt: "2026-03-01T00:00:00",
    trustScore: 75,
  },
  {
    id: "user-1",
    nickname: "익명의판다",
    neighborhood: "관악구 신림동",
    bio: "자취 3년 차, 살림 정보 나눔을 좋아해요.",
    joinedAt: "2025-11-02T00:00:00",
    trustScore: 91,
  },
  {
    id: "user-2",
    nickname: "익명의구름",
    neighborhood: "강남구 역삼동",
    bio: "신입 직장인입니다. 잘 부탁드려요.",
    joinedAt: "2026-01-14T00:00:00",
    trustScore: 84,
  },
  {
    id: "user-3",
    nickname: "익명의여우",
    neighborhood: "관악구 신림동",
    joinedAt: "2025-09-20T00:00:00",
    trustScore: 88,
  },
  {
    id: "user-4",
    nickname: "익명의사슴",
    neighborhood: "마포구 합정동",
    joinedAt: "2025-12-05T00:00:00",
    trustScore: 79,
  },
  {
    id: "user-5",
    nickname: "익명의너구리",
    neighborhood: "서초구 서초동",
    joinedAt: "2026-02-18T00:00:00",
    trustScore: 42,
  },
  {
    id: "user-6",
    nickname: "익명의고양이",
    neighborhood: "관악구 신림동",
    joinedAt: "2025-10-11T00:00:00",
    trustScore: 86,
  },
];

export function getUser(userId: string): User | undefined {
  return users.find((u) => u.id === userId);
}
