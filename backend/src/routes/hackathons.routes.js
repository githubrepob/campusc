import { Router } from "express";
import { listHacks, createHack } from "../controllers/hackathon.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listHacks);
router.post("/", verifyJWT, createHack);
export default router;
