type Listener = () => void;

function readFromStorage(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function writeToStorage(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

export function createIdSetStore(storageKey: string) {
  let ids = readFromStorage(storageKey);
  const listeners = new Set<Listener>();

  function emit() {
    for (const listener of listeners) listener();
  }

  return {
    has(id: string) {
      return ids.has(id);
    },
    toggle(id: string) {
      const next = new Set(ids);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      ids = next;
      writeToStorage(storageKey, ids);
      emit();
    },
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot() {
      return ids;
    },
  };
}

export type IdSetStore = ReturnType<typeof createIdSetStore>;
