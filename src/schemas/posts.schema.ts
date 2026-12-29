import { z } from "zod";

export const postSchema = z.object({
  title: z.string().trim().min(1),
  content: z.string().trim().min(1),
  category: z.string().trim().min(1),
  tags: z.array(z.string()).default([]),
});

export const postQuerySchema = z.object({
  term: z.string().trim().optional(),
});
