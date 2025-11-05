import { Router } from "express";
import { listNotes, createNote, upvoteNote } from "../controllers/note.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listNotes);
router.post("/", verifyJWT, createNote);
router.post("/:id/upvote", verifyJWT, upvoteNote);
export default router;
