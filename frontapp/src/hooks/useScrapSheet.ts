import { useSyncExternalStore } from "react";
import { scrapSheetStore } from "../store/scrapSheet";

export function useScrapSheet() {
  const openContentId = useSyncExternalStore(
    scrapSheetStore.subscribe,
    scrapSheetStore.getSnapshot,
    () => null,
  );
  return {
    openContentId,
    open: scrapSheetStore.open,
    close: scrapSheetStore.close,
  };
}
