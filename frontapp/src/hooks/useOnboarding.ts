import { useSyncExternalStore } from "react";
import { onboardingStore } from "../store/onboarding";

export function useOnboarding() {
  const onboarded = useSyncExternalStore(
    onboardingStore.subscribe,
    onboardingStore.get,
    onboardingStore.get,
  );
  return { onboarded, complete: onboardingStore.complete, logout: onboardingStore.logout };
}
