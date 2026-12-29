import { failImmediately } from "#helpers/fail.ts";
import { LOG_MESSAGES } from "#utils/messages.ts";

const PORT = Number(process.env.PORT || 3000);
const DATABASE_URL = process.env.DATABASE_URL || "";

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535)
  failImmediately(LOG_MESSAGES.INVALID_PORT);

if (!DATABASE_URL) failImmediately(LOG_MESSAGES.DATABASE_URL_NOT_DEFINED);

export const config = {
  DATABASE_URL,
  PORT,
};
