import { CLIENT_MESSAGES } from "#utils/messages.ts";

import type { RequestHandler } from "express";

export const notFoundHandler: RequestHandler = (_, res) => {
  res.status(404).json({ message: CLIENT_MESSAGES.RESOURCE_NOT_FOUND });
};
