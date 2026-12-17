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

    // Lock the user's row for the read-merge-write so two devices syncing at
    // the same moment can't overwrite each other's newer progress.
    const saved = await getDb().transaction(async (tx): Promise<Progress | null> => {
      const rows = await tx
        .select({ progress: users.progress })
        .from(users)
        .where(eq(users.id, session.user.id))
        .limit(1)
        .for("update");
      if (!rows[0]) return null;

      const stored = sanitizeProgress(rows[0].progress);
      const merged = mergeProgress(stored, incoming);
      if (progressFingerprint(merged) === progressFingerprint(stored)) {
        return stored;
      }

      const next: Progress = { ...merged, updatedAt: new Date().toISOString() };
      await tx
        .update(users)
        .set({ progress: next, updatedAt: new Date() })
        .where(eq(users.id, session.user.id));
      return next;
    });

    if (!saved) {
      return apiError("Please sign in again to sync your progress.", 401);
    }

    return jsonResponse({ ok: true, progress: saved });
  } catch (error) {
    console.error("PUT /api/sync failed:", error);
    return apiError("We couldn't sync right now. Your progress is safe in this browser.", 500);
  }
}
