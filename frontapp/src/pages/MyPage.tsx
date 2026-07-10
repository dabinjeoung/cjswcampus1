import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  MessageSquareText,
  Bookmark,
  CalendarDays,
  Plus,
  LogOut,
  ChevronRight,
  Pencil,
} from "lucide-react";
import { posts } from "../data/posts";
import { sharingItems } from "../data/sharing";
import { feedTips } from "../data/feed";
import { useComments } from "../hooks/useComments";
import { useScrapLists } from "../hooks/useScrapLists";
import { useMyProfile } from "../hooks/useMyProfile";
import { useLargeTextMode } from "../hooks/useLargeTextMode";
import { useOnboarding } from "../hooks/useOnboarding";
import { CURRENT_USER_ID } from "../types";
import { Avatar } from "../components/common/Avatar";
import { ToggleSwitch } from "../components/common/ToggleSwitch";
import { ProfileEditSheet } from "../components/common/ProfileEditSheet";
import { PostCard } from "../components/qna/PostCard";
import { SharingCard } from "../components/sharing/SharingCard";
import { FeedCard } from "../components/home/FeedCard";
import { PageHeader } from "../components/layout/PageHeader";

const TABS = [
  { id: "posts", label: "글", icon: FileText },
  { id: "comments", label: "댓글", icon: MessageSquareText },
  { id: "scraps", label: "스크랩", icon: Bookmark },
] as const;

type TabId = (typeof TABS)[number]["id"];

function formatJoined(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 가입`;
}

function EmptyState({ text }: { text: string }) {
  return (
    <p className="px-5 py-12 text-center text-base text-zinc-400 dark:text-zinc-500">{text}</p>
  );
}

export function MyPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("posts");
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const me = useMyProfile();
  const { isLargeText, setLargeText } = useLargeTextMode();
  const { logout } = useOnboarding();
  const { comments } = useComments();
  const { lists, idsInList, isScrappedAnywhere, createList } = useScrapLists();
  const [selectedListId, setSelectedListId] = useState<string | "all">("all");
  const [showNewList, setShowNewList] = useState(false);
  const [newListName, setNewListName] = useState("");

  const myPosts = useMemo(() => posts.filter((p) => p.authorId === CURRENT_USER_ID), []);
  const mySharing = useMemo(() => sharingItems.filter((s) => s.authorId === CURRENT_USER_ID), []);
  const myComments = useMemo(
    () => comments.filter((c) => c.authorId === CURRENT_USER_ID),
    [comments],
  );

  const currentListIds = selectedListId === "all" ? null : idsInList(selectedListId);
  function inSelectedList(id: string) {
    return currentListIds ? currentListIds.has(id) : isScrappedAnywhere(id);
  }

  const scrappedPosts = posts.filter((p) => inSelectedList(p.id));
  const scrappedSharing = sharingItems.filter((s) => inSelectedList(s.id));
  const scrappedTips = feedTips.filter((t) => inSelectedList(t.id));

  function findContentLink(contentId: string) {
    const post = posts.find((p) => p.id === contentId);
    if (post) return { title: post.title, href: `/qna/${post.id}` };
    const item = sharingItems.find((s) => s.id === contentId);
    if (item) return { title: item.title, href: `/sharing/${item.id}` };
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/welcome");
  }

  function handleCreateList(e: React.FormEvent) {
    e.preventDefault();
    const name = newListName.trim();
    if (!name) return;
    const created = createList(name);
    setSelectedListId(created.id);
    setNewListName("");
    setShowNewList(false);
  }

  return (
    <div>
      <PageHeader title="마이페이지" />
      <div className="flex flex-col gap-4 pt-5 pb-5">
        <div className="flex flex-col gap-4 px-5">
          <div className="flex flex-col gap-2 border-b border-divider pb-4">
            <div className="flex items-center gap-3">
              <Avatar id={me.id} nickname={me.nickname} avatarUrl={me.avatarUrl} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-ink">{me.nickname}</p>
                <p className="truncate text-base text-zinc-400 dark:text-zinc-500">
                  {me.neighborhood}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileEdit(true)}
                aria-label="프로필 수정"
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:hover:bg-zinc-800"
              >
                <Pencil aria-hidden size={16} strokeWidth={2} />
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 text-base text-zinc-400 dark:text-zinc-500">
              <span className="flex min-w-0 items-center gap-1">
                <CalendarDays aria-hidden size={12} className="shrink-0" />
                <span className="truncate">{formatJoined(me.joinedAt)}</span>
              </span>
              <span className="shrink-0">신뢰도 {me.trustScore}</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-divider pb-4">
            <div className="flex flex-col">
              <span className="text-base font-medium text-ink">큰글씨 모드</span>
              <span className="text-base text-zinc-400 dark:text-zinc-500">
                글자와 버튼을 더 크게 봐요
              </span>
            </div>
            <ToggleSwitch checked={isLargeText} onChange={setLargeText} label="큰글씨 모드" />
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-between border-b border-divider pb-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
          >
            <span className="flex items-center gap-2 text-base font-medium text-ink">
              <LogOut aria-hidden size={16} strokeWidth={2} />
              로그아웃
            </span>
            <ChevronRight aria-hidden size={16} className="text-zinc-400" />
          </button>

          <div className="flex gap-2">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
                    active
                      ? "bg-point-700 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  <Icon aria-hidden size={15} strokeWidth={2} />
                  <span className="mypage-tab-label">{label}</span>
                </button>
              );
            })}
          </div>

          {tab === "scraps" ? (
            <div className="flex flex-col gap-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedListId("all")}
                  className={`flex min-h-9 shrink-0 items-center rounded-full px-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
                    selectedListId === "all"
                      ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  전체
                </button>
                {lists.map((list) => (
                  <button
                    key={list.id}
                    type="button"
                    onClick={() => setSelectedListId(list.id)}
                    className={`flex min-h-9 shrink-0 items-center rounded-full px-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
                      selectedListId === list.id
                        ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {list.name}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowNewList((v) => !v)}
                  aria-label="새 리스트 만들기"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                >
                  <Plus aria-hidden size={15} strokeWidth={2.5} />
                </button>
              </div>

              {showNewList ? (
                <form onSubmit={handleCreateList} className="flex gap-2">
                  <label htmlFor="new-list-name" className="sr-only">
                    새 리스트 이름
                  </label>
                  <input
                    id="new-list-name"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="리스트 이름을 입력하세요"
                    autoFocus
                    className="min-h-9 flex-1 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  <button
                    type="submit"
                    disabled={!newListName.trim()}
                    className="min-h-9 shrink-0 rounded-lg bg-point-700 px-3 text-base font-semibold text-white transition-colors hover:bg-point-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    추가
                  </button>
                </form>
              ) : null}
            </div>
          ) : null}
        </div>

        {tab === "posts" ? (
          <div className="flex flex-col">
            {myPosts.length === 0 && mySharing.length === 0 ? (
              <EmptyState text="아직 작성한 글이 없어요." />
            ) : (
              <>
                {myPosts.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
                {mySharing.map((s) => (
                  <SharingCard key={s.id} item={s} />
                ))}
              </>
            )}
          </div>
        ) : null}

        {tab === "comments" ? (
          <div className="flex flex-col">
            {myComments.length === 0 ? (
              <EmptyState text="아직 작성한 댓글이 없어요." />
            ) : (
              myComments.map((c) => {
                const target = findContentLink(c.contentId);
                return (
                  <div
                    key={c.id}
                    className="flex flex-col gap-1.5 border-b border-divider px-5 py-4"
                  >
                    <p className="text-base text-ink">{c.body}</p>
                    {target ? (
                      <Link
                        to={target.href}
                        className="w-fit rounded text-base font-medium text-point-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
                      >
                        원글: {target.title}
                      </Link>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>
        ) : null}

        {tab === "scraps" ? (
          <div className="flex flex-col">
            {scrappedPosts.length === 0 && scrappedSharing.length === 0 && scrappedTips.length === 0 ? (
              <EmptyState text="스크랩한 글이 없어요." />
            ) : (
              <>
                {scrappedPosts.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
                {scrappedSharing.map((s) => (
                  <SharingCard key={s.id} item={s} />
                ))}
                {scrappedTips.map((t) => (
                  <FeedCard key={t.id} tip={t} />
                ))}
              </>
            )}
          </div>
        ) : null}
      </div>

      {showProfileEdit ? <ProfileEditSheet onClose={() => setShowProfileEdit(false)} /> : null}
    </div>
  );
}
