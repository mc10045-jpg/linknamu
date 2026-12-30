import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "MONGODB_URI가 설정되지 않았습니다." },
        { status: 503 },
      );
    }

    const doc = await db
      .collection<ClickDoc>("clicks")
      .findOneAndUpdate(
        { _id: params.id },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true, returnDocument: "after" },
      );
    return NextResponse.json({ count: doc?.count ?? 0 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
