// הקובץ מיועד לתאר תוכנית אימון ואת רשימת התרגילים המשויכת אליה.
// בהמשך יוגדרו בו קשרי המשתמשים והתרגילים וכללי תקינות לאימון.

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