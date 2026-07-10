type Listener = () => void;

let openContentId: string | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const scrapSheetStore = {
  open(contentId: string) {
    openContentId = contentId;
    emit();
  },
  close() {
    openContentId = null;
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return openContentId;
  },
};
