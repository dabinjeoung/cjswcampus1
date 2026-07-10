import { useParams, Link } from "react-router-dom";
import { sharingItems } from "../data/sharing";
import { SharingCategoryBadge } from "../components/sharing/SharingCategoryBadge";
import { SharingStatusBadge } from "../components/sharing/SharingStatusBadge";
import { LikeButton } from "../components/common/LikeButton";
import { ScrapButton } from "../components/common/ScrapButton";
import { AuthorProfile } from "../components/common/AuthorProfile";
import { CommentSection } from "../components/qna/CommentSection";
import { SharingCard } from "../components/sharing/SharingCard";
import { PageHeader } from "../components/layout/PageHeader";

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function SharingDetailPage() {
  const { itemId } = useParams();
  const item = sharingItems.find((i) => i.id === itemId);
  const relatedItems = item
    ? sharingItems.filter((i) => i.id !== item.id && i.category === item.category).slice(0, 3)
    : [];

  if (!item) {
    return (
      <div>
        <PageHeader title="동네 나눔" showBack />
        <div className="flex flex-col items-center gap-3 px-6 py-24 text-center text-zinc-400 dark:text-zinc-500">
          <p className="text-base">글을 찾을 수 없어요.</p>
          <Link
            to="/sharing"
            className="rounded-md text-base font-medium text-point-600 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 dark:text-point-400"
          >
            나눔 목록으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="동네 나눔" showBack />
      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5">
            <SharingCategoryBadge category={item.category} />
            <SharingStatusBadge status={item.status} />
          </div>
          <h1 className="text-lg font-semibold text-ink">{item.title}</h1>
          <div className="flex items-center justify-between gap-2">
            <AuthorProfile userId={item.authorId} />
            <span className="shrink-0 text-base text-zinc-400 dark:text-zinc-500">
              {formatDate(item.createdAt)}
            </span>
          </div>
        </div>

        <p className="whitespace-pre-line text-base leading-relaxed text-ink/90">
          {item.description}
        </p>

        <div className="flex items-center gap-2">
          <LikeButton id={item.id} baseCount={item.likeCount} size="md" />
          <ScrapButton id={item.id} size="md" />
        </div>

        <CommentSection contentId={item.id} />

        {relatedItems.length > 0 ? (
          <div className="-mx-5 flex flex-col gap-2 border-t border-divider pt-4">
            <h2 className="px-5 text-base font-semibold text-ink">비슷한 나눔글</h2>
            <div className="flex flex-col">
              {relatedItems.map((i) => (
                <SharingCard key={i.id} item={i} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
