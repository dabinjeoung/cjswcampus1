import { useState } from "react";
import { chatRooms, resolveDmRoom } from "../data/chatRooms";
import { useChatMembership } from "../hooks/useChatMembership";
import { ChatRoomCard } from "../components/chat/ChatRoomCard";
import { SearchBar } from "../components/common/SearchBar";
import { PageHeader } from "../components/layout/PageHeader";
import { ProfileHeaderAction } from "../components/layout/ProfileHeaderAction";
import type { ChatRoom } from "../types";

export function ChatListPage() {
  const [query, setQuery] = useState("");
  const { dmContactIds, isLeft } = useChatMembership();

  const dmRooms = [...dmContactIds]
    .map((userId) => resolveDmRoom(userId))
    .filter((room): room is ChatRoom => room !== null);
  const rooms = [...chatRooms, ...dmRooms].filter((room) => !isLeft(room.id));

  const q = query.trim().toLowerCase();
  const filtered = q
    ? rooms.filter(
        (room) =>
          room.name.toLowerCase().includes(q) ||
          (room.description ?? "").toLowerCase().includes(q),
      )
    : rooms;

  return (
    <div>
      <PageHeader title="홀로서기!" action={<ProfileHeaderAction />} />
      <div className="flex flex-col gap-4 p-5">
        <h1 className="home-content-title text-[21px] font-bold text-ink">채팅</h1>
        <p className="text-base text-zinc-400 dark:text-zinc-500">
          다른 오픈채팅방을 검색해서 들어가보세요.
        </p>
        <SearchBar value={query} onChange={setQuery} placeholder="오픈채팅방을 검색해보세요" />
        <div className="flex flex-col gap-3">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-base text-zinc-400 dark:text-zinc-500">
              대화방이 없어요.
            </p>
          ) : (
            filtered.map((room) => <ChatRoomCard key={room.id} room={room} />)
          )}
        </div>
      </div>
    </div>
  );
}
