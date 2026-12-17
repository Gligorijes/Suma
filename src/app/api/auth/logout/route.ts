import { apiError, isSameOrigin, jsonResponse } from "@/lib/api-utils";
import {
  clearSessionCookie,
  destroySessionByToken,
  getSessionToken,
} from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/db";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return apiError("Cross-site requests aren't allowed.", 403);
  }

  if (isDatabaseConfigured()) {
    try {
      const token = await getSessionToken();
      if (token) await destroySessionByToken(token);
    } catch (error) {
      // Even if the database is briefly unreachable, still clear the cookie so
      // this browser stops sending the session.
      console.error("POST /api/auth/logout failed to delete session:", error);
    }
  }

  try {
    await clearSessionCookie();
  } catch (error) {
    console.error("POST /api/auth/logout failed to clear cookie:", error);
    return apiError("We couldn't sign you out. Please try again.", 500);
  }

  return jsonResponse({ ok: true });
}
