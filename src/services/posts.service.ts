import { dbQuery } from "#config/database.ts";
import { LOG_MESSAGES } from "#utils/messages.ts";

import type { CreatePostInput, Post } from "#types/posts.types.ts";

const postColumns =
  'id, title, content, category, tags, created_at AS "createdAt", updated_at AS "updatedAt"';

const baseGetQuery = `SELECT ${postColumns} FROM posts`;
const defaultOrder = "ORDER BY created_at DESC";
const termQuery =
  "WHERE title ILIKE $1 OR content ILIKE $1 OR category ILIKE $1";

const isValidId = (id: string) =>
  /^[0-9]+$/.test(id) &&
  Number.isInteger(Number(id)) &&
  Number(id) <= 2147483647;

export const findPosts = async () => {
  const posts = await dbQuery<Post>(`${baseGetQuery} ${defaultOrder}`);

  return posts.rows;
};

export const findPostsByTerm = async (term: string) => {
  const posts = await dbQuery<Post>(
    `${baseGetQuery} ${termQuery} ${defaultOrder}`,
    [`%${term.replace(/[\\%_]/g, "\\$&")}%`],
  );

  return posts.rows;
};

export const findPost = async (id: string) => {
  if (!isValidId(id)) {
    console.error(LOG_MESSAGES.INVALID_ID);
    return;
  }

  const posts = await dbQuery<Post>(`${baseGetQuery} WHERE ID = $1`, [id]);

  return posts.rows[0] || null;
};

const createQuery = `INSERT INTO posts (title, content, category, tags) VALUES ($1, $2, $3, $4) RETURNING ${postColumns}`;

export const createPost = async ({
  title,
  content,
  category,
  tags,
}: CreatePostInput) => {
  const result = await dbQuery<Post>(createQuery, [
    title,
    content,
    category,
    tags,
  ]);

  return result.rows[0];
};

export const updatePost = async ({
  title,
  content,
  category,
  tags,
  id,
}: CreatePostInput & { id: string }) => {
  if (!isValidId(id)) {
    console.error(LOG_MESSAGES.INVALID_ID);
    return;
  }

  const result = await dbQuery<Post>(
    `UPDATE posts SET title = $1, content = $2, category = $3, tags = $4, updated_at = NOW() WHERE id = $5 RETURNING ${postColumns}`,
    [title, content, category, tags, id],
  );

  return result.rows[0] || null;
};

export const deletePost = async (id: string) => {
  if (!isValidId(id)) {
    console.error(LOG_MESSAGES.INVALID_ID);
    return;
  }

  const result = await dbQuery(`DELETE FROM posts WHERE id = $1`, [id]);

  return result.rowCount;
};
