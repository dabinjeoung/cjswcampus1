import { CATEGORY_LABELS, CATEGORY_ICONS, type Category } from "../../types";
import { useLargeTextMode } from "../../hooks/useLargeTextMode";

const BADGE_TONE = "bg-white text-[#1e2f56] border border-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-transparent";

/* 큰글씨(시니어) 모드에서는 카테고리별로 색을 다르게 줘서 한눈에 구분되게 한다 */
const SENIOR_BADGE_TONES: Record<Category, string> = {
  생활: "bg-[#dff5ff] text-[#2f7a99] dark:bg-[#dff5ff]/15 dark:text-[#9bdcf0]",
  회사: "bg-[#ffe9db] text-[#a8623d] dark:bg-[#ffe9db]/15 dark:text-[#f0b894]",
  정보: "bg-[#f4e9fe] text-[#7d5aa6] dark:bg-[#f4e9fe]/15 dark:text-[#d2b8ee]",
  일상: "bg-[#e4facd] text-[#3a5419] dark:bg-[#e4facd]/15 dark:text-[#b7dba0]",
};

export function CategoryBadge({ category }: { category: Category }) {
  const { isLargeText } = useLargeTextMode();
  const Icon = CATEGORY_ICONS[category];
  const tone = isLargeText ? SENIOR_BADGE_TONES[category] : BADGE_TONE;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-base font-medium ${tone}`}>
      <Icon aria-hidden size={12} strokeWidth={2} />
      {CATEGORY_LABELS[category]}
    </span>
  );
}
