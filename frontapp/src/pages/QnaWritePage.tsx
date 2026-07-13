import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { CATEGORY_LABELS, CATEGORY_ICONS, COMMUNITY_CATEGORIES, type Category } from "../types";
import { PageHeader } from "../components/layout/PageHeader";
import { WarningLabel } from "../components/common/WarningLabel";
import { classifyPost, getAiAnswer, type ClassifyResult } from "../utils/aiApi";

export function QnaWritePage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [classifyResult, setClassifyResult] = useState<ClassifyResult | null>(null);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!category) {
      setError("카테고리를 선택해주세요.");
      errorRef.current?.focus();
      return;
    }
    if (!title.trim() || !body.trim()) {
      setError("제목과 내용을 모두 입력해주세요.");
      titleRef.current?.focus();
      return;
    }
    setError(null);
    setChecking(true);
    try {
      const [classification, answer] = await Promise.all([
        classifyPost(title, body),
        getAiAnswer(title, body),
      ]);
      setClassifyResult(classification);
      setAiAnswer(answer);
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI 확인 중 오류가 발생했어요.");
    } finally {
      setChecking(false);
    }
  }

  function handleConfirm() {
    setSubmitting(true);
    // 목업 단계 — 실제 저장 없이 등록 완료 흐름만 보여줍니다.
    window.setTimeout(() => navigate("/qna"), 300);
  }

  return (
    <div>
      <PageHeader title="글쓰기" showBack />
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-2">
          <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            카테고리 <span className="text-error-500">*</span>
          </span>
          <div className="flex gap-2" role="radiogroup" aria-label="카테고리">
            {COMMUNITY_CATEGORIES.map((c) => {
              const Icon = CATEGORY_ICONS[c];
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setCategory(c)}
                  className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-[0.97] ${
                    active
                      ? "border-point-500 bg-point-50 text-point-700 dark:bg-point-900/40 dark:text-point-300"
                      : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600"
                  }`}
                >
                  <Icon aria-hidden size={15} strokeWidth={2} />
                  {CATEGORY_LABELS[c]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            제목
          </label>
          <input
            id="title"
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력하세요"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="body" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            내용
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="궁금한 내용을 자세히 적어주세요"
            rows={8}
            className="resize-none rounded-lg border border-zinc-200 px-3 py-2 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        {error ? (
          <p ref={errorRef} tabIndex={-1} role="alert" className="text-base text-error-500">
            {error}
          </p>
        ) : null}

        {classifyResult ? (
          <div className="flex flex-col gap-3 rounded-lg border border-divider p-4">
            <p className="text-base font-semibold text-ink">AI 확인 결과</p>
            {classifyResult.is_flagged ? (
              <WarningLabel reason={classifyResult.reason} />
            ) : (
              <p className="text-base text-zinc-500 dark:text-zinc-400">
                위험 요소가 발견되지 않았어요.
              </p>
            )}
            {aiAnswer ? (
              <div className="flex flex-col gap-1.5 rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
                <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-200 bg-gradient-to-r from-yellow-50 to-amber-100 px-2 py-0.5 text-base font-semibold text-amber-700 dark:border-amber-800/50 dark:from-yellow-500/10 dark:to-amber-500/10 dark:text-amber-200">
                  <Sparkles aria-hidden size={12} strokeWidth={2} />
                  AI 즉답 미리보기
                </span>
                <p className="text-base leading-relaxed text-ink/90">{aiAnswer}</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {classifyResult ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setClassifyResult(null)}
              className="min-h-11 flex-1 rounded-lg border border-zinc-200 py-2.5 text-base font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-[0.98] dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              다시 작성하기
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={submitting}
              className="min-h-11 flex-1 rounded-lg bg-point-600 py-2.5 text-base font-semibold text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "등록 중..." : "그대로 등록하기"}
            </button>
          </div>
        ) : (
          <button
            type="submit"
            disabled={checking}
            className="min-h-11 rounded-lg bg-point-600 py-2.5 text-base font-semibold text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {checking ? "AI가 확인하고 있어요..." : "AI로 확인하고 등록하기"}
          </button>
        )}
      </form>
    </div>
  );
}
