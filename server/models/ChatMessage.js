// הקובץ מיועד לתאר הודעות שנשלחות בין מתאמנים למאמנת.
// בהמשך יוגדרו בו השולח, הנמען, תוכן ההודעה ונתוני זמן הקריאה.
import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'שולחת היא שדה חובה'],
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'נמענת היא שדה חובה'],
    },
    message: {
      type: String,
      required: [true, 'תוכן ההודעה הוא שדה חובה'],
      trim: true,
      maxlength: [1000, 'ההודעה ארוכה מדי'],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // createdAt משמש למיון ההודעות
);

// 1. היסטוריית שיחה: הודעות מ-A ל-B לפי זמן
chatMessageSchema.index({ senderId: 1, receiverId: 1, createdAt: -1 });

// 2. הכיוון ההפוך (B ל-A), כדי ששליפת שיחה דו-כיוונית תהיה מהירה גם היא
chatMessageSchema.index({ receiverId: 1, senderId: 1, createdAt: -1 });

// 3. הודעות שלא נקראו: ספירת "התראות" ושליפת הלא נקראות של משתמשת
chatMessageSchema.index({ receiverId: 1, isRead: 1 });

const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);

export default ChatMessage;