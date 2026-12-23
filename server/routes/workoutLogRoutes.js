<<<<<<< HEAD
// הקובץ מיועד לתאר את נתיבי התחלת האימון, סיומו ושמירת היומן.
// בהמשך יוגדרו בו פעולות תיעוד האימון והביצועים.
import express from 'express';

import {
  createWorkout,
  getMyWorkouts,
  setCurrentWorkout
} from '../controllers/workoutController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// אכיפת אימות JWT לכל הנתיבים בקובץ זה
router.use(protect);

// יצירת אימון חדש
router.post('/', createWorkout);

// שליפת כל האימונים של המשתמש המחובר
router.get('/my-workouts', getMyWorkouts);

// הגדרת אימון כאימון הנוכחי
router.put('/:id/set-current', setCurrentWorkout);
=======

import express from "express";
import { body } from "express-validator";

import {
  createWorkoutLog,
  getWorkoutLogs,
} from "../controllers/workoutLogController.js";

import { protect } from "../middlewares/authMiddleware.js";
import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

// ולידציות לשמירת אימון
const validateWorkoutLog = [
  body("workoutId")
    .isMongoId()
    .withMessage("מזהה האימון אינו תקין"),

  body("workoutTitle")
    .trim()
    .notEmpty()
    .withMessage("חובה לספק שם אימון"),

  body("startTime")
    .isISO8601()
    .withMessage("זמן תחילת האימון אינו תקין"),

  body("endTime")
    .isISO8601()
    .withMessage("זמן סיום האימון אינו תקין"),

  body("durationSeconds")
    .isFloat({ min: 0 })
    .withMessage("משך האימון חייב להיות מספר חיובי או אפס")
    .toFloat(),

  body("sets")
    .isArray({ min: 1 })
    .withMessage("חובה לספק לפחות סט אחד"),

  body("sets.*.exerciseId")
    .isMongoId()
    .withMessage("מזהה התרגיל אינו תקין"),

  body("sets.*.setNumber")
    .isInt({ min: 1 })
    .withMessage("מספר הסט חייב להיות מספר שלם וחיובי")
    .toInt(),

  body("sets.*.weightUsed")
    .isFloat({ min: 0 })
    .withMessage("המשקל חייב להיות מספר חיובי או אפס")
    .toFloat(),

  body("sets.*.repsCompleted")
    .isInt({ min: 0 })
    .withMessage("מספר החזרות חייב להיות מספר שלם ולא שלילי")
    .toInt(),

  body("sets.*.isCompleted")
    .isBoolean({ strict: true })
    .withMessage("סטטוס השלמת הסט אינו תקין"),
];

// שמירת אימון שבוצע
router.post(
  "/",
  protect,
  validateWorkoutLog,
  validateRequest,
  createWorkoutLog
);

// שליפת היסטוריית האימונים של המשתמשת
router.get("/", protect, getWorkoutLogs);
>>>>>>> f47914923d187a3039a21512f15b4ec92c3afa4e

export default router;
