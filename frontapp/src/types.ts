import {
  Home,
  Building2,
  Lightbulb,
  CircleHelp,
  Tv,
  Armchair,
  Shirt,
  BookOpen,
  Package,
  type LucideIcon,
} from "lucide-react";

/**
 * "정보"는 관리자가 홈에 직접 올리는 콘텐츠 전용 카테고리라 커뮤니티 글쓰기에서는 선택할 수 없다.
 */
export type Category = "생활" | "회사" | "정보" | "일상";

export const CATEGORY_LABELS: Record<Category, string> = {
  생활: "생활",
  회사: "회사",
  정보: "정보",
  일상: "일상",
};

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  생활: Home,
  회사: Building2,
  정보: Lightbulb,
  일상: CircleHelp,
};

/** 커뮤니티(구 Q&A) 글쓰기에서 사용자가 고를 수 있는 카테고리 — "정보"는 관리자 전용이라 제외 */
export const COMMUNITY_CATEGORIES: Category[] = ["생활", "회사", "일상"];

/** 홈 화면 첫 진입 시 고르는 관심 분야 — 이후 홈 콘텐츠가 이 값에 맞춰 완전히 달라진다 */
export type AudienceSegment = "young" | "senior";

export const AUDIENCE_LABELS: Record<AudienceSegment, string> = {
  young: "자취생 · 사회초년생",
  senior: "쉬운 생활 (50대 이상 추천)",
};

/** 홈 상단 카테고리 선택지 — 자취생활/사회초년생은 둘 다 young 콘텐츠를 보여준다 */
export type HomeCategoryId = "independent" | "earlyCareer" | "senior";

export interface Post {
  id: string;
  category: Category;
  title: string;
  body: string;
  authorId: string;
  neighborhood: string;
  createdAt: string;
  hasAiAnswer: boolean;
  aiAnswer?: string;
  isFlagged: boolean;
  flagReason?: string;
  likeCount: number;
  audience: AudienceSegment;
}

export interface Comment {
  id: string;
  contentId: string;
  authorId: string;
  body: string;
  createdAt: string;
  likeCount: number;
}

export interface FeedTip {
  id: string;
  title: string;
  summary: string;
  trustScore: number;
  source: string;
  author: string;
  youtubeVideoId?: string;
  likeCount: number;
  audience: AudienceSegment;
}

export type SharingCategory = "가전" | "가구" | "의류" | "도서" | "기타";

export const SHARING_CATEGORY_LABELS: Record<SharingCategory, string> = {
  가전: "가전",
  가구: "가구",
  의류: "의류",
  도서: "도서",
  기타: "기타",
};

export const SHARING_CATEGORY_ICONS: Record<SharingCategory, LucideIcon> = {
  가전: Tv,
  가구: Armchair,
  의류: Shirt,
  도서: BookOpen,
  기타: Package,
};

export type SharingStatus = "나눔중" | "나눔완료";

export interface SharingItem {
  id: string;
  category: SharingCategory;
  title: string;
  description: string;
  authorId: string;
  neighborhood: string;
  createdAt: string;
  status: SharingStatus;
  likeCount: number;
}

export interface User {
  id: string;
  nickname: string;
  neighborhood: string;
  bio?: string;
  joinedAt: string;
  trustScore: number;
  avatarUrl?: string;
  /** 회원가입 시 입력한 생년월일(ISO 날짜) — 만 나이 계산 및 큰글씨 모드 자동 적용에 사용 */
  birthDate?: string;
}

export const CURRENT_USER_ID = "user-me";

export interface ChatRoom {
  id: string;
  name: string;
  isGroup: boolean;
  participantIds: string[];
  description?: string;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  body?: string;
  location?: { lat: number; lng: number; label: string };
  createdAt: string;
}

export interface ScrapList {
  id: string;
  name: string;
  createdAt: string;
}
