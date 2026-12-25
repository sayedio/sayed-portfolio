import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { fetchActivity } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(request.url);
  const limitRaw = url.searchParams.get("limit");
  const limit = limitRaw ? Math.min(200, Math.max(1, Number(limitRaw))) : 50;
  const entries = await fetchActivity(limit);
  return NextResponse.json({ entries });
}
