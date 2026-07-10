import { useNavigate } from "react-router-dom";
import { Avatar } from "../common/Avatar";
import { useMyProfile } from "../../hooks/useMyProfile";

/** 헤더 오른쪽에 고정으로 두는 프로필 아바타 — 누르면 마이페이지로 이동한다 */
export function ProfileHeaderAction() {
  const navigate = useNavigate();
  const me = useMyProfile();
  return (
    <button
      type="button"
      onClick={() => navigate("/me")}
      aria-label="마이페이지"
      className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
    >
      <Avatar id={me.id} nickname={me.nickname} avatarUrl={me.avatarUrl} size="sm" />
    </button>
  );
}
