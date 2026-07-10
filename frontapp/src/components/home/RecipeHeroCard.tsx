import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

interface RecipeHeroCardProps {
  id: string;
  badge: string;
  title: string;
  time: string;
}

export function RecipeHeroCard({ id, badge, title, time }: RecipeHeroCardProps) {
  return (
    <Link
      to={`/info/${id}`}
      className="relative mx-5 flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 p-4 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
    >
      <span className="absolute left-4 top-4 w-fit rounded-full bg-white/90 px-2.5 py-1 text-base font-semibold text-orange-700">
        {badge}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-bold leading-snug text-white drop-shadow">{title}</h3>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-base font-medium text-white/90">
            <Clock aria-hidden size={14} strokeWidth={2} />
            {time}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#1e2f56] px-3 py-1.5 text-base font-semibold text-white">
            가이드 보기
            <ArrowRight aria-hidden size={14} strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  );
}
