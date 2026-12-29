import { checkHealth } from "#services/health.service.ts";

import type { Request, Response } from "express";

export const healthCheck = async (_req: Request, res: Response) => {
  await checkHealth();
  res.status(200).send({ status: "ok" });
};
