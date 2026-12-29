import { rateLimit } from "express-rate-limit";

import { CLIENT_MESSAGES } from "#utils/messages.ts";

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: CLIENT_MESSAGES.RATE_LIMIT_EXCEEDED,
});
