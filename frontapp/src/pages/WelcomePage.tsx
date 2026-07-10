import { Link } from "react-router-dom";

export function WelcomePage() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[480px] flex-col items-center justify-center gap-10 bg-canvas px-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-point-700">
          <div className="size-7 rounded-full bg-white/95" />
        </div>
        <h1 className="text-xl font-semibold text-ink">동네생활</h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400">
          자취생부터 어르신까지, 우리 동네 정보와 이야기를 나눠요.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        <Link
          to="/login"
          className="flex min-h-11 items-center justify-center rounded-lg bg-point-700 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98]"
        >
          로그인
        </Link>
        <Link
          to="/signup"
          className="flex min-h-11 items-center justify-center rounded-lg border border-zinc-200 text-base font-semibold text-ink transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98] dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          회원가입
        </Link>
      </div>
    </div>
  );
}
