import { Router } from "express";
import { listPosts, createPost, upvotePost } from "../controllers/community.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listPosts);
router.post("/", verifyJWT, createPost);
router.post("/:id/upvote", verifyJWT, upvotePost);
export default router;
