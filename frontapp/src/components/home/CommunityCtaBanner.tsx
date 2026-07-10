import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";

export function CommunityCtaBanner() {
  return (
    <Link
      to="/qna"
      className="relative mx-5 flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#1e2f56] p-5 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-300"
    >
      <div className="flex flex-col gap-2">
        <p className="text-lg font-bold leading-snug text-white">
          첫 자립 준비,
          <br />
          함께하면 쉬워요
        </p>
        <p className="text-base text-white/70">홀로서기 커뮤니티에서 궁금한 것을 물어보세요.</p>
      </div>
      <span className="flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-base font-semibold text-[#1e2f56]">
        이동하기
        <ArrowRight aria-hidden size={14} strokeWidth={2} />
      </span>
      <Home
        aria-hidden
        size={96}
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-6 -right-6 text-white/10"
      />
    </Link>
  );
}
