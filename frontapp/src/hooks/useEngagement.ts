import { useSyncExternalStore } from "react";
import type { IdSetStore } from "../store/idSetStore";
import { likeStore, commentLikeStore, blockStore } from "../store/engagement";

const emptySet = new Set<string>();

function useIdSet(store: IdSetStore) {
  const ids = useSyncExternalStore(store.subscribe, store.getSnapshot, () => emptySet);
  return {
    has: (id: string) => ids.has(id),
    toggle: store.toggle,
    ids,
  };
}

export function useLikes() {
  return useIdSet(likeStore);
}

export function useCommentLikes() {
  return useIdSet(commentLikeStore);
}

export function useBlockedUsers() {
  return useIdSet(blockStore);
}
