import { useSyncExternalStore } from "react";
import { profileSheetStore } from "../store/profileSheet";

export function useProfileSheet() {
  const openUserId = useSyncExternalStore(
    profileSheetStore.subscribe,
    profileSheetStore.getSnapshot,
    () => null,
  );
  return {
    openUserId,
    open: profileSheetStore.open,
    close: profileSheetStore.close,
  };
}
