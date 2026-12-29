import { DatabaseError, Pool } from "pg";

import { config } from "#config/env.ts";
import { DatabaseConnectionError } from "#utils/errors.ts";
import { LOG_MESSAGES } from "#utils/messages.ts";

import type { QueryResultRow } from "pg";

export const pool = new Pool({
  connectionString: config.DATABASE_URL,
  connectionTimeoutMillis: 2000,
  query_timeout: 5000,
});

pool.on("error", (error) => {
  console.error(LOG_MESSAGES.DATABASE_CONNECTION_ERROR, error);
});

export const dbQuery = async <T extends QueryResultRow>(
  query: string,
  values?: unknown[],
) => {
  try {
    return await pool.query<T>(query, values);
  } catch (err) {
    if (err instanceof DatabaseError) throw err;

    throw new DatabaseConnectionError(LOG_MESSAGES.DATABASE_CONNECTION_ERROR, {
      cause: err,
    });
  }
};
