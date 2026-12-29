import { app } from "#app.ts";
import { pool } from "#config/database.ts";
import { config } from "#config/env.ts";
import { failImmediately } from "#helpers/fail.ts";
import { LOG_MESSAGES } from "#utils/messages.ts";

// Check database connection before starting the server
try {
  const posts = await pool.query("SELECT count(*) AS total FROM posts");
  console.log(LOG_MESSAGES.TOTAL_POSTS(posts.rows[0].total));
} catch (error) {
  failImmediately(LOG_MESSAGES.DATABASE_CHECK_FAILED, error);
}

const server = app.listen(config.PORT, (error) => {
  if (error) failImmediately(LOG_MESSAGES.SERVER_START_FAILED, error);

  console.log(LOG_MESSAGES.SERVER_STARTED(config.PORT));
});

const SHUTDOWN_TIMEOUT = 8000;

const shutdownHandler = (signal: string) => {
  console.log(LOG_MESSAGES.SHUTDOWN_STARTED(signal));

  setTimeout(() => {
    failImmediately(LOG_MESSAGES.SERVER_SHUTDOWN_TIMEOUT);
  }, SHUTDOWN_TIMEOUT).unref();

  server.close(() => {
    pool.end(() => console.log(LOG_MESSAGES.DATABASE_POOL_CLOSED));

    console.log(LOG_MESSAGES.SERVER_CLOSED);
  });
};

process.on("SIGTERM", () => shutdownHandler("SIGTERM"));
process.on("SIGINT", () => shutdownHandler("SIGINT"));
