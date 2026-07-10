import { useCallback, useSyncExternalStore } from "react";
import { categoryOrderStore } from "../store/categoryOrder";

export function useCategoryOrder(defaultOrder: string[]) {
  const getSnapshot = useCallback(() => categoryOrderStore.get(defaultOrder), [defaultOrder]);
  const order = useSyncExternalStore(categoryOrderStore.subscribe, getSnapshot, getSnapshot);
  return { order, setOrder: categoryOrderStore.set };
}
