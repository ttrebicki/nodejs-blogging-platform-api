import { postQuerySchema, postSchema } from "#schemas/posts.schema.ts";
import {
  createPost,
  deletePost,
  findPost,
  findPosts,
  findPostsByTerm,
  updatePost,
} from "#services/posts.service.ts";
import { CLIENT_MESSAGES } from "#utils/messages.ts";

import type { Post, PostResponse } from "#types/posts.types.ts";
import type { Request, Response } from "express";

export const getPosts = async (req: Request, res: Response) => {
  const term = postQuerySchema.parse(req.query).term;

  if (!term) {
    const posts = await findPosts();

    res.status(200).json(posts);
    return;
  }

  const posts = await findPostsByTerm(term);

  res.status(200).json(posts);
};

export const getPost = async (
  req: Request<{ id: string }, PostResponse>,
  res: Response<PostResponse>,
) => {
  const post = await findPost(req.params.id);

  if (!post) {
    res.status(404).json({ message: CLIENT_MESSAGES.POSTS_NOT_FOUND });
    return;
  }

  res.status(200).json(post);
};

export const addPost = async (
  req: Request<{}, Post, unknown>,
  res: Response<Post>,
) => {
  const body = postSchema.parse(req.body);
  const post = await createPost(body);

  res.status(201).location(`/posts/${post.id}`).json(post);
};

export const editPost = async (
  req: Request<{ id: string }, PostResponse, unknown>,
  res: Response<PostResponse>,
) => {
  const body = postSchema.parse(req.body);
  const post = await updatePost({ ...body, id: req.params.id });

  if (!post) {
    res.status(404).json({ message: CLIENT_MESSAGES.POSTS_NOT_FOUND });
    return;
  }

  res.status(200).json(post);
};

export const removePost = async (
  req: Request<{ id: string }, PostResponse>,
  res: Response<PostResponse>,
) => {
  const deletedCount = await deletePost(req.params.id);

  if (!deletedCount) {
    res.status(404).json({ message: CLIENT_MESSAGES.POSTS_NOT_FOUND });
    return;
  }

  res.status(204).end();
};
