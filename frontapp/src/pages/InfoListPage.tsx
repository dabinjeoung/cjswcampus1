import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { feedTips } from "../data/feed";
import { GuideCard } from "../components/home/GuideCard";
import { FeaturedGuideCard } from "../components/home/FeaturedGuideCard";
import { CommunityCtaBanner } from "../components/home/CommunityCtaBanner";
import { SearchBar } from "../components/common/SearchBar";
import { PageHeader } from "../components/layout/PageHeader";
import { ProfileHeaderAction } from "../components/layout/ProfileHeaderAction";

type FilterTab = "전체" | "영상" | "배우기";

const FILTER_FROM_PARAM: Record<string, FilterTab> = {
  video: "영상",
  text: "배우기",
};

export function InfoListPage() {
  const [searchParams] = useSearchParams();
  const initialTab = FILTER_FROM_PARAM[searchParams.get("filter") ?? ""] ?? "전체";
  const [tab, setTab] = useState<FilterTab>(initialTab);
  const [query, setQuery] = useState("");

  const isSearching = query.trim() !== "";

  const featured = useMemo(
    () => (tab === "전체" && !isSearching ? [...feedTips].sort((a, b) => b.trustScore - a.trustScore)[0] : null),
    [tab, isSearching],
  );

  const filtered = useMemo(() => {
    return feedTips.filter((tip) => {
      if (featured && tip.id === featured.id) return false;
      const matchesTab =
        tab === "전체" ? true : tab === "영상" ? Boolean(tip.youtubeVideoId) : !tip.youtubeVideoId;
      const matchesQuery =
        query.trim() === "" ||
        tip.title.toLowerCase().includes(query.toLowerCase()) ||
        tip.summary.toLowerCase().includes(query.toLowerCase());
      return matchesTab && matchesQuery;
    });
  }, [tab, query, featured]);

  return (
    <div>
      <PageHeader title="홀로서기!" action={<ProfileHeaderAction />} />
      <div className="flex flex-col gap-5 pt-5 pb-5">
        <div className="flex flex-col gap-4 px-5">
          <h1 className="home-content-title text-[21px] font-bold text-ink">가이드</h1>
          <SearchBar value={query} onChange={setQuery} placeholder="팁을 검색해보세요" />
          <div className="flex gap-2">
            {(["전체", "영상", "배우기"] satisfies FilterTab[]).map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`flex min-h-9 flex-1 items-center justify-center rounded-full px-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
                    active
                      ? "bg-point-700 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {featured ? <FeaturedGuideCard tip={featured} /> : null}

        <div className="flex flex-col gap-3 px-5">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-base text-zinc-400 dark:text-zinc-500">
              검색 결과가 없어요.
            </p>
          ) : (
            filtered.map((tip) => <GuideCard key={tip.id} tip={tip} />)
          )}
        </div>

        {!isSearching ? <CommunityCtaBanner /> : null}
      </div>
    </div>
  );
}
