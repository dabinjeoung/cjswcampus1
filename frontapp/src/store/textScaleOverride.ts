const STORAGE_KEY = "app:text-scale-override";

type Override = boolean | null;
type Listener = () => void;

function load(): Override {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "true") return true;
    if (raw === "false") return false;
    return null;
  } catch {
    return null;
  }
}

function persist(value: Override) {
  try {
    if (value === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let override: Override = load();
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

/** null = 나이 기준 자동 판단을 따름, true/false = 마이페이지에서 수동으로 고정한 값 */
export const textScaleOverrideStore = {
  get() {
    return override;
  },
  set(value: Override) {
    override = value;
    persist(value);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
