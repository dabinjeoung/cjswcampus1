import { useSyncExternalStore } from "react";
import { audienceSegmentStore } from "../store/audienceSegment";

export function useAudienceSegment() {
  const segment = useSyncExternalStore(
    audienceSegmentStore.subscribe,
    audienceSegmentStore.get,
    audienceSegmentStore.get,
  );
  return { segment, setSegment: audienceSegmentStore.set };
}
