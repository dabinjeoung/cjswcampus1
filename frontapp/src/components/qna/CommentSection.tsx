import { useState } from "react";
import { Send } from "lucide-react";
import { type Comment, CURRENT_USER_ID } from "../../types";
import { useComments } from "../../hooks/useComments";
import { LikeButton } from "../common/LikeButton";
import { AuthorProfile } from "../common/AuthorProfile";

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / (1000 * 60));
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

export function CommentSection({ contentId }: { contentId: string }) {
  const { comments: allComments, addComment } = useComments();
  const comments = allComments.filter((c) => c.contentId === contentId);
  const [draft, setDraft] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      contentId,
      authorId: CURRENT_USER_ID,
      body,
      createdAt: new Date().toISOString(),
      likeCount: 0,
    };
    addComment(newComment);
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="border-t border-zinc-100 pt-4 text-base font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
        댓글 {comments.length}개
      </div>

      {comments.length === 0 ? (
        <p className="py-6 text-center text-base text-zinc-400 dark:text-zinc-500">
          첫 댓글을 남겨보세요.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => (
            <li key={comment.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <AuthorProfile userId={comment.authorId} size="sm" showNeighborhood={false} />
                <span className="shrink-0 text-base text-zinc-400 dark:text-zinc-500">
                  {timeAgo(comment.createdAt)}
                </span>
              </div>
              <p className="text-base leading-relaxed text-ink/90">{comment.body}</p>
              <LikeButton id={comment.id} baseCount={comment.likeCount} variant="comment" />
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <label htmlFor="comment-input" className="sr-only">
          댓글 입력
        </label>
        <textarea
          id="comment-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="댓글을 남겨보세요"
          rows={1}
          className="min-h-11 flex-1 resize-none rounded-lg border border-zinc-200 px-3 py-2.5 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="댓글 등록"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-point-600 text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send aria-hidden size={16} strokeWidth={2} />
        </button>
      </form>
    </div>
  );
}
