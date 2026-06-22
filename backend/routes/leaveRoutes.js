import express from "express";

import {
  createLeave,
  getLeaves,
  updateLeave,
  deleteLeave,
  updateLeaveStatus,
  getEmployeeDashboard,
  getLeaveUsage,
  getHrDashboard,
} from "../controllers/leaveController.js";

const router = express.Router();

router.post("/", createLeave);

router.get("/", getLeaves);
router.put("/:id", updateLeave);

router.delete("/:id", deleteLeave);

router.patch("/status/:id", updateLeaveStatus);
router.get("/dashboard/:email", getEmployeeDashboard);
router.get("/usage/:email", getLeaveUsage);
router.get("/hr-dashboard", getHrDashboard);
export default router;
