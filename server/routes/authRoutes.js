// הקובץ מיועד לתאר את נתיבי ההרשמה, ההתחברות ופרטי המשתמש.
// בהמשך יחוברו הנתיבים לפעולות המתאימות ולבדיקות הרשאה.

import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, (req, res) => {
  res.json({ status: 'success', data: { user: req.user } });
});

export default router;
