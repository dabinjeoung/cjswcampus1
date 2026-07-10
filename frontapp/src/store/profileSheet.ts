type Listener = () => void;

let openUserId: string | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const profileSheetStore = {
  open(userId: string) {
    openUserId = userId;
    emit();
  },
  close() {
    openUserId = null;
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return openUserId;
  },
};
