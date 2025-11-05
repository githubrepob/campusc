import { Router } from "express";
import { listEvents, createEvent } from "../controllers/event.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listEvents);
router.post("/", verifyJWT, createEvent);
export default router;
