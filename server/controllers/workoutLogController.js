// הקובץ מיועד להכיל התחלה, סיום ושמירה של יומני אימון.
// בהמשך יתווספו בו חישוב משך האימון ושמירת הסטים והביצועים.

import WorkoutLog from "../models/WorkoutLog.js";
import Workout from "../models/Workout.js";

// POST - שמירת אימון שבוצע
export const createWorkoutLog = async (req, res, next) => {
    try {
        const {
            workoutId,
            startTime,
            endTime,
            durationSeconds,
            sets
        } = req.body;

        // בדיקת שדות חובה
        if (
            !workoutId ||
            !startTime ||
            !endTime ||
            durationSeconds === undefined ||
            !Array.isArray(sets)
        ) {
            return res.status(400).json({
                success: false,
                message: "חסרים נתונים לשמירת האימון"
            });
        }

        // בדיקת תקינות התאריכים
        const start = new Date(startTime);
        const end = new Date(endTime);

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime()) ||
            end < start
        ) {
            return res.status(400).json({
                success: false,
                message: "תאריכי האימון אינם תקינים"
            });
        }

        if (
            !Number.isFinite(durationSeconds) ||
            durationSeconds < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "משך האימון אינו תקין"
            });
        }

        // בדיקה שתוכנית האימון שייכת למשתמשת המחוברת
        const workout = await Workout.findOne({
            _id: workoutId,
            userId: req.user._id
        });

        if (!workout) {
            return res.status(404).json({
                success: false,
                message: "תוכנית האימון לא נמצאה"
            });
        }

        // בדיקה שהתרגילים שנשמרו שייכים לתוכנית האימון
        const workoutExerciseIds = workout.exercises.map(
            (exercise) => exercise.exerciseId.toString()
        );

        const validSets = sets.every((set) =>
            workoutExerciseIds.includes(String(set.exerciseId))
        );

        if (!validSets) {
            return res.status(400).json({
                success: false,
                message: "נמצא תרגיל שאינו שייך לתוכנית האימון"
            });
        }

        // יצירת רשומת האימון
        const workoutLog = await WorkoutLog.create({
            userId: req.user._id,
            workoutId: workout._id,
            workoutTitle: workout.title,
            startTime: start,
            endTime: end,
            durationSeconds,
            sets
        });

        res.status(201).json({
            success: true,
            message: "האימון נשמר בהצלחה",
            data: workoutLog
        });

    } catch (error) {
        next(error);
    }
};

// GET - שליפת היסטוריית האימונים של המשתמשת
export const getWorkoutLogs = async (req, res, next) => {
    try {
        const workoutLogs = await WorkoutLog.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            results: workoutLogs.length,
            data: workoutLogs
        });

    } catch (error) {
        next(error);
    }
};
