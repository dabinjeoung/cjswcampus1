import { useSyncExternalStore } from "react";
import { commentsStore } from "../store/commentsStore";

export function useComments() {
  const comments = useSyncExternalStore(
    commentsStore.subscribe,
    commentsStore.getAll,
    commentsStore.getAll,
  );
  return { comments, addComment: commentsStore.add };
}
