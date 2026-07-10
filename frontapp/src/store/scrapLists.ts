import type { ScrapList } from "../types";

const LISTS_KEY = "app:scrap-lists";
const MEMBERSHIP_KEY = "app:scrap-membership";

type Listener = () => void;
type Membership = Record<string, string[]>;

function loadLists(): ScrapList[] {
  try {
    const raw = localStorage.getItem(LISTS_KEY);
    return raw ? (JSON.parse(raw) as ScrapList[]) : [];
  } catch {
    return [];
  }
}

function loadMembership(): Membership {
  try {
    const raw = localStorage.getItem(MEMBERSHIP_KEY);
    return raw ? (JSON.parse(raw) as Membership) : {};
  } catch {
    return {};
  }
}

function persistLists(value: ScrapList[]) {
  try {
    localStorage.setItem(LISTS_KEY, JSON.stringify(value));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

function persistMembership(value: Membership) {
  try {
    localStorage.setItem(MEMBERSHIP_KEY, JSON.stringify(value));
  } catch {
    // private mode / quota exceeded — state stays in-memory only for this session
  }
}

let lists: ScrapList[] = loadLists();
let membership: Membership = loadMembership();

if (lists.length === 0) {
  lists = [{ id: "list-default", name: "기본 스크랩", createdAt: new Date().toISOString() }];
  persistLists(lists);
}

const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export const scrapListsStore = {
  getLists() {
    return lists;
  },
  getMembership() {
    return membership;
  },
  createList(name: string): ScrapList {
    const newList: ScrapList = {
      id: `list-${Date.now()}`,
      name,
      createdAt: new Date().toISOString(),
    };
    lists = [...lists, newList];
    persistLists(lists);
    emit();
    return newList;
  },
  removeList(listId: string) {
    lists = lists.filter((l) => l.id !== listId);
    const nextMembership = { ...membership };
    delete nextMembership[listId];
    membership = nextMembership;
    persistLists(lists);
    persistMembership(membership);
    emit();
  },
  toggleMembership(listId: string, contentId: string) {
    const current = membership[listId] ?? [];
    const next = current.includes(contentId)
      ? current.filter((id) => id !== contentId)
      : [...current, contentId];
    membership = { ...membership, [listId]: next };
    persistMembership(membership);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
