import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChefHat, ChevronRight, HeartPulse, MessagesSquare, PaintRoller, Wallet, Wrench } from "lucide-react";
import { feedTips } from "../../data/feed";
import { posts } from "../../data/posts";
import { getDailyQuiz, getDailyTip } from "../../data/dailyContent";
import { useMyProfile } from "../../hooks/useMyProfile";
import { FeedCard } from "./FeedCard";
import { HomeTierSection } from "./HomeTierSection";
import { HomeGreeting } from "./HomeGreeting";
import { IconShortcutGrid, type ShortcutItem } from "./IconShortcutGrid";
import { RecipeHeroCard } from "./RecipeHeroCard";
import { DailyQuizCard } from "./DailyQuizCard";
import { TipOfTheDayCard } from "./TipOfTheDayCard";
import { VideoGuideGrid } from "./VideoGuideGrid";
import { CommunityCtaBanner } from "./CommunityCtaBanner";
import { SearchBar } from "../common/SearchBar";

const SHORTCUTS: ShortcutItem[] = [
  { id: "cook", label: "요리", icon: ChefHat, tone: "bg-[#ffe9db] text-[#a8623d]", href: "/info" },
  { id: "clean", label: "청소", icon: PaintRoller, tone: "bg-[#dff5ff] text-[#2f7a99]", href: "/info" },
  { id: "money", label: "경제", icon: Wallet, tone: "bg-[#e4facd] text-[#3a5419]", href: "/info" },
  { id: "repair", label: "수리", icon: Wrench, tone: "bg-[#f9f0cc] text-[#8a7024]", href: "/info" },
  { id: "health", label: "건강", icon: HeartPulse, tone: "bg-[#f4e9fe] text-[#7d5aa6]", href: "/info" },
];

interface YoungHomeContentProps {
  title: string;
}

export function YoungHomeContent({ title }: YoungHomeContentProps) {
  const [query, setQuery] = useState("");
  const me = useMyProfile();
  const youngTips = useMemo(() => feedTips.filter((tip) => tip.audience === "young"), []);
  const youngPosts = useMemo(() => posts.filter((post) => post.audience === "young"), []);
  const quiz = useMemo(() => getDailyQuiz("young"), []);
  const tipOfDay = useMemo(() => getDailyTip("young"), []);

  const recommended = useMemo(
    () => [...youngTips].sort((a, b) => b.trustScore - a.trustScore).slice(0, 3),
    [youngTips],
  );
  const videos = useMemo(() => youngTips.filter((tip) => tip.youtubeVideoId), [youngTips]);
  const toLearn = useMemo(
    () =>
      youngTips
        .filter((tip) => !tip.youtubeVideoId)
        .sort((a, b) => b.trustScore - a.trustScore)
        .slice(0, 3),
    [youngTips],
  );
  const popularQuestions = useMemo(
    () => [...youngPosts].sort((a, b) => b.likeCount - a.likeCount).slice(0, 3),
    [youngPosts],
  );

  const isSearching = query.trim() !== "";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return youngTips;
    return youngTips.filter(
      (tip) => tip.title.toLowerCase().includes(q) || tip.summary.toLowerCase().includes(q),
    );
  }, [query, youngTips]);

  const heroTip = recommended[0];

  return (
    <div className="flex flex-col gap-5 pt-4 pb-5">
      <HomeGreeting nickname={me.nickname} subtitle="오늘도 당신의 새로운 시작을 응원합니다." variant="young" />

      <div className="flex flex-col gap-2 px-5">
        <h2 className="home-content-title text-base font-semibold text-zinc-500 dark:text-zinc-400">
          {title}
        </h2>
        <SearchBar value={query} onChange={setQuery} placeholder="궁금한 자립 가이드를 검색해보세요" />
      </div>

      {isSearching ? (
        <div className="flex flex-col">
          {filtered.length === 0 ? (
            <p className="px-5 py-12 text-center text-base text-zinc-400 dark:text-zinc-500">
              검색 결과가 없어요.
            </p>
          ) : (
            filtered.map((tip) => <FeedCard key={tip.id} tip={tip} />)
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <IconShortcutGrid items={SHORTCUTS} />

          <Link
            to="/chat"
            className="mx-5 flex min-h-14 items-center gap-3 rounded-xl bg-point-600 px-4 text-white shadow-sm transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98]"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15">
              <MessagesSquare aria-hidden size={18} strokeWidth={2} />
            </span>
            <span className="flex-1">
              <span className="home-chat-cta-title block text-base font-semibold">
                실시간 채팅 시작하기
              </span>
              <span className="home-chat-cta-subtitle block text-base text-white/80">
                이웃과 바로 대화해보세요
              </span>
            </span>
            <ChevronRight aria-hidden size={18} strokeWidth={2} className="shrink-0" />
          </Link>

          {heroTip ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-5">
                <h2 className="text-base font-semibold text-ink">오늘의 추천 가이드</h2>
                <Link
                  to="/info"
                  className="flex items-center gap-0.5 rounded text-base font-medium text-point-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
                >
                  전체보기
                  <ChevronRight aria-hidden size={14} strokeWidth={2} />
                </Link>
              </div>
              <RecipeHeroCard id={heroTip.id} badge="인기가이드" title={heroTip.title} time="5분 요약" />
            </div>
          ) : null}

          <DailyQuizCard quiz={quiz} />
          <TipOfTheDayCard tip={tipOfDay} />

          {videos.length > 0 ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-5">
                <h2 className="text-base font-semibold text-ink">쉽게 배우는 영상 가이드</h2>
                <Link
                  to="/info?filter=video"
                  className="flex items-center gap-0.5 rounded text-base font-medium text-point-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
                >
                  전체보기
                  <ChevronRight aria-hidden size={14} strokeWidth={2} />
                </Link>
              </div>
              <VideoGuideGrid tips={videos} />
            </div>
          ) : null}

          <HomeTierSection
            emoji="📖"
            title="오늘 배우기"
            items={toLearn.map((tip) => ({ id: tip.id, title: tip.title, href: `/info/${tip.id}` }))}
            moreHref="/info?filter=text"
          />
          <HomeTierSection
            emoji="💬"
            title="인기 질문"
            items={popularQuestions.map((post) => ({
              id: post.id,
              title: post.title,
              href: `/qna/${post.id}`,
            }))}
            moreHref="/qna"
          />

          <CommunityCtaBanner />
        </div>
      )}
    </div>
  );
}
