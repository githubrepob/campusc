import { Router } from "express";
import { listOpportunities, createOpportunity } from "../controllers/opportunity.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.get("/", listOpportunities);
router.post("/", verifyJWT, createOpportunity);
export default router;
