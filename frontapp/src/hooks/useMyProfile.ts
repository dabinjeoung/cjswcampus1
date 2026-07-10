import { useSyncExternalStore } from "react";
import { myProfileStore } from "../store/myProfile";
import { getUser } from "../data/users";
import { CURRENT_USER_ID, type User } from "../types";

export function useMyProfile(): User {
  const overrides = useSyncExternalStore(
    myProfileStore.subscribe,
    myProfileStore.get,
    myProfileStore.get,
  );
  const base = getUser(CURRENT_USER_ID);
  if (!base) {
    throw new Error("현재 사용자 프로필을 찾을 수 없습니다.");
  }
  return { ...base, ...overrides };
}

export function useUpdateMyProfile() {
  return myProfileStore.update;
}
