import { Link } from "react-router-dom";
import { Flame, ThumbsUp } from "lucide-react";
import type { FeedTip } from "../../types";

export function FeaturedGuideCard({ tip }: { tip: FeedTip }) {
  const titleId = `featured-guide-${tip.id}`;
  return (
    <Link
      to={`/info/${tip.id}`}
      aria-labelledby={titleId}
      className="relative mx-5 flex flex-col gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-point-700 to-point-900 p-5 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-300"
    >
      <span className="flex w-fit items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-base font-semibold text-white">
        <Flame aria-hidden size={14} strokeWidth={2} />
        이달의 꿀팁
      </span>
      <h2 id={titleId} className="text-lg font-bold leading-snug text-white">
        {tip.title}
      </h2>
      <p className="line-clamp-2 text-base text-white/70">{tip.summary}</p>
      <div className="flex items-center gap-3 pt-1 text-base text-white/80">
        <span className="truncate">{tip.author}</span>
        <span className="flex items-center gap-1">
          <ThumbsUp aria-hidden size={14} strokeWidth={2} />
          {tip.likeCount}
        </span>
      </div>
    </Link>
  );
}
