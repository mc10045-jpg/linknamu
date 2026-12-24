"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // sendBeacon은 응답을 기다리지 않으므로 링크 이동이 느려지지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon?.(`/api/clicks/${link.id}`);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick(); // 휠 클릭으로 새 탭 열기
      }}
      className="glass flex min-h-[3.75rem] items-center justify-center gap-3 rounded-3xl px-6 py-4 text-center text-base font-medium tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--card-hover)] hover:shadow-[var(--highlight),var(--shadow-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {link.emoji && (
        // 컬러 이모지 폰트를 먼저 쓰도록 지정해 더 선명하게 보이게 합니다.
        <span
          aria-hidden
          className="font-emoji text-[1.625rem] leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]"
        >
          {link.emoji}
        </span>
      )}
      <span>{link.title}</span>
    </a>
  );
}
