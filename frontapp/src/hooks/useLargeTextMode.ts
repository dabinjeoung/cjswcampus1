import { useEffect, useSyncExternalStore } from "react";
import { useMyProfile } from "./useMyProfile";
import { calculateAge } from "../utils/age";
import { textScaleOverrideStore } from "../store/textScaleOverride";

const LARGE_TEXT_AGE_THRESHOLD = 50;

/**
 * 생년월일 기준 만 50세 이상이면 기본으로 큰글씨 모드를 켠다.
 * 마이페이지에서 수동으로 켜거나 끄면 그 선택이 나이 기준 판단보다 우선한다.
 */
export function useLargeTextMode() {
  const me = useMyProfile();
  const override = useSyncExternalStore(
    textScaleOverrideStore.subscribe,
    textScaleOverrideStore.get,
    textScaleOverrideStore.get,
  );

  const ageBasedDefault = me.birthDate ? calculateAge(me.birthDate) >= LARGE_TEXT_AGE_THRESHOLD : false;
  const isLargeText = override ?? ageBasedDefault;

  useEffect(() => {
    document.documentElement.dataset.textScale = isLargeText ? "lg" : "";
  }, [isLargeText]);

  return { isLargeText, setLargeText: textScaleOverrideStore.set };
}
