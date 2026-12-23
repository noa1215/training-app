import express from 'express';


import {
  createWorkout,
  getMyWorkouts,
  setCurrentWorkout
} from '../controllers/workoutController.js';


import { protect } from '../middlewares/authMiddleware.js';


const router = express.Router();


// אימות משתמש לכל הנתיבים
router.use(protect);


// יצירת אימון חדש
router.post('/', createWorkout);


// שליפת האימונים של המשתמש המחובר
router.get('/my-workouts', getMyWorkouts);


// הגדרת אימון כאימון הנוכחי
router.put('/:id/set-current', setCurrentWorkout);


export default router;