// הקובץ מיועד לתאר את נתיבי התחלת האימון, סיומו ושמירת היומן.
// בהמשך יוגדרו בו פעולות תיעוד האימון והביצועים.

import express from "express";
import {
  createWorkoutLog,
  getWorkoutLogs,
} from "../controllers/workoutLogController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// שמירת אימון שבוצע
router.post("/", protect, createWorkoutLog);

// שליפת היסטוריית האימונים של המשתמשת
router.get("/", protect, getWorkoutLogs);

export default router;
