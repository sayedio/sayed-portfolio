import { NextResponse } from "next/server";
import { fetchActivity } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const limitRaw = url.searchParams.get("limit");
  const limit = limitRaw ? Math.min(200, Math.max(1, Number(limitRaw))) : 50;
  return NextResponse.json({ entries: fetchActivity(limit) });
}
