import type { AudienceSegment } from "../types";

const STORAGE_KEY = "app:audience-segment";

type Segment = AudienceSegment | null;
type Listener = () => void;

function load(): Segment {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "young" || raw === "senior" ? raw : null;
  } catch {
    return null;
  }
}

function persist(value: Segment) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let segment: Segment = load();
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const audienceSegmentStore = {
  get() {
    return segment;
  },
  set(value: Segment) {
    segment = value;
    persist(value);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
