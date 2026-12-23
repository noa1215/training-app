// הקובץ מיועד להכיל פעולות לשליפה ולשליחה של הודעות בצ'אט.
// בהמשך יתווספו בו שמירת הודעות ובדיקת הרשאות המשתתפים.
// הקובץ מכיל פעולות לשליפת שיחות, אנשי קשר והיסטוריית הודעות בצ'אט.
import mongoose from 'mongoose';
import User from '../models/User.js';
import ChatMessage from '../models/ChatMessage.js';

export const getConversation = async (req, res) => {
  try {
    const me = req.user._id;
    const { userId } = req.params;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ status: 'fail', message: 'מזהה משתמשת לא תקין' });
    }

    const other = await User.findById(userId);
    if (!other) {
      return res.status(404).json({ status: 'fail', message: 'המשתמשת לא נמצאה' });
    }

    // שיחה רק בין מתאמנת למאמנת (אותו כלל כמו ב-Socket)
    const roles = [req.user.role, other.role].sort().join('-');
    if (roles !== 'trainee-trainer') {
      return res.status(403).json({ status: 'fail', message: 'שיחה אפשרית רק בין מתאמנת למאמנת' });
    }

    // עימוד: ?limit=50&before=<ISO date>
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);
    const filter = {
      $or: [
        { senderId: me, receiverId: other._id },
        { senderId: other._id, receiverId: me },
      ],
    };
    if (req.query.before) {
      const before = new Date(req.query.before);
      if (!isNaN(before)) filter.createdAt = { $lt: before };
    }

    const messages = await ChatMessage.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    // סימון הודעות שהתקבלו מהצד השני כנקראו
    await ChatMessage.updateMany(
      { senderId: other._id, receiverId: me, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      status: 'success',
      results: messages.length,
      data: { messages: messages.reverse() }, // מהישן לחדש, להצגה בצ'אט
    });
  } catch (err) {
    console.error('getConversation error:', err);
    res.status(500).json({ status: 'error', message: 'שגיאת שרת' });
  }
};

export const getContacts = async (req, res) => {
  try {
    const me = req.user._id;
    const targetRole = req.user.role === 'trainer' ? 'trainee' : 'trainer';

    const [users, stats] = await Promise.all([
      User.find({ role: targetRole }).select('fullName email role').limit(100).lean(),
      ChatMessage.aggregate([
        { $match: { $or: [{ senderId: me }, { receiverId: me }] } },
        {
          $addFields: {
            other: { $cond: [{ $eq: ['$senderId', me] }, '$receiverId', '$senderId'] },
          },
        },
        {
          $group: {
            _id: '$other',
            lastMessageAt: { $max: '$createdAt' },
            unreadCount: {
              $sum: {
                $cond: [
                  { $and: [{ $eq: ['$receiverId', me] }, { $eq: ['$isRead', false] }] },
                  1,
                  0,
                ],
              },
            },
          },
        },
      ]),
    ]);

    const statsById = new Map(stats.map((s) => [String(s._id), s]));

    const contacts = users
      .map((u) => {
        const s = statsById.get(String(u._id));
        return { ...u, unreadCount: s?.unreadCount || 0, lastMessageAt: s?.lastMessageAt || null };
      })
      // השיחה האחרונה ראשונה, ואלה בלי הודעות לפי שם
      .sort((a, b) => {
        if (a.lastMessageAt && b.lastMessageAt) return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
        if (a.lastMessageAt) return -1;
        if (b.lastMessageAt) return 1;
        return a.fullName.localeCompare(b.fullName, 'he');
      });

    res.status(200).json({ status: 'success', results: contacts.length, data: { contacts } });
  } catch (err) {
    console.error('getContacts error:', err);
    res.status(500).json({ status: 'error', message: 'שגיאת שרת' });
  }
};