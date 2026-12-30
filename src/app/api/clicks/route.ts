import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";
// 빌드 때의 값으로 고정되지 않고 항상 현재 클릭 수를 읽도록 합니다.
export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

/** 모든 링크의 클릭 수를 { 링크id: 횟수 } 형태로 한 번에 반환합니다. */
export async function GET() {
  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "MONGODB_URI가 설정되지 않았습니다." },
        { status: 503 },
      );
    }

    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts: Record<string, number> = {};
    for (const link of links) counts[link.id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;
    return NextResponse.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
