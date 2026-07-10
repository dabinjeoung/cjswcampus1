import { getUser } from "../../data/users";
import { CURRENT_USER_ID } from "../../types";
import { profileSheetStore } from "../../store/profileSheet";
import { useMyProfile } from "../../hooks/useMyProfile";
import { Avatar } from "./Avatar";

interface AuthorProfileProps {
  userId: string;
  size?: "sm" | "md";
  showNeighborhood?: boolean;
}

export function AuthorProfile({ userId, size = "sm", showNeighborhood = true }: AuthorProfileProps) {
  const myProfile = useMyProfile();
  const isMe = userId === CURRENT_USER_ID;
  const user = isMe ? myProfile : getUser(userId);
  if (!user) return null;

  const content = (
    <>
      <Avatar id={user.id} nickname={user.nickname} avatarUrl={user.avatarUrl} size={size} />
      <span className="flex flex-col items-start leading-tight">
        <span className={`font-medium text-ink ${size === "md" ? "text-base" : "text-base"}`}>
          {user.nickname}
        </span>
        {showNeighborhood ? (
          <span className="text-base text-zinc-400 dark:text-zinc-500">{user.neighborhood}</span>
        ) : null}
      </span>
    </>
  );

  if (isMe) {
    return <span className="flex items-center gap-2">{content}</span>;
  }

  return (
    <button
      type="button"
      onClick={() => profileSheetStore.open(userId)}
      className="relative z-10 flex items-center gap-2 rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500"
    >
      {content}
    </button>
  );
}
