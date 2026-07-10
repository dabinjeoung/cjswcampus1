import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useOnboarding } from "../hooks/useOnboarding";

export function LoginPage() {
  const navigate = useNavigate();
  const { complete } = useOnboarding();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) {
      setError("아이디와 비밀번호를 모두 입력해주세요.");
      return;
    }
    setError(null);
    // 목업 단계 — 실제 인증 없이 로그인 완료 흐름만 보여줍니다.
    complete();
    navigate("/");
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-[480px] flex-col bg-canvas">
      <header className="flex items-center px-2 py-3">
        <Link
          to="/welcome"
          aria-label="뒤로가기"
          className="flex size-11 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <ChevronLeft aria-hidden size={22} />
        </Link>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-8 px-6 pb-16">
        <div className="flex flex-col items-center gap-3">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-point-700">
            <div className="size-6 rounded-full bg-white/95" />
          </div>
          <h1 className="text-lg font-semibold text-ink">로그인</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="userId" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              아이디
            </label>
            <input
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="아이디를 입력하세요"
              autoComplete="username"
              className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              autoComplete="current-password"
              className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {error ? <p className="text-base text-error-500">{error}</p> : null}

          <button
            type="submit"
            className="mt-2 min-h-11 rounded-lg bg-point-700 py-2.5 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98]"
          >
            로그인
          </button>
        </form>

        <p className="text-center text-base text-zinc-500 dark:text-zinc-400">
          계정이 없으신가요?{" "}
          <Link
            to="/signup"
            className="font-medium text-point-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 dark:text-point-300"
          >
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
