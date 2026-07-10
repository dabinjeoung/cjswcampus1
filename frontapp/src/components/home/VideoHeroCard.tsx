import { Link } from "react-router-dom";
import { Play } from "lucide-react";

interface VideoHeroCardProps {
  id: string;
  label: string;
  title: string;
  duration: string;
}

export function VideoHeroCard({ id, label, title, duration }: VideoHeroCardProps) {
  return (
    <Link
      to={`/info/${id}`}
      className="mx-5 flex flex-col gap-2 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900">
        <div className="flex size-16 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg">
          <Play aria-hidden size={26} strokeWidth={2} fill="currentColor" />
        </div>
        <span className="absolute bottom-3 right-3 rounded bg-black/60 px-2 py-1 text-base font-medium text-white">
          {duration}
        </span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-base text-zinc-400 dark:text-zinc-500">{label}</span>
        <span className="text-base font-semibold text-ink">{title}</span>
      </div>
    </Link>
  );
}
