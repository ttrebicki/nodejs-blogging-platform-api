export const LOG_MESSAGES = {
  DATABASE_CONNECTION_ERROR: "Database connection error",
  DATABASE_POOL_CLOSED: "Database pool has ended",
  INVALID_BODY: "Invalid request body",
  INVALID_JSON: "Invalid JSON",
  DATABASE_CHECK_FAILED: "Database check failed",
  DATABASE_URL_NOT_DEFINED: "DATABASE_URL is not defined",
  INVALID_ID: "Invalid ID",
  INVALID_PORT: "Invalid PORT value, must be an integer between 1 and 65535",
  INVALID_URL: "URI Error:",
  MIGRATION_DATABASE_URL_NOT_DEFINED: "MIGRATION_DATABASE_URL is not defined",
  MIGRATION_FAILED: (currentFile: string) =>
    `Migration failed on file ${currentFile}`,
  MIGRATIONS_SUCCESSFUL: (filenames: string[]) =>
    `Migration(s) successful for file(s): ${filenames.join(", ")}`,
  NO_NEW_MIGRATIONS: "No new migrations to apply",
  SERVER_CLOSED: "Server has closed",
  SERVER_STARTED: (port: number) => `Server started on port ${port}`,
  SERVER_START_FAILED: "Failed to start server",
  SERVER_SHUTDOWN_TIMEOUT: "Server shutdown timed out",
  SHUTDOWN_STARTED: (signal: string) =>
    `Received ${signal}, shutting down gracefully...`,
  TOTAL_POSTS: (total: string) => `Total posts: ${total}`,
};

export const CLIENT_MESSAGES = {
  BAD_REQUEST: "Bad Request",
  INTERNAL_SERVER_ERROR: "Internal Server Error",
  POSTS_NOT_FOUND: "Post(s) not found",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded",
  RESOURCE_NOT_FOUND: "Resource not found",
  SERVICE_UNAVAILABLE: "Service temporarily unavailable",
};
