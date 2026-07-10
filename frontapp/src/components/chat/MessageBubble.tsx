import { MapPin } from "lucide-react";
import { CURRENT_USER_ID, type ChatMessage } from "../../types";
import { getUser } from "../../data/users";

function timeLabel(iso: string) {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function MessageBubble({
  message,
  showSender,
}: {
  message: ChatMessage;
  showSender: boolean;
}) {
  const mine = message.senderId === CURRENT_USER_ID;
  const sender = getUser(message.senderId);

  const bubbleTone = mine
    ? "bg-point-600 text-white rounded-br-sm"
    : "bg-zinc-200 text-ink rounded-bl-sm dark:bg-zinc-700";

  return (
    <div className={`flex flex-col gap-1 ${mine ? "items-end" : "items-start"}`}>
      {showSender && !mine ? (
        <span className="px-1 text-base text-zinc-400 dark:text-zinc-500">{sender?.nickname}</span>
      ) : null}

      {message.location ? (
        <a
          href={`https://www.openstreetmap.org/?mlat=${message.location.lat}&mlon=${message.location.lng}#map=17/${message.location.lat}/${message.location.lng}`}
          target="_blank"
          rel="noreferrer"
          className={`flex max-w-[75%] items-center gap-2 rounded-2xl px-3.5 py-2.5 text-base transition-opacity hover:opacity-90 ${bubbleTone}`}
        >
          <MapPin aria-hidden size={16} strokeWidth={2} className="shrink-0" />
          <span className="truncate underline-offset-2 hover:underline">
            {message.location.label}
          </span>
        </a>
      ) : (
        <p className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-base leading-relaxed ${bubbleTone}`}>
          {message.body}
        </p>
      )}

      <span className="px-1 text-base text-zinc-400 dark:text-zinc-500">
        {timeLabel(message.createdAt)}
      </span>
    </div>
  );
}
