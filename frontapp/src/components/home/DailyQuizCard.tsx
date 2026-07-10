import { useState } from "react";
import { HelpCircle } from "lucide-react";
import type { DailyQuiz } from "../../data/dailyContent";

export function DailyQuizCard({ quiz }: { quiz: DailyQuiz }) {
  const [picked, setPicked] = useState<0 | 1 | null>(null);

  return (
    <div className="mx-5 flex flex-col gap-3 rounded-2xl bg-surface-dim p-4">
      <span className="flex items-center gap-1.5 text-base font-semibold text-ink">
        <HelpCircle aria-hidden size={16} strokeWidth={2} />
        오늘의 상식
      </span>
      <p className="text-base font-semibold leading-relaxed text-ink">{quiz.question}</p>
      <div className="flex flex-col gap-2">
        {quiz.options.map((option, i) => {
          const isPicked = picked === i;
          const isCorrect = i === quiz.correctIndex;
          const showResult = picked !== null;
          const resultTone =
            showResult && isCorrect
              ? "border-green-300 bg-green-50 text-green-800 dark:border-green-700 dark:bg-green-900/30 dark:text-green-200"
              : showResult && isPicked
                ? "border-error-300 bg-error-50 text-error-700 dark:border-error-700 dark:bg-error-900/30 dark:text-error-200"
                : "border-divider bg-[light-dark(#ffffff,#111111)] text-ink";

          return (
            <button
              key={option}
              type="button"
              onClick={() => setPicked(i as 0 | 1)}
              disabled={showResult}
              className={`rounded-xl border px-3.5 py-2.5 text-left text-base font-medium transition-colors ${resultTone}`}
            >
              {String.fromCharCode(65 + i)}. {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
