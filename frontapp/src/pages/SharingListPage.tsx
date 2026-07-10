import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { sharingItems } from "../data/sharing";
import { SharingCard } from "../components/sharing/SharingCard";
import { SearchBar } from "../components/common/SearchBar";
import { CategoryTabs, type TabValue } from "../components/common/CategoryTabs";
import { PageHeader } from "../components/layout/PageHeader";
import { ProfileHeaderAction } from "../components/layout/ProfileHeaderAction";
import {
  SHARING_CATEGORY_LABELS,
  SHARING_CATEGORY_ICONS,
  type SharingCategory,
  type SharingStatus,
} from "../types";

const SHARING_CATEGORIES = Object.keys(SHARING_CATEGORY_LABELS) as SharingCategory[];
const STATUS_FILTERS: ("전체" | SharingStatus)[] = ["전체", "나눔중", "나눔완료"];

export function SharingListPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabValue<SharingCategory>>("전체");
  const [statusFilter, setStatusFilter] = useState<"전체" | SharingStatus>("전체");

  const filtered = useMemo(() => {
    return sharingItems.filter((item) => {
      const matchesTab = tab === "전체" || item.category === tab;
      const matchesStatus = statusFilter === "전체" || item.status === statusFilter;
      const matchesQuery =
        query.trim() === "" ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return matchesTab && matchesStatus && matchesQuery;
    });
  }, [tab, statusFilter, query]);

  return (
    <div>
      <PageHeader title="홀로서기!" action={<ProfileHeaderAction />} />
      <div className="flex flex-col gap-4 pt-5 pb-5">
        <div className="flex flex-col gap-4 px-5">
          <div className="flex items-center justify-between">
            <h1 className="home-content-title text-[21px] font-bold text-ink">나눔</h1>
            <Link
              to="/sharing/write"
              className="flex min-h-9 shrink-0 items-center gap-1 rounded-full bg-point-700 px-3.5 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-95"
            >
              <Plus aria-hidden size={14} strokeWidth={2.5} />
              나눔하기
            </Link>
          </div>
          <SearchBar value={query} onChange={setQuery} placeholder="나눔 물건을 검색해보세요" />
          <CategoryTabs
            categories={SHARING_CATEGORIES}
            labels={SHARING_CATEGORY_LABELS}
            icons={SHARING_CATEGORY_ICONS}
            value={tab}
            onChange={setTab}
          />
          <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="나눔 상태">
            {STATUS_FILTERS.map((s) => {
              const active = statusFilter === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(s)}
                  className={`flex min-h-8 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
                    active
                      ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col">
          {filtered.length === 0 ? (
            <p className="px-5 py-12 text-center text-base text-zinc-400 dark:text-zinc-500">
              검색 결과가 없어요.
            </p>
          ) : (
            filtered.map((item) => <SharingCard key={item.id} item={item} />)
          )}
        </div>
      </div>
    </div>
  );
}
