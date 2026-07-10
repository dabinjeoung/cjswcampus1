import { Link } from "react-router-dom";
import type { SharingItem } from "../../types";
import { useComments } from "../../hooks/useComments";
import { SharingCategoryBadge } from "./SharingCategoryBadge";
import { SharingStatusBadge } from "./SharingStatusBadge";
import { LikeButton } from "../common/LikeButton";
import { ScrapButton } from "../common/ScrapButton";
import { AuthorProfile } from "../common/AuthorProfile";

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "방금 전";
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

export function SharingCard({ item }: { item: SharingItem }) {
  const { comments } = useComments();
  const commentCount = comments.filter((c) => c.contentId === item.id).length;
  const isDone = item.status === "나눔완료";
  const titleId = `sharing-title-${item.id}`;

  return (
    <article
      className={`relative flex flex-col gap-2 border-b border-divider px-5 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900 ${isDone ? "opacity-70" : ""}`}
    >
      <div className="flex items-center gap-1.5">
        <SharingCategoryBadge category={item.category} />
        <SharingStatusBadge status={item.status} />
      </div>

      <h2 id={titleId} className="text-base font-semibold text-ink">
        {item.title}
      </h2>
      <p className="line-clamp-2 text-base text-zinc-500 dark:text-zinc-400">{item.description}</p>

      <div className="flex items-center justify-between gap-2">
        <AuthorProfile userId={item.authorId} showNeighborhood={false} />
        <span className="shrink-0 text-base text-zinc-400 dark:text-zinc-500">
          {timeAgo(item.createdAt)}
        </span>
      </div>

      <div className="card-footer-row flex items-center justify-between gap-2 pt-1">
        <div className="flex min-w-0 items-center gap-2 text-base text-zinc-400 dark:text-zinc-500">
          <span className="truncate">{item.neighborhood}</span>
          <span>·</span>
          <span className="shrink-0">댓글 {commentCount}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LikeButton id={item.id} baseCount={item.likeCount} />
          <ScrapButton id={item.id} />
        </div>
      </div>

      <Link
        to={`/sharing/${item.id}`}
        aria-labelledby={titleId}
        className="absolute inset-0 z-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-600"
      />
    </article>
  );
}
