import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { ProfileActionSheet } from "../common/ProfileActionSheet";
import { ScrapListPickerSheet } from "../common/ScrapListPickerSheet";

export function AppShell() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isChatRoom = /^\/chat\/.+/.test(location.pathname);
  const isHome = location.pathname === "/";

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-svh flex-col">
      <main ref={mainRef} className={`flex-1 overflow-y-auto ${isChatRoom ? "" : "pb-4"}`}>
        <Outlet />
      </main>
      {isHome && !isChatRoom ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 z-20 h-16 bg-gradient-to-t from-canvas to-transparent"
          style={{ bottom: "calc(3.5rem + env(safe-area-inset-bottom))" }}
        />
      ) : null}
      {isChatRoom ? null : <BottomNav />}
      <ProfileActionSheet />
      <ScrapListPickerSheet />
    </div>
  );
}
