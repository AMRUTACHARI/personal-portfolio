import crypto from "crypto";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const ipStore = new Map<string, RateLimitEntry>();
const recentPayloadStore = new Map<string, number>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

function pruneExpired(now: number): void {
  for (const [key, entry] of ipStore.entries()) {
    if (entry.resetAt <= now) {
      ipStore.delete(key);
    }
  }
  for (const [hash, expiresAt] of recentPayloadStore.entries()) {
    if (expiresAt <= now) {
      recentPayloadStore.delete(hash);
    }
  }
}

export function checkRateLimit(identifier: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  pruneExpired(now);

  const existing = ipStore.get(identifier);
  if (!existing || existing.resetAt <= now) {
    ipStore.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  ipStore.set(identifier, existing);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function isDuplicateSubmission(email: string, subject: string, message: string): boolean {
  const now = Date.now();
  pruneExpired(now);

  const normalized = `${email.trim().toLowerCase()}|${subject.trim().toLowerCase()}|${message.trim().toLowerCase()}`;
  const digest = crypto.createHash("sha256").update(normalized).digest("hex");

  const expiresAt = recentPayloadStore.get(digest);
  if (expiresAt && expiresAt > now) {
    return true;
  }

  recentPayloadStore.set(digest, now + DUPLICATE_COOLDOWN_MS);
  return false;
}
