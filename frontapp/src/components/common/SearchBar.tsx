import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 text-base shadow-sm transition-colors focus-within:border-point-400 focus-within:ring-2 focus-within:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-800">
      <Search aria-hidden size={16} className="shrink-0 text-zinc-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "검색어를 입력하세요"}
        aria-label={placeholder ?? "검색어를 입력하세요"}
        className="w-full bg-transparent text-ink outline-none placeholder:text-zinc-400"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="검색어 지우기"
          className="-mr-1.5 flex size-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-600 active:scale-90 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
        >
          <X aria-hidden size={14} />
        </button>
      ) : null}
    </div>
  );
}
