export function TrustBadge({ score }: { score: number }) {
  const tone =
    score >= 90
      ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900"
      : score >= 80
        ? "bg-zinc-400 text-white dark:bg-zinc-600 dark:text-zinc-100"
        : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-500";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-base font-medium ${tone}`}>
      신뢰도 {score}
    </span>
  );
}
