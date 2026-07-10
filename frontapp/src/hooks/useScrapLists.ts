import { useSyncExternalStore } from "react";
import { scrapListsStore } from "../store/scrapLists";

export function useScrapLists() {
  const lists = useSyncExternalStore(
    scrapListsStore.subscribe,
    scrapListsStore.getLists,
    scrapListsStore.getLists,
  );
  const membership = useSyncExternalStore(
    scrapListsStore.subscribe,
    scrapListsStore.getMembership,
    scrapListsStore.getMembership,
  );

  return {
    lists,
    createList: scrapListsStore.createList,
    removeList: scrapListsStore.removeList,
    toggleMembership: scrapListsStore.toggleMembership,
    isMember: (listId: string, contentId: string) => (membership[listId] ?? []).includes(contentId),
    listsContaining: (contentId: string) =>
      lists.filter((l) => (membership[l.id] ?? []).includes(contentId)).map((l) => l.id),
    idsInList: (listId: string) => new Set(membership[listId] ?? []),
    isScrappedAnywhere: (contentId: string) =>
      Object.values(membership).some((ids) => ids.includes(contentId)),
  };
}
