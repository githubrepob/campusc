import { Router } from "express";
import { listIssues, createIssue, answerIssue } from "../controllers/techIssue.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listIssues);
router.post("/", verifyJWT, createIssue);
router.post("/:id/answer", verifyJWT, answerIssue);
export default router;
