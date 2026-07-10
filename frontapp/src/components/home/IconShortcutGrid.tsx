import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

export interface ShortcutItem {
  id: string;
  label: string;
  icon: LucideIcon;
  tone: string;
  href?: string;
  onClick?: () => void;
}

export function IconShortcutGrid({ items }: { items: ShortcutItem[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto px-5 pb-1">
      {items.map((item) => {
        const inner = (
          <>
            <span
              className={`flex size-14 items-center justify-center rounded-2xl ${item.tone}`}
            >
              <item.icon aria-hidden size={22} strokeWidth={2} />
            </span>
            <span className="whitespace-nowrap text-base font-medium text-ink">{item.label}</span>
          </>
        );
        const className =
          "flex shrink-0 flex-col items-center gap-1.5 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600";

        return item.href ? (
          <Link key={item.id} to={item.href} className={className}>
            {inner}
          </Link>
        ) : (
          <button key={item.id} type="button" onClick={item.onClick} className={className}>
            {inner}
          </button>
        );
      })}
    </div>
  );
}
