import { NextResponse } from "next/server";
import { fetchBatches } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const { batches, source } = await fetchBatches();
  return NextResponse.json({ success: true, source, count: batches.length, batches });
}
