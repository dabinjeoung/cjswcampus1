import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface TierItem {
  id: string;
  title: string;
  href: string;
}

interface HomeTierSectionProps {
  emoji: string;
  title: string;
  items: TierItem[];
  moreHref?: string;
}

/** 홈 화면의 "층" 하나 — 제목만 보이는 3개 행 목록으로, 요약/작성자/버튼 등은 표시하지 않는다. */
export function HomeTierSection({ emoji, title, items, moreHref }: HomeTierSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="mx-5 flex flex-col gap-2 rounded-2xl border border-divider bg-[light-dark(#ffffff,#111111)] p-4">
      <div className="home-tier-header-row flex items-center justify-between">
        <h2 className="home-tier-heading inline-flex items-center gap-1.5 rounded-full bg-point-100 px-3 py-1 text-base font-semibold text-point-800 dark:bg-point-900/30 dark:text-point-200">
          <span aria-hidden>{emoji}</span>
          {title}
        </h2>
        {moreHref ? (
          <Link
            to={moreHref}
            className="home-tier-more flex items-center gap-0.5 rounded text-base font-medium text-point-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
          >
            전체보기
            <ChevronRight aria-hidden size={14} strokeWidth={2} />
          </Link>
        ) : null}
      </div>
      <div className="flex flex-col">
        {items.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            className={`home-tier-item flex items-center justify-between gap-2 py-3 text-base font-medium text-ink transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-600 dark:hover:bg-white/5 ${
              i !== items.length - 1 ? "border-b border-divider" : ""
            }`}
          >
            <span className="truncate">{item.title}</span>
            <ChevronRight
              aria-hidden
              size={16}
              strokeWidth={2}
              className="shrink-0 text-zinc-400 dark:text-zinc-500"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
