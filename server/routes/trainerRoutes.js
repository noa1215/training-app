// הקובץ מיועד לתאר את נתיבי הניהול המיועדים למאמנת.
// בהמשך יוגדרו בו שליפת מתאמנים, מעקב ועדכון תוכניות אימון.

import { Router } from 'express';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';
import { getTrainees, updateTraineeWorkout } from '../controllers/trainerController.js';

const router = Router();

// כל הנתיבים בקובץ: מחוברת + trainer בלבד
router.use(protect, restrictTo('trainer'));

router.get('/trainees', getTrainees);
router.put('/trainees/:id/workout', updateTraineeWorkout);

export default router;
