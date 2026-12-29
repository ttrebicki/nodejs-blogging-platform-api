import express from "express";

import { healthCheck } from "#controllers/health.controller.ts";
import { errorHandler } from "#middleware/error-handler.ts";
import { notFoundHandler } from "#middleware/not-found-handler.ts";
import { rateLimiter } from "#middleware/rate-limiter.ts";
import { requestLogger } from "#middleware/request-logger.ts";
import { router } from "#routes/routes.ts";

export const app = express();

app.use(requestLogger);
app.get("/health", healthCheck);
app.use(rateLimiter);
app.use(express.json());
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);
