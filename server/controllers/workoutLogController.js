
import mongoose from "mongoose";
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
            !Array.isArray(sets) ||
            sets.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "חסרים נתונים לשמירת האימון"
            });
        }

        // בדיקת תקינות מזהה תוכנית האימון
        if (!mongoose.isValidObjectId(workoutId)) {
            return res.status(400).json({
                success: false,
                message: "מזהה תוכנית האימון אינו תקין"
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

        // בדיקת משך האימון
        if (
            !Number.isInteger(durationSeconds) ||
            durationSeconds < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "משך האימון אינו תקין"
            });
        }

        // בדיקת תוכנית האימון של המשתמשת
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

        // בדיקת תקינות הסטים
        for (const set of sets) {
            if (
                !set ||
                typeof set !== "object" ||
                !mongoose.isValidObjectId(set.exerciseId) ||
                !Number.isInteger(set.setNumber) ||
                set.setNumber < 1 ||
                !Number.isFinite(set.weightUsed) ||
                set.weightUsed < 0 ||
                !Number.isInteger(set.repsCompleted) ||
                set.repsCompleted < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "נתוני אחד הסטים אינם תקינים"
                });
            }
        }

        // בדיקה שהתרגילים שייכים לתוכנית האימון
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

        // שמירת יומן האימון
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

// GET - שליפת היסטוריית האימונים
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
