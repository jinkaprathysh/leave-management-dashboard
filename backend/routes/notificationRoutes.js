import express from "express";

import {
  getNotifications,
  markAsRead,
  createNotification,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", getNotifications);

router.patch("/:id", markAsRead);
router.post("/", createNotification);
export default router;
