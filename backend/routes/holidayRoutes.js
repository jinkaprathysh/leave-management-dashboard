import express from "express";

import {
  createHoliday,
  getHolidays,
} from "../controllers/holidayController.js";

const router = express.Router();

router.post("/", createHoliday);

router.get("/", getHolidays);

export default router;
