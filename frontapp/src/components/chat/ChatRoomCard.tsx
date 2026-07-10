import { Link } from "react-router-dom";
import { Users, ChevronRight } from "lucide-react";
import type { ChatRoom } from "../../types";
import { chatMessages } from "../../data/chatMessages";

export function ChatRoomCard({ room }: { room: ChatRoom }) {
  const lastMessage = chatMessages
    .filter((m) => m.roomId === room.id)
    .at(-1);
  const preview = lastMessage
    ? (lastMessage.location ? `📍 ${lastMessage.location.label}` : lastMessage.body)
    : room.description;

  return (
    <Link
      to={`/chat/${room.id}`}
      className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-[light-dark(#ffffff,#111111)] p-4 shadow-sm transition-all hover:border-point-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 dark:border-zinc-700 dark:hover:border-point-700"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-point-100 text-point-700 dark:bg-point-900/40 dark:text-point-300">
        <Users aria-hidden size={20} strokeWidth={2} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base font-semibold text-ink">{room.name}</span>
        <span className="truncate text-base text-zinc-400 dark:text-zinc-500">{preview}</span>
      </span>
      <ChevronRight aria-hidden size={18} className="shrink-0 text-zinc-300 dark:text-zinc-600" />
    </Link>
  );
}
