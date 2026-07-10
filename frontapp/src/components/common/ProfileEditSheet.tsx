import { useRef, useState } from "react";
import { Camera, X } from "lucide-react";
import { useMyProfile, useUpdateMyProfile } from "../../hooks/useMyProfile";
import { Avatar } from "./Avatar";

export function ProfileEditSheet({ onClose }: { onClose: () => void }) {
  const me = useMyProfile();
  const updateProfile = useUpdateMyProfile();
  const [nickname, setNickname] = useState(me.nickname);
  const [avatarUrl, setAvatarUrl] = useState(me.avatarUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatarUrl(typeof reader.result === "string" ? reader.result : undefined);
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) return;
    updateProfile({ nickname: trimmed, avatarUrl });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <div className="relative w-full max-w-[480px] rounded-t-2xl bg-card p-5 shadow-lg">
        <div className="flex items-center justify-between pb-4">
          <p className="text-base font-semibold text-ink">프로필 수정</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <X aria-hidden size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar id={me.id} nickname={nickname || me.nickname} avatarUrl={avatarUrl} size="md" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="프로필 사진 변경"
                className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-point-700 text-white shadow-sm transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600"
              >
                <Camera aria-hidden size={13} strokeWidth={2} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-base font-medium text-point-700 hover:underline dark:text-point-300"
            >
              사진 변경
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-nickname" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              닉네임
            </label>
            <input
              id="edit-nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="닉네임을 입력하세요"
              className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <button
            type="submit"
            disabled={!nickname.trim()}
            className="min-h-11 rounded-lg bg-point-700 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            저장하기
          </button>
        </form>
      </div>
    </div>
  );
}
