import { dbQuery } from "#config/database.ts";

export const checkHealth = async () => {
  return await dbQuery("SELECT 1");
};
