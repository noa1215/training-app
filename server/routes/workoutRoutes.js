
// הקובץ מגדיר את נתיבי בונה האימונים.
import express from 'express';

import {
  createWorkout,
  getMyWorkouts,
  getWorkoutById,
  setCurrentWorkout,
  deleteWorkout
} from '../controllers/workoutController.js';

import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// אכיפת אימות JWT לכל הנתיבים
router.use(protect);

// יצירת אימון חדש
router.post('/', createWorkout);

// שליפת כל האימונים של המשתמש המחובר
router.get('/my-workouts', getMyWorkouts);

// שליפת אימון לפי מזהה
router.get('/:id', getWorkoutById);

// הגדרת אימון כאימון הנוכחי
router.put('/:id/set-current', setCurrentWorkout);

// מחיקת תוכנית אימון
router.delete('/:id', deleteWorkout);

export default router;
