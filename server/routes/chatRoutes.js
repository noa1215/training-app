// הקובץ מיועד לתאר את נתיבי השליפה והשליחה של הודעות צ'אט.
// בהמשך יוגדרו בו נתיבי ההודעות וכללי הגישה אליהם.

import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { getConversation,getContacts } from '../controllers/chatController.js';

const router = Router();
router.get('/contacts', protect, getContacts);
router.get('/:userId', protect, getConversation);

export default router;