import { SHARING_CATEGORY_LABELS, SHARING_CATEGORY_ICONS, type SharingCategory } from "../../types";

const BADGE_TONES: Record<SharingCategory, string> = {
  가전: "bg-[#dff5ff] text-[#2f7a99] dark:bg-[#dff5ff]/15 dark:text-[#9bdcf0]",
  가구: "bg-[#fffde7] text-[#b68500] dark:bg-[#f9f0cc]/15 dark:text-[#e6d488]",
  의류: "bg-[#f4e9fe] text-[#7d5aa6] dark:bg-[#f4e9fe]/15 dark:text-[#d2b8ee]",
  도서: "bg-[#e4facd] text-[#3a5419] dark:bg-[#e5f5d2]/15 dark:text-[#b7dba0]",
  기타: "bg-[#ffe9db] text-[#a8623d] dark:bg-[#ffe9db]/15 dark:text-[#f0b894]",
};

export function SharingCategoryBadge({ category }: { category: SharingCategory }) {
  const Icon = SHARING_CATEGORY_ICONS[category];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-base font-medium ${BADGE_TONES[category]}`}
    >
      <Icon aria-hidden size={12} strokeWidth={2} />
      {SHARING_CATEGORY_LABELS[category]}
    </span>
  );
}
