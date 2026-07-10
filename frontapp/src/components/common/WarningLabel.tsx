import { TriangleAlert } from "lucide-react";
import { useLargeTextMode } from "../../hooks/useLargeTextMode";

export function WarningLabel({ reason }: { reason?: string }) {
  const { isLargeText } = useLargeTextMode();
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-error-300 bg-error-50 px-3 py-2.5 text-base text-error-700 dark:border-error-700 dark:bg-error-900/40 dark:text-error-300"
    >
      <TriangleAlert
        aria-hidden
        size={isLargeText ? 24 : 16}
        strokeWidth={2}
        className="mt-0.5 shrink-0"
      />
      <span>
        <strong className="font-semibold">위험한 글로 판정되었습니다.</strong>
        {reason ? <span className="ml-1">{reason}</span> : null}
      </span>
    </div>
  );
}
