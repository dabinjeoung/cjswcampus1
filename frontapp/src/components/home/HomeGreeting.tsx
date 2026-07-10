interface HomeGreetingProps {
  nickname: string;
  subtitle: string;
  variant: "young" | "senior";
}

export function HomeGreeting({ nickname, subtitle, variant }: HomeGreetingProps) {
  return (
    <div className="flex items-center justify-between gap-3 px-5">
      <div className="flex flex-col gap-1">
        {variant === "senior" ? (
          <h1 className="home-content-title text-[21px] font-bold leading-snug text-ink">
            {nickname}님,
            <br />
            안녕하세요
          </h1>
        ) : (
          <h1 className="home-content-title text-[21px] font-bold text-ink">
            안녕하세요, {nickname}님 👋
          </h1>
        )}
        <p className="text-base text-zinc-400 dark:text-zinc-500">{subtitle}</p>
      </div>
      {variant === "senior" ? (
        <span
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-point-100 text-2xl dark:bg-point-900/30"
        >
          🏡
        </span>
      ) : null}
    </div>
  );
}
