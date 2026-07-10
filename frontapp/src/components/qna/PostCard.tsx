import { Link } from "react-router-dom";
import { Sparkles, TriangleAlert } from "lucide-react";
import type { Post } from "../../types";
import { useComments } from "../../hooks/useComments";
import { useLargeTextMode } from "../../hooks/useLargeTextMode";
import { CategoryBadge } from "../common/CategoryBadge";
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

export function PostCard({ post }: { post: Post }) {
  const { comments } = useComments();
  const { isLargeText } = useLargeTextMode();
  const commentCount = comments.filter((c) => c.contentId === post.id).length;
  const titleId = `post-title-${post.id}`;

  return (
    <article className="relative flex flex-col gap-2 border-b border-divider px-5 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900">
      <div className="flex items-center gap-1.5">
        <CategoryBadge category={post.category} />
        {post.hasAiAnswer ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-gradient-to-r from-yellow-50 to-amber-100 px-2 py-0.5 text-base font-medium text-amber-700 dark:border-amber-800/50 dark:from-yellow-500/10 dark:to-amber-500/10 dark:text-amber-200">
            <Sparkles aria-hidden size={12} strokeWidth={2} />
            AI 즉답
          </span>
        ) : null}
        {post.isFlagged ? (
          <TriangleAlert
            role="img"
            aria-label="위험 게시글"
            size={isLargeText ? 22 : 14}
            strokeWidth={2}
            className="text-error-500"
          />
        ) : null}
      </div>

      <h2 id={titleId} className="text-base font-semibold text-ink">
        {post.title}
      </h2>
      <p className="line-clamp-2 text-base text-zinc-500 dark:text-zinc-400">{post.body}</p>

      <div className="post-meta-row flex items-center justify-between gap-2">
        <AuthorProfile userId={post.authorId} showNeighborhood={false} />
        <span className="shrink-0 text-base text-zinc-400 dark:text-zinc-500">
          {timeAgo(post.createdAt)}
        </span>
      </div>

      <div className="card-footer-row flex items-center justify-between gap-2 pt-1">
        <div className="flex min-w-0 items-center gap-2 text-base text-zinc-400 dark:text-zinc-500">
          <span className="truncate">{post.neighborhood}</span>
          <span>·</span>
          <span className="shrink-0">댓글 {commentCount}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LikeButton id={post.id} baseCount={post.likeCount} />
          <ScrapButton id={post.id} />
        </div>
      </div>

      <Link
        to={`/qna/${post.id}`}
        aria-labelledby={titleId}
        className="absolute inset-0 z-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-600"
      />
    </article>
  );
}
