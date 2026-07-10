import { Heart } from "lucide-react";
import { useLikes, useCommentLikes } from "../../hooks/useEngagement";

interface LikeButtonProps {
  id: string;
  baseCount: number;
  size?: "sm" | "md";
  variant?: "content" | "comment";
}

export function LikeButton({ id, baseCount, size = "sm", variant = "content" }: LikeButtonProps) {
  const contentLikes = useLikes();
  const commentLikes = useCommentLikes();
  const { has, toggle } = variant === "comment" ? commentLikes : contentLikes;
  const liked = has(id);
  const count = baseCount + (liked ? 1 : 0);

  const sizing =
    size === "md"
      ? "h-11 gap-1.5 rounded-full px-4 text-base"
      : "h-9 gap-1 rounded-full px-2.5 text-base";
  const iconSize = size === "md" ? 18 : 15;

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={liked}
      aria-label={`좋아요 ${count}개${liked ? ", 좋아요 누름" : ""}`}
      className={`relative z-10 flex shrink-0 items-center font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-90 ${sizing} ${
        liked
          ? "bg-point-100 text-point-700 dark:bg-point-900/40 dark:text-point-300"
          : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
      }`}
    >
      <Heart aria-hidden size={iconSize} strokeWidth={2} fill={liked ? "currentColor" : "none"} />
      {count}
    </button>
  );
}
