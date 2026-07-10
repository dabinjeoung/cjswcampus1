import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { posts } from "../data/posts";
import { PostCard } from "../components/qna/PostCard";
import { SearchBar } from "../components/common/SearchBar";
import { CategoryTabs, type TabValue } from "../components/common/CategoryTabs";
import { PageHeader } from "../components/layout/PageHeader";
import { ProfileHeaderAction } from "../components/layout/ProfileHeaderAction";
import { useCategoryOrder } from "../hooks/useCategoryOrder";
import { CATEGORY_LABELS, CATEGORY_ICONS, COMMUNITY_CATEGORIES, type Category } from "../types";

export function QnaListPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabValue<Category>>("전체");
  const { order, setOrder } = useCategoryOrder(COMMUNITY_CATEGORIES);
  const orderedCategories = order as Category[];

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesTab = tab === "전체" || post.category === tab;
      const matchesQuery =
        query.trim() === "" ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.body.toLowerCase().includes(query.toLowerCase());
      return matchesTab && matchesQuery;
    });
  }, [tab, query]);

  return (
    <div>
      <PageHeader title="홀로서기!" action={<ProfileHeaderAction />} />
      <div className="flex flex-col gap-4 pt-5 pb-5">
        <div className="flex flex-col gap-4 px-5">
          <div className="flex items-center justify-between">
            <h1 className="home-content-title text-[21px] font-bold text-ink">커뮤니티</h1>
            <Link
              to="/qna/write"
              className="flex min-h-9 shrink-0 items-center gap-1 rounded-full bg-point-700 px-3.5 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-95"
            >
              <Plus aria-hidden size={14} strokeWidth={2.5} />
              글쓰기
            </Link>
          </div>
          <SearchBar value={query} onChange={setQuery} placeholder="궁금한 걸 검색해보세요" />
          <CategoryTabs
            categories={orderedCategories}
            labels={CATEGORY_LABELS}
            icons={CATEGORY_ICONS}
            value={tab}
            onChange={setTab}
            onReorder={setOrder}
          />
        </div>
        <div className="flex flex-col">
          {filtered.length === 0 ? (
            <p className="px-5 py-12 text-center text-base text-zinc-400 dark:text-zinc-500">
              검색 결과가 없어요.
            </p>
          ) : (
            filtered.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </div>
    </div>
  );
}
