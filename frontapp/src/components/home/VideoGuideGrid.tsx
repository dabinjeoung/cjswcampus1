import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import type { FeedTip } from "../../types";

export function VideoGuideGrid({ tips }: { tips: FeedTip[] }) {
  if (tips.length === 0) return null;
  return (
    <div className="grid grid-cols-2 gap-3 px-5">
      {tips.map((tip) => (
        <Link
          key={tip.id}
          to={`/info/${tip.id}`}
          className="flex flex-col gap-1.5 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
        >
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-600 to-zinc-800">
            <div className="flex size-9 items-center justify-center rounded-full bg-white/90 text-zinc-900">
              <Play aria-hidden size={16} strokeWidth={2} fill="currentColor" />
            </div>
          </div>
          <span className="line-clamp-2 text-base font-semibold leading-snug text-ink">
            {tip.title}
          </span>
          <span className="text-base text-zinc-400 dark:text-zinc-500">{tip.author}</span>
        </Link>
      ))}
    </div>
  );
}
