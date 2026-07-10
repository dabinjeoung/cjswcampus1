import { useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MapPin, Send, LogOut } from "lucide-react";
import { chatRooms, resolveDmRoom } from "../data/chatRooms";
import { chatMessages as seedMessages } from "../data/chatMessages";
import { CURRENT_USER_ID, type ChatMessage, type ChatRoom } from "../types";
import { useChatMembership } from "../hooks/useChatMembership";
import { MessageBubble } from "../components/chat/MessageBubble";
import { LocationPickerSheet } from "../components/chat/LocationPickerSheet";
import { PageHeader } from "../components/layout/PageHeader";

function resolveRoom(roomId: string): ChatRoom | null {
  const seeded = chatRooms.find((r) => r.id === roomId);
  if (seeded) return seeded;
  if (roomId.startsWith("dm-")) return resolveDmRoom(roomId.slice(3));
  return null;
}

export function ChatRoomPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { leaveRoom } = useChatMembership();
  const room = useMemo(() => (roomId ? resolveRoom(roomId) : null), [roomId]);
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    roomId ? seedMessages.filter((m) => m.roomId === roomId) : [],
  );
  const [draft, setDraft] = useState("");
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  if (!room) {
    return (
      <div>
        <PageHeader title="채팅" showBack />
        <div className="flex flex-col items-center gap-3 px-6 py-24 text-center text-zinc-400 dark:text-zinc-500">
          <p className="text-base">채팅방을 찾을 수 없어요.</p>
          <Link
            to="/chat"
            className="rounded-md text-base font-medium text-point-600 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 dark:text-point-400"
          >
            채팅 목록으로
          </Link>
        </div>
      </div>
    );
  }

  function sendMessage(partial: Pick<ChatMessage, "body" | "location">) {
    if (!room) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        roomId: room.id,
        senderId: CURRENT_USER_ID,
        createdAt: new Date().toISOString(),
        ...partial,
      },
    ]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    sendMessage({ body, location: undefined });
    setDraft("");
  }

  function handleLeave() {
    if (!room) return;
    leaveRoom(room.id);
    navigate("/chat");
  }

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title={room.name}
        showBack
        action={
          <button
            type="button"
            onClick={handleLeave}
            className="flex min-h-9 items-center gap-1 rounded-full px-3 text-base font-semibold text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            <LogOut aria-hidden size={14} strokeWidth={2} />
            나가기
          </button>
        }
      />

      <div className="flex flex-1 flex-col gap-3 p-4">
        {messages.length === 0 ? (
          <p className="py-16 text-center text-base text-zinc-400 dark:text-zinc-500">
            대화를 시작해보세요.
          </p>
        ) : (
          messages.map((message, index) => (
            <MessageBubble
              key={message.id}
              message={message}
              showSender={room.isGroup && messages[index - 1]?.senderId !== message.senderId}
            />
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="sticky bottom-0 z-10 flex items-center gap-2 border-t border-zinc-200 bg-card/95 p-3 backdrop-blur dark:border-zinc-700"
      >
        <button
          type="button"
          onClick={() => setShowLocationPicker(true)}
          aria-label="위치 보내기"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 active:scale-90 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <MapPin aria-hidden size={20} strokeWidth={2} />
        </button>
        <label htmlFor="chat-input" className="sr-only">
          메시지 입력
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="메시지를 입력하세요"
          className="min-h-11 flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-4 text-base outline-none transition-colors focus:border-point-400 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="메시지 보내기"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-point-600 text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send aria-hidden size={16} strokeWidth={2} />
        </button>
      </form>

      {showLocationPicker ? (
        <LocationPickerSheet
          onClose={() => setShowLocationPicker(false)}
          onPick={(location) => {
            sendMessage({ body: undefined, location });
            setShowLocationPicker(false);
          }}
        />
      ) : null}
    </div>
  );
}
