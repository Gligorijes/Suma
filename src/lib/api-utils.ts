import "server-only";
import { z } from "zod";
import { ALL_LESSON_IDS } from "@/lib/courses";
import { MAX_XP, isValidDayKey } from "@/lib/progress";
import { SKILL_IDS } from "@/lib/skills";

export const MAX_BODY_BYTES = 64 * 1024;

const validLessonIds = new Set(ALL_LESSON_IDS);

const timestampSchema = z
  .string()
  .max(40)
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid timestamp.");

export const usernameSchema = z
  .string()
  .trim()
  .min(3, "Use 3–20 characters for your username.")
  .max(20, "Use 3–20 characters for your username.")
  .regex(/^[A-Za-z0-9_]+$/, "Use only letters, numbers, and underscores.")
  .transform((value) => value.toLowerCase());

export const newPasswordSchema = z
  .string()
  .min(8, "Use at least 8 characters for your password.")
  .max(128, "Keep your password under 128 characters.");

export const existingPasswordSchema = z
  .string()
  .min(1, "Enter your password.")
  .max(128, "Keep your password under 128 characters.");

const lessonProgressSchema = z
  .object({
    completed: z.boolean(),
    bestAccuracy: z.number().int().min(0).max(100),
    completions: z.number().int().min(0).max(100_000),
    completedAt: timestampSchema.nullable(),
  })
  .strict();

const streakSchema = z
  .object({
    current: z.number().int().min(0).max(1_000_000),
    best: z.number().int().min(0).max(1_000_000),
    lastActiveDate: z
      .string()
      .refine((value) => isValidDayKey(value), "Invalid activity date.")
      .nullable(),
  })
  .strict();

const skillProgressSchema = z
  .object({
    attempts: z.number().int().min(0).max(100_000),
    correct: z.number().int().min(0).max(100_000),
    mastery: z.number().int().min(0).max(100),
    lastPracticedAt: timestampSchema.nullable(),
    checkupResult: z.enum(["strong", "gap"]).nullable(),
    checkupAt: timestampSchema.nullable(),
  })
  .strict();

export const progressSchema = z
  .object({
    version: z.literal(1),
    xp: z.number().int().min(0).max(MAX_XP),
    streak: streakSchema,
    lessons: z
      .record(z.string().max(64), lessonProgressSchema)
      .refine(
        (lessons) => Object.keys(lessons).every((id) => validLessonIds.has(id)),
        "Unknown lesson id.",
      ),
    skills: z
      .record(z.string().max(64), skillProgressSchema)
      .refine(
        (skills) => Object.keys(skills).every((id) => SKILL_IDS.has(id)),
        "Unknown skill id.",
      ),
    updatedAt: timestampSchema,
  })
  .strict();

export const registerSchema = z
  .object({
    username: usernameSchema,
    password: newPasswordSchema,
    progress: progressSchema.optional(),
  })
  .strict();

export const loginSchema = z
  .object({
    username: usernameSchema,
    password: existingPasswordSchema,
  })
  .strict();

export const deleteAccountSchema = z
  .object({
    password: existingPasswordSchema,
  })
  .strict();

export function jsonResponse(
  data: unknown,
  init?: { status?: number; headers?: Record<string, string> },
): Response {
  return Response.json(data, {
    status: init?.status ?? 200,
    headers: {
      "Cache-Control": "no-store",
      ...init?.headers,
    },
  });
}

export function apiError(
  message: string,
  status: number,
  headers?: Record<string, string>,
): Response {
  return jsonResponse({ error: message }, { status, headers });
}

export function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the details and try again.";
}

/**
 * Lightweight CSRF guard: browsers send an Origin header on cross-site POST,
 * PUT and DELETE requests. Same-origin requests (and non-browser API clients
 * that omit Origin) pass.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const hosts = [
      request.headers.get("host"),
      request.headers.get("x-forwarded-host")?.split(",")[0]?.trim(),
    ].filter(Boolean);
    return hosts.includes(originHost);
  } catch {
    return false;
  }
}

export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "23505"
  );
}

export async function readJsonBody(
  request: Request,
  maxBytes: number = MAX_BODY_BYTES,
): Promise<{ ok: true; data: unknown } | { ok: false; response: Response }> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) {
    return { ok: false, response: apiError("That request is too large.", 413) };
  }
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > maxBytes) {
      return { ok: false, response: apiError("That request is too large.", 413) };
    }
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, response: apiError("That request wasn't valid JSON.", 400) };
  }
}
