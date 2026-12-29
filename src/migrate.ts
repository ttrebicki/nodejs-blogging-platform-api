import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

import { fail, failImmediately } from "#helpers/fail.ts";
import { LOG_MESSAGES } from "#utils/messages.ts";

const CREATE_SCHEMA_MIGRATIONS_FILE = "000_create_schema_migrations.sql";
const IS_DONE_QUERY = "SELECT 1 FROM schema_migrations WHERE file_name = $1";
const INSERT_MIGRATION_QUERY =
  "INSERT INTO schema_migrations (file_name, query) VALUES ($1, $2)";

if (!process.env.MIGRATION_DATABASE_URL)
  failImmediately(LOG_MESSAGES.MIGRATION_DATABASE_URL_NOT_DEFINED);

const client = new Client({
  connectionString: process.env.MIGRATION_DATABASE_URL,
});

await client.connect();

await client.query("BEGIN");

let currentFile = "";
let successfulMigrations: string[] = [];

try {
  const folder = path.join(import.meta.dirname, "..", "migrations");
  const filenames = await readdir(folder);
  const formattedFilenames = filenames
    .sort()
    .filter((f) => f !== CREATE_SCHEMA_MIGRATIONS_FILE);

  await client.query(
    await readFile(path.join(folder, CREATE_SCHEMA_MIGRATIONS_FILE), {
      encoding: "utf-8",
    }),
  );

  for (const filename of formattedFilenames) {
    const filePath = path.join(folder, filename);
    currentFile = filename;
    const isMigrationDoneBefore = await client.query(IS_DONE_QUERY, [filename]);

    if (Number(isMigrationDoneBefore.rowCount) > 0) continue;

    const query = await readFile(filePath, { encoding: "utf-8" });

    await client.query(query);
    await client.query(INSERT_MIGRATION_QUERY, [filename, query]);

    successfulMigrations.push(filename);
  }

  await client.query("COMMIT");

  if (successfulMigrations.length === 0)
    console.log(LOG_MESSAGES.NO_NEW_MIGRATIONS);
  else console.log(LOG_MESSAGES.MIGRATIONS_SUCCESSFUL(successfulMigrations));
} catch (error) {
  await client.query("ROLLBACK");
  fail(LOG_MESSAGES.MIGRATION_FAILED(currentFile), error);
} finally {
  await client.end();
}
