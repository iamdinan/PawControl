import { sql } from "drizzle-orm";

import { db } from "@/db";
import { rateLimits } from "@/db/schema";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
}

/**
 * Atomically checks and increments a rate limit counter in PostgreSQL.
 * Resets the counter when the existing window has expired.
 */
export async function checkRateLimit(
  key: string,
  max: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const safeWindowSeconds = Math.max(1, Math.floor(windowSeconds));
  const nextResetExpr = sql`NOW() + (${safeWindowSeconds} * interval '1 second')`;

  const [row] = await db
    .insert(rateLimits)
    .values({
      key,
      count: 1,
      resetAt: nextResetExpr,
    })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`CASE WHEN ${rateLimits.resetAt} <= NOW() THEN 1 ELSE ${rateLimits.count} + 1 END`,
        resetAt: sql`CASE WHEN ${rateLimits.resetAt} <= NOW() THEN ${nextResetExpr} ELSE ${rateLimits.resetAt} END`,
      },
    })
    .returning({
      count: rateLimits.count,
      resetAt: rateLimits.resetAt,
    });

  const allowed = row.count <= max;
  const remaining = Math.max(0, max - row.count);

  return {
    allowed,
    remaining,
    resetAt: row.resetAt,
  };
}
