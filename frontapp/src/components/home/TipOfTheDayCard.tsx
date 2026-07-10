import { Lightbulb } from "lucide-react";

export function TipOfTheDayCard({ tip }: { tip: string }) {
  return (
    <div className="mx-5 flex items-center gap-3 rounded-2xl bg-[#ffe9db] p-4 dark:bg-[#ffe9db]/10">
      <p className="flex-1 text-base font-medium text-[#a8623d] dark:text-[#f0b894]">
        <span className="font-semibold">한 줄 팁 </span>
        {tip}
      </p>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/70 text-[#a8623d] dark:bg-black/20 dark:text-[#f0b894]">
        <Lightbulb aria-hidden size={18} strokeWidth={2} />
      </span>
    </div>
  );
}
