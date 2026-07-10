import { NavLink } from "react-router-dom";
import { Home, BookOpen, MessageCircle, MessagesSquare, Gift } from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "홈", icon: Home, end: true },
  { to: "/info", label: "가이드", icon: BookOpen, end: false },
  { to: "/qna", label: "커뮤니티", icon: MessageCircle, end: false },
  { to: "/chat", label: "채팅", icon: MessagesSquare, end: false },
  { to: "/sharing", label: "나눔", icon: Gift, end: false },
];

export function BottomNav() {
  return (
    <nav
      aria-label="주요 메뉴"
      className="sticky bottom-0 z-10 flex border-t border-zinc-200 bg-card/95 backdrop-blur dark:border-zinc-700"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 py-2 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-500 active:scale-95 ${
              isActive
                ? "text-point-600 dark:text-point-400"
                : "text-zinc-400 dark:text-zinc-500"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon aria-hidden size={22} strokeWidth={isActive ? 2.25 : 2} />
              <span className="bottom-nav-label">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
