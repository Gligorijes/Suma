import { eq } from "drizzle-orm";
import {
  apiError,
  deleteAccountSchema,
  firstIssue,
  isSameOrigin,
  jsonResponse,
  readJsonBody,
} from "@/lib/api-utils";
import { verifyPassword } from "@/lib/auth/password";
import { checkRateLimit, clientKey } from "@/lib/auth/rate-limit";
import { clearSessionCookie, getCurrentSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { users } from "@/lib/db/schema";

/** Permanently delete the signed-in account and all of its sessions/progress. */
export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) {
    return apiError("Cross-site requests aren't allowed.", 403);
  }
  if (!isDatabaseConfigured()) {
    return apiError("Account sync isn't available on this deployment yet.", 503);
  }

  const limit = checkRateLimit(clientKey(request, "delete-account"), 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return apiError("Too many attempts. Please wait a few minutes and try again.", 429, {
      "Retry-After": String(limit.retryAfterSeconds),
    });
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;
  const parsed = deleteAccountSchema.safeParse(body.data);
  if (!parsed.success) return apiError(firstIssue(parsed.error), 400);

  try {
    const session = await getCurrentSession();
    if (!session) return apiError("Please sign in again to delete your account.", 401);

    const rows = await getDb()
      .select({ passwordHash: users.passwordHash })
      .from(users)
      .where(eq(users.id, session.user.id))
      .limit(1);
    const user = rows[0];
    const valid = user ? await verifyPassword(parsed.data.password, user.passwordHash) : false;
    if (!user || !valid) {
      return apiError("That password doesn't match. Your account was not deleted.", 403);
    }

    await getDb().delete(users).where(eq(users.id, session.user.id));
    await clearSessionCookie();
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("DELETE /api/account failed:", error);
    return apiError("We couldn't delete your account right now. Please try again.", 500);
  }
}
