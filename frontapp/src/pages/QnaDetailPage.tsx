import { useParams, Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { posts } from "../data/posts";
import { CategoryBadge } from "../components/common/CategoryBadge";
import { WarningLabel } from "../components/common/WarningLabel";
import { LikeButton } from "../components/common/LikeButton";
import { ScrapButton } from "../components/common/ScrapButton";
import { AuthorProfile } from "../components/common/AuthorProfile";
import { CommentSection } from "../components/qna/CommentSection";
import { PostCard } from "../components/qna/PostCard";
import { PageHeader } from "../components/layout/PageHeader";

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function QnaDetailPage() {
  const { postId } = useParams();
  const post = posts.find((p) => p.id === postId);
  const relatedPosts = post
    ? posts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3)
    : [];

  if (!post) {
    return (
      <div>
        <PageHeader title="커뮤니티" showBack />
        <div className="flex flex-col items-center gap-3 px-6 py-24 text-center text-zinc-400 dark:text-zinc-500">
          <p className="text-base">글을 찾을 수 없어요.</p>
          <Link
            to="/qna"
            className="rounded-md text-base font-medium text-point-600 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 dark:text-point-400"
          >
            커뮤니티 목록으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="커뮤니티" showBack />
      <div className="flex flex-col gap-5 p-5">
        {post.isFlagged ? <WarningLabel reason={post.flagReason} /> : null}

        <div className="flex flex-col gap-3">
          <CategoryBadge category={post.category} />
          <h1 className="text-lg font-semibold text-ink">{post.title}</h1>
          <div className="post-meta-row flex items-center justify-between gap-2">
            <AuthorProfile userId={post.authorId} />
            <span className="shrink-0 text-base text-zinc-400 dark:text-zinc-500">
              {formatDate(post.createdAt)}
            </span>
          </div>
        </div>

        <p className="whitespace-pre-line text-base leading-relaxed text-ink/90">
          {post.body}
        </p>

        <div className="flex items-center gap-2">
          <LikeButton id={post.id} baseCount={post.likeCount} size="md" />
          <ScrapButton id={post.id} size="md" />
        </div>

        {post.hasAiAnswer && post.aiAnswer ? (
          <div className="flex flex-col gap-1.5 rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
            <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-200 bg-gradient-to-r from-yellow-50 to-amber-100 px-2 py-0.5 text-base font-semibold text-amber-700 dark:border-amber-800/50 dark:from-yellow-500/10 dark:to-amber-500/10 dark:text-amber-200">
              <Sparkles aria-hidden size={12} strokeWidth={2} />
              AI 즉답
            </span>
            <p className="text-base leading-relaxed text-ink/90">{post.aiAnswer}</p>
          </div>
        ) : null}

        <CommentSection contentId={post.id} />

        {relatedPosts.length > 0 ? (
          <div className="-mx-5 flex flex-col gap-2 border-t border-divider pt-4">
            <h2 className="px-5 text-base font-semibold text-ink">비슷한 게시글</h2>
            <div className="flex flex-col">
              {relatedPosts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
