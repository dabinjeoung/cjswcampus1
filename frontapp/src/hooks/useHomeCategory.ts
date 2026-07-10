import { useSyncExternalStore } from "react";
import { homeCategoryStore } from "../store/homeCategory";

export function useHomeCategory() {
  const category = useSyncExternalStore(
    homeCategoryStore.subscribe,
    homeCategoryStore.get,
    homeCategoryStore.get,
  );
  return { category, setCategory: homeCategoryStore.set };
}
