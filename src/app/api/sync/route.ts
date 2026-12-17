import { eq } from "drizzle-orm";
import {
  apiError,
  firstIssue,
  isSameOrigin,
  jsonResponse,
  progressSchema,
  readJsonBody,
} from "@/lib/api-utils";
import { getCurrentSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { users } from "@/lib/db/schema";
import {
  mergeProgress,
  progressFingerprint,
  sanitizeProgress,
  type Progress,
} from "@/lib/progress";

/**
 * Save a progress snapshot. The server merges it with what it already has, so
 * a stale tab can never erase completed lessons or higher XP from another
 * device, and returns the merged snapshot for the browser to adopt.
 */
export async function PUT(request: Request) {
  if (!isSameOrigin(request)) {
    return apiError("Cross-site requests aren't allowed.", 403);
  }
  if (!isDatabaseConfigured()) {
    return apiError("Account sync isn't available on this deployment yet.", 503);
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;

  const parsed = progressSchema.safeParse(body.data);
  if (!parsed.success) return apiError(firstIssue(parsed.error), 400);
  const incoming = sanitizeProgress(parsed.data);

  try {
    const session = await getCurrentSession();
    if (!session) {
      return apiError("Please sign in again to sync your progress.", 401);
    }

    const stored = sanitizeProgress(session.user.progress);
    const merged = mergeProgress(stored, incoming);
    const changed = progressFingerprint(merged) !== progressFingerprint(stored);
    let saved: Progress = stored;

    if (changed) {
      saved = { ...merged, updatedAt: new Date().toISOString() };
      await getDb()
        .update(users)
        .set({ progress: saved, updatedAt: new Date() })
        .where(eq(users.id, session.user.id));
    }

    return jsonResponse({ ok: true, progress: saved });
  } catch (error) {
    console.error("PUT /api/sync failed:", error);
    return apiError("We couldn't sync right now. Your progress is safe in this browser.", 500);
  }
}
