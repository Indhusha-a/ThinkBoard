import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

// Create Redis client using your env vars
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Create ratelimiter instance - use the 'redis' instance you just created
const ratelimit = new Ratelimit({
  redis: redis, // ← use the redis instance, NOT Redis.fromEnv()
  limiter: Ratelimit.slidingWindow(10, "1 m"), // 10 requests per minute
  analytics: true,
});

// ✅ Export as named exports
export { ratelimit, redis };
