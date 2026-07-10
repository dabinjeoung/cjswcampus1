import { Link } from "react-router-dom";
import { Play, ShieldCheck } from "lucide-react";
import type { FeedTip } from "../../types";
import { TrustBadge } from "../common/TrustBadge";
import { LikeButton } from "../common/LikeButton";
import { ScrapButton } from "../common/ScrapButton";

function YoutubeAttachment() {
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900">
      <div className="flex size-12 items-center justify-center rounded-full bg-white/90 text-zinc-900">
        <Play aria-hidden size={20} strokeWidth={2} fill="currentColor" />
      </div>
      <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 text-base font-medium text-white">
        유튜브 영상
      </span>
    </div>
  );
}

interface FeedCardProps {
  tip: FeedTip;
  /** "featured" is used for the single "오늘의 꿀팁!" pick on Home; everything else stays flat. */
  variant?: "flat" | "featured";
}

export function FeedCard({ tip, variant = "flat" }: FeedCardProps) {
  const titleId = `tip-title-${tip.id}`;
  const featured = variant === "featured";

  return (
    <article
      className={
        featured
          ? "relative flex flex-col gap-2 rounded-xl border border-point-200 bg-point-50 p-5 shadow-sm transition-all hover:border-point-300 hover:shadow-md dark:border-point-800 dark:bg-point-900/20 dark:hover:border-point-600"
          : "relative flex flex-col gap-2 border-b border-divider px-5 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
      }
    >
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-base font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          <ShieldCheck aria-hidden size={12} strokeWidth={2} />
          {tip.author}
        </span>
        <TrustBadge score={tip.trustScore} />
      </div>

      {tip.youtubeVideoId ? <YoutubeAttachment /> : null}

      <h2 id={titleId} className="text-base font-semibold text-ink">
        {tip.title}
      </h2>
      <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{tip.summary}</p>

      <div className="card-footer-row flex items-center justify-between gap-2 pt-1">
        <span className="min-w-0 truncate text-base text-zinc-400 dark:text-zinc-500">{tip.source}</span>
        <div className="flex shrink-0 items-center gap-2">
          <LikeButton id={tip.id} baseCount={tip.likeCount} />
          <ScrapButton id={tip.id} />
        </div>
      </div>

      <Link
        to={`/info/${tip.id}`}
        aria-labelledby={titleId}
        className={
          featured
            ? "absolute inset-0 z-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
            : "absolute inset-0 z-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-600"
        }
      />
    </article>
  );
}
