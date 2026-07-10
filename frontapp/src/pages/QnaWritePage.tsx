import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORY_LABELS, CATEGORY_ICONS, COMMUNITY_CATEGORIES, type Category } from "../types";
import { PageHeader } from "../components/layout/PageHeader";

export function QnaWritePage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  function handleSubmit(e: React.FormEvent) {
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

        <button
          type="submit"
          disabled={submitting}
          className="min-h-11 rounded-lg bg-point-600 py-2.5 text-base font-semibold text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "등록 중..." : "등록하기"}
        </button>
      </form>
    </div>
  );
}
