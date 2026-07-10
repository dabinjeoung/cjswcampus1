import { Backpack, Sprout } from "lucide-react";
import type { AudienceSegment } from "../../types";

interface SegmentPickerProps {
  value: AudienceSegment | null;
  onChange: (segment: AudienceSegment) => void;
}

const OPTIONS: {
  value: AudienceSegment;
  icon: typeof Backpack;
  label: string;
  hint: string;
}[] = [
  {
    value: "young",
    icon: Backpack,
    label: "자취생 · 사회초년생",
    hint: "자취정보 · 생활정보 · 회사정보",
  },
  {
    value: "senior",
    icon: Sprout,
    label: "🌱 쉬운 생활 (50대 이상 추천)",
    hint: "스마트폰 · 키오스크 · AI 활용법",
  },
];

export function SegmentPicker({ value, onChange }: SegmentPickerProps) {
  return (
    <div className="flex flex-col gap-2" role="radiogroup" aria-label="관심 분야">
      <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
        관심 분야{" "}
        <span className="text-base font-normal text-zinc-400 dark:text-zinc-500">
          (선택 · 맞춤 추천에 활용돼요, 홈에서 언제든 바꿀 수 있어요)
        </span>
      </span>
      {OPTIONS.map(({ value: optionValue, icon: Icon, label, hint }) => {
        const active = value === optionValue;
        return (
          <button
            key={optionValue}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(optionValue)}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 ${
              active
                ? "border-point-600 bg-point-100 dark:bg-point-900/40"
                : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
            }`}
          >
            <Icon aria-hidden size={22} strokeWidth={2} className="shrink-0 text-point-700 dark:text-point-300" />
            <span className="flex flex-col">
              <span className="text-base font-semibold text-ink">{label}</span>
              <span className="text-base text-zinc-500 dark:text-zinc-400">{hint}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
