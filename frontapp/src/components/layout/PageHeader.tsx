import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

interface PageHeaderProps {
  title: React.ReactNode;
  showBack?: boolean;
  /** showBack 대신 왼쪽에 넣을 커스텀 요소(예: 홈의 햄버거 메뉴 버튼) */
  leading?: React.ReactNode;
  action?: React.ReactNode;
}

export function PageHeader({ title, showBack, leading, action }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-10 flex items-center gap-1 border-b border-zinc-200 bg-[light-dark(#ffffff,#111111)]/95 px-5 py-3.5 backdrop-blur dark:border-zinc-700"
      style={{ paddingTop: "calc(env(safe-area-inset-top) + 0.875rem)" }}
    >
      {showBack ? (
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="뒤로가기"
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 active:scale-90 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <ChevronLeft aria-hidden size={22} />
        </button>
      ) : (
        leading
      )}
      <h1 className="flex-1 text-lg font-semibold text-ink">{title}</h1>
      {action}
    </header>
  );
}
