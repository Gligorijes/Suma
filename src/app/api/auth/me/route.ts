import { connection } from "next/server";
import { jsonResponse } from "@/lib/api-utils";
import { getCurrentSession } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/db";
import { sanitizeProgress } from "@/lib/progress";

export async function GET() {
  // Always resolve at request time: this endpoint reads the session cookie.
  await connection();

  if (!isDatabaseConfigured()) {
    return jsonResponse({ available: false, user: null, progress: null });
  }

  try {
    const session = await getCurrentSession();
    if (!session) {
      return jsonResponse({ available: true, user: null, progress: null });
    }
    return jsonResponse({
      available: true,
      user: { username: session.user.username },
      progress: sanitizeProgress(session.user.progress),
    });
  } catch (error) {
    console.error("GET /api/auth/me failed:", error);
    return jsonResponse({ available: false, user: null, progress: null });
  }
}
