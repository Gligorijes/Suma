import { eq } from "drizzle-orm";
import {
  apiError,
  firstIssue,
  isSameOrigin,
  jsonResponse,
  loginSchema,
  readJsonBody,
} from "@/lib/api-utils";
import { verifyPassword } from "@/lib/auth/password";
import { checkRateLimit, clearRateLimit, clientKey } from "@/lib/auth/rate-limit";
import { createSession, setSessionCookie } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { sanitizeProgress } from "@/lib/progress";

const WINDOW_MS = 10 * 60 * 1000;

/**
 * A real scrypt hash of a throwaway value. Verifying against this when the
 * username doesn't exist makes the "unknown user" and "wrong password" paths
 * take the same time, so response timing can't be used to enumerate accounts.
 */
const DUMMY_PASSWORD_HASH =
  "scrypt$16384$8$1$FyuPP__F4GtFatzdBWIauw$M-KHs-03kL3wBcGWaR0ek45Dol9wRXcqx2bOABxBbhc681Oyp9jT_Mj5_dPUd2OVnQ_yOvAWyHPAO5nG8rYu4w";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return apiError("Cross-site requests aren't allowed.", 403);
  }
  if (!isDatabaseConfigured()) {
    return apiError("Account sync isn't available on this deployment yet.", 503);
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;

  const parsed = loginSchema.safeParse(body.data);
  if (!parsed.success) return apiError(firstIssue(parsed.error), 400);

  const { username, password } = parsed.data;
  const accountKey = clientKey(request, "login", username);
  const accountLimit = checkRateLimit(accountKey, 10, WINDOW_MS);
  const ipLimit = checkRateLimit(clientKey(request, "login-ip"), 60, WINDOW_MS);
  if (!accountLimit.allowed || !ipLimit.allowed) {
    const retryAfter = Math.max(accountLimit.retryAfterSeconds, ipLimit.retryAfterSeconds);
    return apiError("Too many sign-in attempts. Please wait a few minutes and try again.", 429, {
      "Retry-After": String(retryAfter),
    });
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        id: users.id,
        username: users.username,
        passwordHash: users.passwordHash,
        progress: users.progress,
      })
      .from(users)
      .where(eq(users.username, username))
      .limit(1);
    const user = rows[0];
    const valid = await verifyPassword(password, user?.passwordHash ?? DUMMY_PASSWORD_HASH);
    if (!user || !valid) {
      return apiError("That username and password don't match.", 401);
    }

    clearRateLimit(accountKey);
    const session = await createSession(user.id);
    await setSessionCookie(session.token, session.expiresAt);

    return jsonResponse({
      user: { username: user.username },
      progress: sanitizeProgress(user.progress),
    });
  } catch (error) {
    console.error("POST /api/auth/login failed:", error);
    return apiError("We couldn't sign you in right now. Please try again.", 500);
  }
}
