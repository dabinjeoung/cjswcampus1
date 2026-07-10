import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { useScrapSheet } from "../../hooks/useScrapSheet";
import { useScrapLists } from "../../hooks/useScrapLists";

export function ScrapListPickerSheet() {
  const { openContentId, close } = useScrapSheet();
  const { lists, isMember, toggleMembership, createList } = useScrapLists();
  const [newListName, setNewListName] = useState("");

  if (!openContentId) return null;
  const contentId = openContentId;

  function handleCreateList(e: React.FormEvent) {
    e.preventDefault();
    const name = newListName.trim();
    if (!name) return;
    const created = createList(name);
    toggleMembership(created.id, contentId);
    setNewListName("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="닫기"
        onClick={close}
        className="absolute inset-0 bg-black/50"
      />
      <div className="relative w-full max-w-[480px] rounded-t-2xl bg-card p-5 shadow-lg">
        <div className="flex items-center justify-between pb-3">
          <p className="text-base font-semibold text-ink">스크랩할 리스트 선택</p>
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <X aria-hidden size={18} />
          </button>
        </div>

        <ul className="flex max-h-64 flex-col gap-1 overflow-y-auto">
          {lists.map((list) => {
            const active = isMember(list.id, contentId);
            return (
              <li key={list.id}>
                <button
                  type="button"
                  onClick={() => toggleMembership(list.id, contentId)}
                  aria-pressed={active}
                  className="flex min-h-12 w-full items-center justify-between gap-2 rounded-lg px-3 text-base font-medium text-ink transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
                >
                  {list.name}
                  {active ? (
                    <Check aria-hidden size={16} strokeWidth={2.5} className="shrink-0 text-point-700 dark:text-point-300" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>

        <form
          onSubmit={handleCreateList}
          className="mt-2 flex items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <label htmlFor="new-scrap-list" className="sr-only">
            새 리스트 이름
          </label>
          <input
            id="new-scrap-list"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            placeholder="새 리스트 만들기"
            className="min-h-11 flex-1 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          <button
            type="submit"
            disabled={!newListName.trim()}
            aria-label="리스트 추가"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-point-700 text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus aria-hidden size={18} strokeWidth={2.5} />
          </button>
        </form>
      </div>
    </div>
  );
}
