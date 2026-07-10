import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ChevronLeft, Check, X, Loader2 } from "lucide-react";
import { SegmentPicker } from "../components/common/SegmentPicker";
import { useAudienceSegment } from "../hooks/useAudienceSegment";
import { useUpdateMyProfile } from "../hooks/useMyProfile";
import { useOnboarding } from "../hooks/useOnboarding";
import { calculateAge } from "../utils/age";
import type { AudienceSegment } from "../types";

type Gender = "여성" | "남성";
type IdCheckStatus = "idle" | "checking" | "available" | "taken";

const TAKEN_USER_IDS = ["admin", "test", "user1", "관리자"];

function checkUsernameAvailable(id: string): Promise<boolean> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(!TAKEN_USER_IDS.includes(id.trim().toLowerCase())), 600);
  });
}

export function SignupPage() {
  const navigate = useNavigate();
  const { setSegment } = useAudienceSegment();
  const updateProfile = useUpdateMyProfile();
  const { complete } = useOnboarding();

  const [userId, setUserId] = useState("");
  const [idCheckStatus, setIdCheckStatus] = useState<IdCheckStatus>("idle");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [birthDate, setBirthDate] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [hideGender, setHideGender] = useState(false);
  const [hideAddress, setHideAddress] = useState(false);
  const [segmentChoice, setSegmentChoice] = useState<AudienceSegment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const computedAge = birthDate ? calculateAge(birthDate) : null;

  function handleUserIdChange(value: string) {
    setUserId(value);
    setIdCheckStatus("idle");
  }

  async function handleCheckDuplicate() {
    if (!userId.trim()) return;
    setIdCheckStatus("checking");
    const available = await checkUsernameAvailable(userId);
    setIdCheckStatus(available ? "available" : "taken");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (
      !userId.trim() ||
      !password.trim() ||
      !name.trim() ||
      !gender ||
      !birthDate ||
      !address.trim() ||
      !phone.trim()
    ) {
      setError("모든 항목을 입력해주세요.");
      return;
    }
    if (idCheckStatus !== "available") {
      setError("아이디 중복 확인을 완료해주세요.");
      return;
    }
    if (password !== passwordConfirm) {
      setError("비밀번호가 일치하지 않아요.");
      return;
    }

    setError(null);
    setSubmitting(true);
    updateProfile({ nickname: name, birthDate });
    if (segmentChoice) setSegment(segmentChoice);
    complete();
    // 목업 단계 — 실제 회원가입 없이 완료 흐름만 보여줍니다.
    window.setTimeout(() => navigate("/"), 300);
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-[480px] flex-col bg-canvas">
      <header className="flex items-center px-2 py-3">
        <Link
          to="/login"
          aria-label="뒤로가기"
          className="flex size-11 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <ChevronLeft aria-hidden size={22} />
        </Link>
        <h1 className="flex-1 text-center text-base font-semibold text-ink">회원가입</h1>
        <span className="size-11" aria-hidden />
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 pb-16">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="userId" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            아이디
          </label>
          <div className="flex gap-2">
            <input
              id="userId"
              value={userId}
              onChange={(e) => handleUserIdChange(e.target.value)}
              placeholder="아이디를 입력하세요"
              autoComplete="username"
              className="min-h-11 flex-1 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="button"
              onClick={handleCheckDuplicate}
              disabled={!userId.trim() || idCheckStatus === "checking"}
              className="min-h-11 shrink-0 rounded-lg bg-zinc-800 px-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-zinc-200 dark:text-zinc-900"
            >
              중복확인
            </button>
          </div>
          {idCheckStatus === "checking" ? (
            <p className="flex items-center gap-1 text-base text-zinc-400 dark:text-zinc-500">
              <Loader2 aria-hidden size={12} className="animate-spin" />
              확인 중이에요...
            </p>
          ) : null}
          {idCheckStatus === "available" ? (
            <p className="flex items-center gap-1 text-base text-zinc-600 dark:text-zinc-300">
              <Check aria-hidden size={12} />
              사용 가능한 아이디예요.
            </p>
          ) : null}
          {idCheckStatus === "taken" ? (
            <p className="flex items-center gap-1 text-base text-error-500">
              <X aria-hidden size={12} />
              이미 사용 중인 아이디예요.
            </p>
          ) : null}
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
            autoComplete="new-password"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="passwordConfirm" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            비밀번호 확인
          </label>
          <input
            id="passwordConfirm"
            type="password"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            placeholder="비밀번호를 다시 입력하세요"
            autoComplete="new-password"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            이름
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
            autoComplete="name"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">성별</span>
          <div className="flex gap-2" role="radiogroup" aria-label="성별">
            {(["여성", "남성"] as Gender[]).map((g) => {
              const active = gender === g;
              return (
                <button
                  key={g}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setGender(g)}
                  className={`flex min-h-11 flex-1 items-center justify-center rounded-lg border text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 ${
                    active
                      ? "border-point-600 bg-point-100 text-point-800 dark:bg-point-900/40 dark:text-point-200"
                      : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 text-base text-zinc-500 dark:text-zinc-400">
            <input
              type="checkbox"
              checked={hideGender}
              onChange={(e) => setHideGender(e.target.checked)}
              className="size-4 rounded border-zinc-300 accent-point-600"
            />
            성별 비공개로 설정
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="birthDate" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            생년월일
          </label>
          <input
            id="birthDate"
            type="date"
            value={birthDate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setBirthDate(e.target.value)}
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          {computedAge !== null ? (
            <p className="text-base text-zinc-400 dark:text-zinc-500">
              만 {computedAge}세
              {computedAge >= 50 ? " · 큰글씨 모드가 자동으로 켜져요." : ""}
            </p>
          ) : null}
        </div>

        <SegmentPicker value={segmentChoice} onChange={setSegmentChoice} />

        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            주소
          </label>
          <input
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="주소를 입력하세요"
            autoComplete="street-address"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          <label className="flex items-center gap-2 text-base text-zinc-500 dark:text-zinc-400">
            <input
              type="checkbox"
              checked={hideAddress}
              onChange={(e) => setHideAddress(e.target.checked)}
              className="size-4 rounded border-zinc-300 accent-point-600"
            />
            주소 비공개로 설정
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
            전화번호
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-0000-0000"
            autoComplete="tel"
            className="min-h-11 rounded-lg border border-zinc-200 px-3 text-base outline-none transition-colors focus:border-point-500 focus-visible:ring-2 focus-visible:ring-point-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        {error ? <p className="text-base text-error-500">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 min-h-11 rounded-lg bg-point-700 py-2.5 text-base font-semibold text-white transition-colors hover:bg-point-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "가입 처리 중..." : "가입하기"}
        </button>
      </form>
    </div>
  );
}
