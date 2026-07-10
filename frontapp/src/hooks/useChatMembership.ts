import { useSyncExternalStore } from "react";
import { dmContactsStore, leftRoomsStore } from "../store/chatMembership";

const emptySet = new Set<string>();

export function useChatMembership() {
  const dmContactIds = useSyncExternalStore(
    dmContactsStore.subscribe,
    dmContactsStore.getSnapshot,
    () => emptySet,
  );
  const leftRoomIds = useSyncExternalStore(
    leftRoomsStore.subscribe,
    leftRoomsStore.getSnapshot,
    () => emptySet,
  );

  return {
    dmContactIds,
    isLeft: (roomId: string) => leftRoomIds.has(roomId),
    joinDm(userId: string) {
      if (!dmContactsStore.has(userId)) dmContactsStore.toggle(userId);
      const roomId = `dm-${userId}`;
      if (leftRoomsStore.has(roomId)) leftRoomsStore.toggle(roomId);
    },
    leaveRoom(roomId: string) {
      if (!leftRoomsStore.has(roomId)) leftRoomsStore.toggle(roomId);
    },
  };
}
