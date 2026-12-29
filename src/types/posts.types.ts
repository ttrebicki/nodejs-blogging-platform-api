import type { postSchema } from "#schemas/posts.schema.ts";
import type { z } from "zod";

export interface Post {
  id: number;
  title: string;
  content: string;
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type CreatePostInput = z.infer<typeof postSchema>;

export type PostResponse = Post | { message: string };
