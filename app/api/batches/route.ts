import { NextResponse } from "next/server";
import { fetchPage } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(
    500,
    Math.max(1, parseInt(searchParams.get("limit") || "100", 10) || 100)
  );
  const data = await fetchPage(page, limit);
  return NextResponse.json({ success: true, ...data });
}
