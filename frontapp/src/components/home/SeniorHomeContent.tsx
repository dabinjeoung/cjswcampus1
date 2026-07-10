import { useMemo, useState } from "react";
import { MessageCircle, Sparkles, TabletSmartphone, Type } from "lucide-react";
import { feedTips } from "../../data/feed";
import { posts } from "../../data/posts";
import { getDailyQuiz } from "../../data/dailyContent";
import { useMyProfile } from "../../hooks/useMyProfile";
import { useLargeTextMode } from "../../hooks/useLargeTextMode";
import { FeedCard } from "./FeedCard";
import { HomeTierSection } from "./HomeTierSection";
import { HomeGreeting } from "./HomeGreeting";
import { GrowthCard } from "./GrowthCard";
import { IconShortcutGrid, type ShortcutItem } from "./IconShortcutGrid";
import { VideoHeroCard } from "./VideoHeroCard";
import { DailyQuizCard } from "./DailyQuizCard";
import { CommunityCtaBanner } from "./CommunityCtaBanner";
import { SearchBar } from "../common/SearchBar";

export function SeniorHomeContent() {
  const [query, setQuery] = useState("");
  const me = useMyProfile();
  const { setLargeText } = useLargeTextMode();
  const seniorTips = useMemo(() => feedTips.filter((tip) => tip.audience === "senior"), []);
  const seniorPosts = useMemo(() => posts.filter((post) => post.audience === "senior"), []);
  const quiz = useMemo(() => getDailyQuiz("senior"), []);

  const recommended = useMemo(
    () => [...seniorTips].sort((a, b) => b.trustScore - a.trustScore).slice(0, 3),
    [seniorTips],
  );
  const videos = useMemo(() => seniorTips.filter((tip) => tip.youtubeVideoId), [seniorTips]);
  const toLearn = useMemo(
    () =>
      seniorTips
        .filter((tip) => !tip.youtubeVideoId)
        .sort((a, b) => b.trustScore - a.trustScore)
        .slice(0, 3),
    [seniorTips],
  );
  const popularQuestions = useMemo(
    () => [...seniorPosts].sort((a, b) => b.likeCount - a.likeCount).slice(0, 3),
    [seniorPosts],
  );

  const isSearching = query.trim() !== "";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return seniorTips;
    return seniorTips.filter(
      (tip) => tip.title.toLowerCase().includes(q) || tip.summary.toLowerCase().includes(q),
    );
  }, [query, seniorTips]);

  const shortcuts: ShortcutItem[] = [
    { id: "ai", label: "AI 사용법", icon: Sparkles, tone: "bg-[#f4e9fe] text-[#7d5aa6]", href: "/info/tip-9" },
    {
      id: "kiosk",
      label: "키오스크",
      icon: TabletSmartphone,
      tone: "bg-[#e4facd] text-[#3a5419]",
      href: "/info/tip-6",
    },
    {
      id: "large-text",
      label: "글씨크게",
      icon: Type,
      tone: "bg-[#ffe9db] text-[#a8623d]",
      onClick: () => setLargeText(true),
    },
    {
      id: "kakao",
      label: "카카오톡",
      icon: MessageCircle,
      tone: "bg-[#f9f0cc] text-[#8a7024]",
      href: "/info/tip-10",
    },
  ];

  const heroVideo = videos[0];

  return (
    <div className="flex flex-col gap-5 pt-4 pb-5">
      <HomeGreeting
        nickname={me.nickname}
        subtitle="오늘도 당신의 건강한 자립을 응원합니다."
        variant="senior"
      />
      <GrowthCard percent={me.trustScore} />

      <div className="flex flex-col gap-3 px-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold text-ink">🌱 쉬운 생활</h2>
          <p className="text-base text-zinc-400 dark:text-zinc-500">50대 이상 추천 정보를 모았어요.</p>
        </div>
        <SearchBar value={query} onChange={setQuery} placeholder="궁금한 정보를 검색해보세요" />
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
          <IconShortcutGrid items={shortcuts} />

          <HomeTierSection
            emoji="🔥"
            title="오늘의 추천"
            items={recommended.map((tip) => ({ id: tip.id, title: tip.title, href: `/info/${tip.id}` }))}
            moreHref="/info"
          />

          {heroVideo ? (
            <VideoHeroCard
              id={heroVideo.id}
              label="영상 가이드"
              title={heroVideo.title}
              duration="12:45"
            />
          ) : null}

          <DailyQuizCard quiz={quiz} />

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
