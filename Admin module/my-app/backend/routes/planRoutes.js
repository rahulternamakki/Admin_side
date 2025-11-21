import express from "express";
import { addPlan, getPlans, updatePlan, deletePlan } from "../controllers/planController.js";

const router = express.Router();

// Admin: Create subscription plan
router.post("/add", addPlan);

// Admin/User: Get all active plans
router.get("/all", getPlans);

// Admin: Update plan
router.put("/update/:id", updatePlan);

// Admin: Delete (soft deactivate)
router.delete("/delete/:id", deletePlan);

export default router;
