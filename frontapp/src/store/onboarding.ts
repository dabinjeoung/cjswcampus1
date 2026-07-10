const STORAGE_KEY = "app:onboarded";

type Listener = () => void;

function load(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function persist(value: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let onboarded = load();
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

/** 로그인/회원가입을 한 번이라도 완료했는지 — 아직이면 첫 화면(/welcome)으로 보낸다. */
export const onboardingStore = {
  get() {
    return onboarded;
  },
  complete() {
    onboarded = true;
    persist(true);
    emit();
  },
  logout() {
    onboarded = false;
    persist(false);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
