import type { Comment } from "../types";
import { comments as seedComments } from "../data/comments";

const STORAGE_KEY = "app:comments:extra";
type Listener = () => void;

function loadExtra(): Comment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Comment[]) : [];
  } catch {
    return [];
  }
}

function persist(extra: Comment[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(extra));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let extra: Comment[] = loadExtra();
let cachedAll: Comment[] = [...seedComments, ...extra];
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const commentsStore = {
  getAll() {
    return cachedAll;
  },
  add(comment: Comment) {
    extra = [...extra, comment];
    persist(extra);
    cachedAll = [...seedComments, ...extra];
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
