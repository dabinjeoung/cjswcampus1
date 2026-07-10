import { useNavigate } from "react-router-dom";
import { MessageCircle, Ban, X } from "lucide-react";
import { getUser } from "../../data/users";
import { useProfileSheet } from "../../hooks/useProfileSheet";
import { useBlockedUsers } from "../../hooks/useEngagement";
import { useChatMembership } from "../../hooks/useChatMembership";
import { Avatar } from "./Avatar";

export function ProfileActionSheet() {
  const { openUserId, close } = useProfileSheet();
  const { has, toggle } = useBlockedUsers();
  const { joinDm } = useChatMembership();
  const navigate = useNavigate();

  if (!openUserId) return null;
  const user = getUser(openUserId);
  if (!user) return null;
  const blocked = has(openUserId);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="닫기"
        onClick={close}
        className="absolute inset-0 bg-black/50"
      />
      <div className="relative w-full max-w-[480px] rounded-t-2xl bg-card p-5 shadow-lg">
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center gap-3">
            <Avatar id={user.id} nickname={user.nickname} avatarUrl={user.avatarUrl} size="md" />
            <div>
              <p className="text-base font-semibold text-ink">{user.nickname}</p>
              <p className="text-base text-zinc-400 dark:text-zinc-500">
                {user.neighborhood} · 신뢰도 {user.trustScore}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <X aria-hidden size={18} />
          </button>
        </div>

        <div
          className="flex flex-col gap-1 pb-2"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.5rem)" }}
        >
          <button
            type="button"
            onClick={() => {
              joinDm(user.id);
              close();
              navigate(`/chat/dm-${user.id}`);
            }}
            className="flex min-h-12 items-center gap-3 rounded-lg px-3 text-base font-medium text-ink transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <MessageCircle aria-hidden size={18} strokeWidth={2} />
            채팅하기
          </button>
          <button
            type="button"
            onClick={() => toggle(user.id)}
            aria-pressed={blocked}
            className="flex min-h-12 items-center gap-3 rounded-lg px-3 text-base font-medium text-error-600 transition-colors hover:bg-error-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-error-500 dark:text-error-400 dark:hover:bg-error-900/20"
          >
            <Ban aria-hidden size={18} strokeWidth={2} />
            {blocked ? "차단 해제하기" : "차단하기"}
          </button>
        </div>
      </div>
    </div>
  );
}
