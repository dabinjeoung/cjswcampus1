/** 아직 실제 활동 트래킹이 없어서, 신뢰도 점수를 임시 지표로 재사용한다 */
export function GrowthCard({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="mx-5 flex items-center justify-between gap-4 rounded-2xl border border-divider bg-[light-dark(#ffffff,#111111)] p-4 shadow-sm">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="text-base font-semibold text-ink">오늘의 성장도</span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl font-bold text-point-700 dark:text-point-300">{clamped}%</span>
          <span className="text-base text-zinc-400 dark:text-zinc-500">목표까지 조금만 더!</span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-point-600 transition-[width]"
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>
      <span
        aria-hidden
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-point-50 text-2xl dark:bg-point-900/20"
      >
        🌱
      </span>
    </div>
  );
}
