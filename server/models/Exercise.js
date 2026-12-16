// הקובץ מיועד לתאר את מבנה התרגילים ואת הקטגוריות שלהם.
// בהמשך יוגדרו בו שם התרגיל, קבוצת השרירים והגדרות ברירת מחדל.
import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema({
    externalId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    bodyPart: String,
    slug: String,
    equipment: String,
    category: String,
    difficulty: String,
    primaryGroups: [String]
}, { timestamps: true });

export default mongoose.model("Exercise", exerciseSchema);