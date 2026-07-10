import type { HomeCategoryId } from "../types";
import { audienceSegmentStore } from "./audienceSegment";

const STORAGE_KEY = "app:home-category";

type Listener = () => void;

function isValid(value: string | null): value is HomeCategoryId {
  return value === "independent" || value === "earlyCareer" || value === "senior";
}

function load(): HomeCategoryId {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (isValid(raw)) return raw;
    return audienceSegmentStore.get() === "senior" ? "senior" : "independent";
  } catch {
    return "independent";
  }
}

function persist(value: HomeCategoryId) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let category = load();
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

/** 홈 상단에서 고르는 3개 카테고리(자취생활/사회초년생/쉬운 생활) 중 마지막 선택 */
export const homeCategoryStore = {
  get() {
    return category;
  },
  set(value: HomeCategoryId) {
    category = value;
    persist(value);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
