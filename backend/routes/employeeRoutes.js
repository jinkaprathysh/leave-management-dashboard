import express from "express";

import {
  createEmployee,
  getEmployees,
  getEmployeeProfile,
} from "../controllers/employeeController.js";

const router = express.Router();

router.post("/", createEmployee);

router.get("/", getEmployees);
router.get("/:id", getEmployeeProfile);

export default router;
