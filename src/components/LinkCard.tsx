"use client";

import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onRecordClick: () => void;
};

export default function LinkCard({
  link,
  count,
  onRecordClick,
}: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onRecordClick}
      onAuxClick={(event) => {
        if (event.button === 1) onRecordClick(); // 휠 클릭으로 새 탭 열기
      }}
      className="glass relative flex min-h-[3.75rem] items-center justify-center gap-3 rounded-3xl px-16 py-4 text-center text-base font-medium tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--card-hover)] hover:shadow-[var(--highlight),var(--shadow-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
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
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-muted">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
