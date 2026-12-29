import { flattenError, ZodError } from "zod";

import { DatabaseConnectionError } from "#utils/errors.ts";
import { CLIENT_MESSAGES, LOG_MESSAGES } from "#utils/messages.ts";

import type { NextFunction, Request, Response } from "express";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof URIError) {
    console.error(LOG_MESSAGES.INVALID_URL, err);
    res.status(400).json({ message: CLIENT_MESSAGES.BAD_REQUEST });

    return;
  }

  const status = "status" in err ? Number(err.status) : null;

  if (status && status >= 400 && status < 500) {
    console.error(LOG_MESSAGES.INVALID_JSON, err);
    res.status(status).json({ message: CLIENT_MESSAGES.BAD_REQUEST });

    return;
  }

  if (err instanceof ZodError) {
    console.error(LOG_MESSAGES.INVALID_BODY, err);

    res.status(400).json({
      message: CLIENT_MESSAGES.BAD_REQUEST,
      fieldErrors: flattenError(err).fieldErrors,
    });

    return;
  }

  if (err instanceof DatabaseConnectionError) {
    console.error(LOG_MESSAGES.DATABASE_CONNECTION_ERROR, err);
    res.status(503).json({ message: CLIENT_MESSAGES.SERVICE_UNAVAILABLE });

    return;
  }

  console.error(err);
  res.status(500).json({ message: CLIENT_MESSAGES.INTERNAL_SERVER_ERROR });
};
