const STORAGE_KEY = "app:my-profile";

export interface MyProfileOverrides {
  nickname?: string;
  avatarUrl?: string;
  birthDate?: string;
}

type Listener = () => void;

function load(): MyProfileOverrides {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MyProfileOverrides) : {};
  } catch {
    return {};
  }
}

function persist(value: MyProfileOverrides) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // private mode / quota exceeded (large photo) — stays in-memory only for this session
  }
}

let overrides: MyProfileOverrides = load();
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const myProfileStore = {
  get() {
    return overrides;
  },
  update(partial: MyProfileOverrides) {
    overrides = { ...overrides, ...partial };
    persist(overrides);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
