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
      className="flex min-h-[4.5rem] items-center justify-center rounded-2xl border border-line bg-card px-5 py-4 text-center text-lg font-medium transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
    </a>
  );
}
