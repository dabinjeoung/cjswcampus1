const STORAGE_KEY = "app:qna-category-order";

type Listener = () => void;

function load(defaultOrder: string[]): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultOrder;
    const saved = JSON.parse(raw) as string[];
    // 새 카테고리가 추가/삭제됐을 수 있으니, 저장된 순서 중 여전히 유효한 것만 쓰고
    // 새로 생긴 카테고리는 뒤에 붙인다.
    const stillValid = saved.filter((c) => defaultOrder.includes(c));
    const missing = defaultOrder.filter((c) => !stillValid.includes(c));
    return [...stillValid, ...missing];
  } catch {
    return defaultOrder;
  }
}

function persist(order: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
  // TODO: 지금은 로컬 저장이지만, 실제 서버 붙으면 여기서 사용자별 정렬 순서를
  // API로 저장하도록 바꾸면 된다(예: PATCH /me/preferences/qna-category-order).
}

let order: string[] | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

/** 커뮤니티 카테고리 탭을 드래그로 재정렬한 순서 — 새로고침해도 유지된다 */
export const categoryOrderStore = {
  get(defaultOrder: string[]) {
    if (order === null) order = load(defaultOrder);
    return order;
  },
  set(next: string[]) {
    order = next;
    persist(next);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
