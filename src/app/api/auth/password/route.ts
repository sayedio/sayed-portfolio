import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";
import { getSessionUser, hashPassword, verifyPassword } from "@/lib/auth";
import { recordActivity } from "@/lib/admin/activity";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MIN_PASSWORD_LENGTH = 10;

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limited = rateLimit(`password:${clientIp(request)}`, 5, 15 * 60_000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } },
    );
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };
    const currentPassword = body.currentPassword ?? "";
    const newPassword = body.newPassword ?? "";

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Current and new password are required." },
        { status: 400 },
      );
    }
    if (newPassword.length < MIN_PASSWORD_LENGTH || newPassword.length > 200) {
      return NextResponse.json(
        { error: `New password must be ${MIN_PASSWORD_LENGTH}-200 characters.` },
        { status: 400 },
      );
    }

    await ensureSchema();
    const res = await db.query<{ id: number; password_hash: string }>(
      `SELECT id, password_hash FROM admin_users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
      [user.email],
    );
    const row = res.rows[0];
    if (!row || !verifyPassword(currentPassword, row.password_hash)) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 },
      );
    }

    await db.query(`UPDATE admin_users SET password_hash = $1 WHERE id = $2`, [
      hashPassword(newPassword),
      row.id,
    ]);
    await recordActivity({ kind: "system", message: "Changed admin password" }).catch(
      () => {},
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Change password error:", err);
    return NextResponse.json(
      { error: "Unable to change password right now." },
      { status: 500 },
    );
  }
}
