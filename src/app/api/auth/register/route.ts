import { eq } from "drizzle-orm";
import {
  apiError,
  firstIssue,
  isSameOrigin,
  isUniqueViolation,
  jsonResponse,
  readJsonBody,
  registerSchema,
} from "@/lib/api-utils";
import { hashPassword } from "@/lib/auth/password";
import { checkRateLimit, clientKey } from "@/lib/auth/rate-limit";
import { createSession, setSessionCookie } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { createEmptyProgress, sanitizeProgress } from "@/lib/progress";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return apiError("Cross-site requests aren't allowed.", 403);
  }
  if (!isDatabaseConfigured()) {
    return apiError("Account sync isn't available on this deployment yet.", 503);
  }

  const rate = checkRateLimit(clientKey(request, "register"), 20, 60 * 60 * 1000);
  if (!rate.allowed) {
    return apiError("Too many sign-up attempts. Please try again later.", 429, {
      "Retry-After": String(rate.retryAfterSeconds),
    });
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;

  const parsed = registerSchema.safeParse(body.data);
  if (!parsed.success) return apiError(firstIssue(parsed.error), 400);

  try {
    const db = getDb();
    const { username, password } = parsed.data;

    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, username))
      .limit(1);
    if (existing.length > 0) {
      return apiError("That username is already taken. Try signing in or pick another.", 409);
    }

    const passwordHash = await hashPassword(password);
    const incoming = parsed.data.progress
      ? sanitizeProgress(parsed.data.progress)
      : createEmptyProgress();
    const progress = { ...incoming, updatedAt: new Date().toISOString() };

    let userId: string;
    try {
      const inserted = await db
        .insert(users)
        .values({ username, passwordHash, progress })
        .returning({ id: users.id });
      userId = inserted[0].id;
    } catch (error) {
      if (isUniqueViolation(error)) {
        return apiError("That username was just taken. Please pick another.", 409);
      }
      throw error;
    }

    const session = await createSession(userId);
    await setSessionCookie(session.token, session.expiresAt);

    return jsonResponse({ user: { username }, progress }, { status: 201 });
  } catch (error) {
    console.error("POST /api/auth/register failed:", error);
    return apiError("We couldn't create your account right now. Please try again.", 500);
  }
}
