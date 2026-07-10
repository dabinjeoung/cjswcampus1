import { PackageCheck, PackageOpen } from "lucide-react";
import { useLargeTextMode } from "../../hooks/useLargeTextMode";
import type { SharingStatus } from "../../types";

export function SharingStatusBadge({ status }: { status: SharingStatus }) {
  const { isLargeText } = useLargeTextMode();
  const isActive = status === "나눔중";

  const tone = isLargeText
    ? isActive
      ? "bg-green-600 text-white dark:bg-green-500"
      : "bg-red-600 text-white dark:bg-red-500"
    : isActive
      ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900"
      : "bg-zinc-200 text-zinc-600 dark:bg-zinc-700/60 dark:text-zinc-400";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-base font-medium ${tone}`}>
      {isLargeText ? (
        isActive ? (
          <PackageOpen aria-hidden size={13} strokeWidth={2.25} />
        ) : (
          <PackageCheck aria-hidden size={13} strokeWidth={2.25} />
        )
      ) : null}
      {status}
    </span>
  );
}
