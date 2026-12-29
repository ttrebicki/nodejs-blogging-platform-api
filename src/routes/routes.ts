import { Router } from "express";

import {
  addPost,
  editPost,
  getPost,
  getPosts,
  removePost,
} from "#controllers/posts.controller.ts";

export const router = Router();

router.get("/posts", getPosts);
router.post("/posts", addPost);

router.get("/posts/:id", getPost);
router.put("/posts/:id", editPost);
router.delete("/posts/:id", removePost);
