// הקובץ מיועד לתאר תיעוד של אימון שבוצע בפועל.
// בהמשך יוגדרו בו זמני האימון, הסטים, המשקלים והחזרות.

import mongoose from "mongoose";

const setLogSubSchema = new mongoose.Schema({
    exerciseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exercise",
        required: true
    },
    setNumber: {
        type: Number,
        required: true
    },
    weightUsed: {
        type: Number,
        default: 0,
        min: 0
    },
    repsCompleted: {
        type: Number,
        required: true,
        min: 0
    },
    isCompleted: {
        type: Boolean,
        default: true
    }
}, { _id: true });

const workoutLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    workoutId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workout",
        required: true
    },
    workoutTitle: {
        type: String,
        required: true
    },
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    },
    durationSeconds: {
        type: Number,
        required: true
    },
    sets: [setLogSubSchema]
}, { timestamps: true });

// אינדקס לשליפת היסטוריית אימונים מהחדש לישן
workoutLogSchema.index({ userId: 1, createdAt: -1 });

const WorkoutLog = mongoose.model("WorkoutLog", workoutLogSchema);

export default WorkoutLog;
