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

export default router;
