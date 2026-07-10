import { Link } from "react-router-dom";
import { Eye, Play, ShieldCheck, ThumbsUp } from "lucide-react";
import type { FeedTip } from "../../types";
import { TrustBadge } from "../common/TrustBadge";

const THUMB_TONES = [
  "from-amber-300 via-orange-300 to-rose-300",
  "from-sky-300 via-blue-300 to-indigo-300",
  "from-emerald-300 via-teal-300 to-cyan-300",
  "from-fuchsia-300 via-purple-300 to-violet-300",
];

function toneForId(id: string) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) % THUMB_TONES.length;
  return THUMB_TONES[hash];
}

/** 좋아요·신뢰도로 계산한 표시용 조회수 — 실제 조회 트래킹이 붙기 전까지 쓰는 임시값 */
function pseudoViews(tip: FeedTip) {
  return tip.likeCount * 6 + tip.trustScore * 3;
}

export function GuideCard({ tip }: { tip: FeedTip }) {
  const titleId = `guide-title-${tip.id}`;

  return (
    <article className="relative flex flex-col gap-3 rounded-2xl border border-divider bg-[light-dark(#ffffff,#111111)] p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-point-100 text-point-700 dark:bg-point-900/30 dark:text-point-200">
          <ShieldCheck aria-hidden size={14} strokeWidth={2} />
        </span>
        <span className="min-w-0 flex-1 truncate text-base font-semibold text-ink">{tip.author}</span>
        <TrustBadge score={tip.trustScore} />
      </div>

      {tip.youtubeVideoId ? (
        <div
          aria-hidden
          className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-900"
        >
          <div className="flex size-11 items-center justify-center rounded-full bg-white/90 text-zinc-900">
            <Play aria-hidden size={18} strokeWidth={2} fill="currentColor" />
          </div>
        </div>
      ) : (
        <div
          aria-hidden
          className={`flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-4xl ${toneForId(tip.id)}`}
        >
          💡
        </div>
      )}

      <div className="flex flex-col gap-1">
        <h2 id={titleId} className="text-lg font-bold leading-snug text-ink">
          {tip.title}
        </h2>
        <p className="line-clamp-2 text-base text-zinc-500 dark:text-zinc-400">{tip.summary}</p>
      </div>

      <div className="flex items-center gap-4 text-base text-zinc-400 dark:text-zinc-500">
        <span className="flex items-center gap-1">
          <ThumbsUp aria-hidden size={14} strokeWidth={2} />
          {tip.likeCount}
        </span>
        <span className="flex items-center gap-1">
          <Eye aria-hidden size={14} strokeWidth={2} />
          {pseudoViews(tip)}
        </span>
      </div>

      <Link
        to={`/info/${tip.id}`}
        aria-labelledby={titleId}
        className="absolute inset-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
      />
    </article>
  );
}
