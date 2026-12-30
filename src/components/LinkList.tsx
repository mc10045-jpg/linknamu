"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 횟수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 더 큰 값이 최신입니다.
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const next = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    next[id] = Math.max(count, current[id] ?? 0);
  }
  return next;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  // DB에 저장된 횟수와, 아직 저장 중인 클릭을 따로 둡니다.
  const [saved, setSaved] = useState<Counts>({});
  const [pending, setPending] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    const loadCounts = async () => {
      try {
        const response = await fetch("/api/clicks", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const loaded: Counts = await response.json();
        setSaved((current) => mergeCounts(current, loaded));
      } catch {
        // 불러오지 못해도 링크는 그대로 쓸 수 있으므로 0회로 둡니다.
      }
    };

    loadCounts();
    return () => controller.abort();
  }, []);

  const addPending = (id: string, amount: number) => {
    setPending((current) => ({ ...current, [id]: (current[id] ?? 0) + amount }));
  };

  const recordClick = async (id: string) => {
    addPending(id, 1); // 저장을 기다리지 않고 화면에 먼저 반영합니다.
    try {
      // keepalive: 링크로 이동하거나 페이지를 닫아도 저장 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { count }: { count: number } = await response.json();
      setSaved((current) => mergeCounts(current, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    } finally {
      // 저장에 실패했으면 화면 숫자가 DB에 있는 값으로 돌아갑니다.
      addPending(id, -1);
    }
  };

  return (
    <ul className="mt-10 space-y-4 sm:mt-12">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={(saved[link.id] ?? 0) + (pending[link.id] ?? 0)}
            onRecordClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
