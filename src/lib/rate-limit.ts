/**
 * Lightweight in-memory sliding-window rate limiter for sensitive Server Actions.
 * Prevents brute-force bursts and spam on registration and member invites.
 */

interface RateBucket {
  timestamps: number[]
}

const buckets = new Map<string, RateBucket>()
const MAX_BUCKETS = 2000

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now()
  const cutoff = now - windowMs

  // Periodic cleanup to keep memory bounded
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, bucket] of buckets) {
      if (
        bucket.timestamps.length === 0 ||
        (bucket.timestamps[bucket.timestamps.length - 1] ?? 0) < cutoff
      ) {
        buckets.delete(k)
      }
    }
  }

  let bucket = buckets.get(key)
  if (!bucket) {
    bucket = { timestamps: [] }
    buckets.set(key, bucket)
  }

  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff)

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    return { allowed: false, retryAfterSec }
  }

  bucket.timestamps.push(now)
  return { allowed: true, retryAfterSec: 0 }
}
