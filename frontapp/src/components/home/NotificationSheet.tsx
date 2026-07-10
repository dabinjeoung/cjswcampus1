import { BellOff, X } from "lucide-react";

export function NotificationSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button type="button" aria-label="닫기" onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div className="relative w-full max-w-[480px] rounded-t-2xl bg-card p-5 shadow-lg">
        <div className="flex items-center justify-between pb-2">
          <h2 className="text-base font-semibold text-ink">알림</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <X aria-hidden size={18} />
          </button>
        </div>
        <div
          className="flex flex-col items-center gap-2 py-10 text-center text-zinc-400 dark:text-zinc-500"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1.5rem)" }}
        >
          <BellOff aria-hidden size={28} strokeWidth={1.5} />
          <p className="text-base">아직 알림이 없어요.</p>
        </div>
      </div>
    </div>
  );
}
