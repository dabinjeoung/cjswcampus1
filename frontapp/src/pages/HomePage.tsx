import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Backpack, Bell, Briefcase, ChevronDown, Check, Sprout } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { ProfileHeaderAction } from "../components/layout/ProfileHeaderAction";
import { NotificationSheet } from "../components/home/NotificationSheet";
import { YoungHomeContent } from "../components/home/YoungHomeContent";
import { SeniorHomeContent } from "../components/home/SeniorHomeContent";
import { useAudienceSegment } from "../hooks/useAudienceSegment";
import { useHomeCategory } from "../hooks/useHomeCategory";
import { useOnboarding } from "../hooks/useOnboarding";
import type { AudienceSegment, HomeCategoryId } from "../types";

const CATEGORIES: {
  id: HomeCategoryId;
  label: string;
  emoji: string;
  segment: AudienceSegment;
  icon: typeof Backpack;
}[] = [
  { id: "independent", label: "자취생활", emoji: "🏠", segment: "young", icon: Backpack },
  { id: "earlyCareer", label: "사회초년생", emoji: "💼", segment: "young", icon: Briefcase },
  { id: "senior", label: "쉬운 생활", emoji: "🌱", segment: "senior", icon: Sprout },
];

export function HomePage() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const { setSegment } = useAudienceSegment();
  const { category, setCategory } = useHomeCategory();
  const { onboarded } = useOnboarding();

  if (!onboarded) {
    return <Navigate to="/welcome" replace />;
  }

  const current = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];

  function handleSelect(id: HomeCategoryId) {
    const picked = CATEGORIES.find((c) => c.id === id);
    if (!picked) return;
    setCategory(picked.id);
    setSegment(picked.segment);
    setCategoryOpen(false);
  }

  return (
    <div>
      <PageHeader
        title="홀로서기!"
        action={
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowNotifications(true)}
              aria-label="알림"
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 active:scale-90 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <Bell aria-hidden size={20} />
            </button>
            <ProfileHeaderAction />
          </div>
        }
      />

      <div className="relative px-5 pt-4">
        <button
          type="button"
          onClick={() => setCategoryOpen((v) => !v)}
          aria-expanded={categoryOpen}
          aria-haspopup="listbox"
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-divider bg-surface-dim px-4 py-3 text-left shadow-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
        >
          <span className="flex items-center gap-2 text-base font-semibold text-ink">
            <current.icon aria-hidden size={17} strokeWidth={2} />
            {current.label}
          </span>
          <ChevronDown
            aria-hidden
            size={18}
            strokeWidth={2}
            className={`shrink-0 text-zinc-400 transition-transform ${categoryOpen ? "rotate-180" : ""}`}
          />
        </button>

        {categoryOpen ? (
          <>
            <div aria-hidden className="fixed inset-0 z-10" onClick={() => setCategoryOpen(false)} />
            <div
              role="listbox"
              aria-label="카테고리 선택"
              className="absolute inset-x-5 top-full z-20 mt-2 flex flex-col overflow-hidden rounded-xl border border-divider bg-card shadow-lg"
            >
              {CATEGORIES.map((cat, i) => {
                const active = cat.id === current.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handleSelect(cat.id)}
                    className={`flex items-center justify-between gap-2 px-4 py-3 text-left text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-point-600 ${
                      i !== CATEGORIES.length - 1 ? "border-b border-divider" : ""
                    } ${
                      active
                        ? "bg-point-100 text-point-800 dark:bg-point-900/40 dark:text-point-200"
                        : "text-ink hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <cat.icon aria-hidden size={16} strokeWidth={2} />
                      {cat.label}
                    </span>
                    {active ? <Check aria-hidden size={16} strokeWidth={2.5} /> : null}
                  </button>
                );
              })}
            </div>
          </>
        ) : null}
      </div>

      {current.segment === "senior" ? (
        <SeniorHomeContent />
      ) : (
        <YoungHomeContent title={`${current.emoji} ${current.label}`} />
      )}

      {showNotifications ? <NotificationSheet onClose={() => setShowNotifications(false)} /> : null}
    </div>
  );
}
