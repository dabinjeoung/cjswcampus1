import { useParams, Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { feedTips } from "../data/feed";
import { TrustBadge } from "../components/common/TrustBadge";
import { LikeButton } from "../components/common/LikeButton";
import { ScrapButton } from "../components/common/ScrapButton";
import { PageHeader } from "../components/layout/PageHeader";

export function InfoDetailPage() {
  const { tipId } = useParams();
  const tip = feedTips.find((t) => t.id === tipId);

  if (!tip) {
    return (
      <div>
        <PageHeader title="정보" showBack />
        <div className="flex flex-col items-center gap-3 px-6 py-24 text-center text-zinc-400 dark:text-zinc-500">
          <p className="text-base">글을 찾을 수 없어요.</p>
          <Link
            to="/"
            className="rounded-md text-base font-medium text-point-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
          >
            홈으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="정보" showBack />
      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-base font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              <ShieldCheck aria-hidden size={12} strokeWidth={2} />
              {tip.author}
            </span>
            <TrustBadge score={tip.trustScore} />
          </div>
          <h1 className="text-lg font-semibold text-ink">{tip.title}</h1>
          <p className="text-base text-zinc-400 dark:text-zinc-500">{tip.source}</p>
        </div>

        <p className="whitespace-pre-line text-base leading-relaxed text-ink/90">{tip.summary}</p>

        <div className="flex items-center gap-2">
          <LikeButton id={tip.id} baseCount={tip.likeCount} size="md" />
          <ScrapButton id={tip.id} size="md" />
        </div>
      </div>
    </div>
  );
}
