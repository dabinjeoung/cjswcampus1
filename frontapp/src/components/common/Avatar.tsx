const PALETTE = [
  "bg-point-200 text-point-900 dark:bg-point-900/50 dark:text-point-200",
  "bg-zinc-200 text-zinc-700 dark:bg-zinc-700/60 dark:text-zinc-300",
  "bg-point-100 text-point-800 dark:bg-point-800/60 dark:text-point-200",
  "bg-zinc-300 text-zinc-800 dark:bg-zinc-600/60 dark:text-zinc-200",
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

interface AvatarProps {
  id: string;
  nickname: string;
  avatarUrl?: string;
  size?: "sm" | "md";
}

export function Avatar({ id, nickname, avatarUrl, size = "sm" }: AvatarProps) {
  const sizing = size === "md" ? "size-11 text-base" : "size-8 text-base";

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt=""
        aria-hidden
        className={`shrink-0 rounded-full object-cover ${sizing}`}
      />
    );
  }

  const tone = PALETTE[hashString(id) % PALETTE.length];
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${sizing} ${tone}`}
    >
      {nickname.slice(-1)}
    </span>
  );
}
