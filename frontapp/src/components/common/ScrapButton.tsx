import { Bookmark } from "lucide-react";
import { useScrapLists } from "../../hooks/useScrapLists";
import { scrapSheetStore } from "../../store/scrapSheet";

interface ScrapButtonProps {
  id: string;
  size?: "sm" | "md";
}

export function ScrapButton({ id, size = "sm" }: ScrapButtonProps) {
  const { isScrappedAnywhere } = useScrapLists();
  const scrapped = isScrappedAnywhere(id);

  const sizing = size === "md" ? "size-11 rounded-full" : "size-9 rounded-full";
  const iconSize = size === "md" ? 18 : 15;

  return (
    <button
      type="button"
      onClick={() => scrapSheetStore.open(id)}
      aria-pressed={scrapped}
      aria-label={scrapped ? "스크랩 리스트 편집" : "스크랩"}
      className={`relative z-10 flex shrink-0 items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-90 ${sizing} ${
        scrapped
          ? "bg-point-100 text-point-700 dark:bg-point-900/40 dark:text-point-300"
          : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
      }`}
    >
      <Bookmark
        aria-hidden
        size={iconSize}
        strokeWidth={2}
        fill={scrapped ? "currentColor" : "none"}
      />
    </button>
  );
}
