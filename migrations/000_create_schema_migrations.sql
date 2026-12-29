CREATE TABLE IF NOT EXISTS schema_migrations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  file_name text NOT NULL UNIQUE,
  query text NOT NULL,
  applied_at timestamptz NOT NULL DEFAULT now()
);