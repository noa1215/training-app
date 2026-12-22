
import WorkoutLog from "../models/WorkoutLog.js";
import Workout from "../models/Workout.js";

export const createWorkoutLog = async (req, res, next) => {
    try {
        const {
            workoutId,
            workoutTitle,
            startTime,
            endTime,
            durationSeconds,
            sets
        } = req.body;

        if (
            !workoutId ||
            !startTime ||
            !endTime ||
            durationSeconds === undefined ||
            !Array.isArray(sets)
        ) {
            return res.status(400).json({
                success: false,
                message: "חסרים שדות חובה"
            });
        }

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            end < start ||
            !Number.isFinite(durationSeconds) ||
            durationSeconds < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "נתוני האימון אינם תקינים"
            });
        }

        for (const set of sets) {
            if (
                !set.exerciseId ||
                !Number.isInteger(set.setNumber) ||
                set.setNumber <= 0 ||
                typeof set.weightUsed !== "number" ||
                set.weightUsed < 0 ||
                !Number.isInteger(set.repsCompleted) ||
                set.repsCompleted < 0 ||
                typeof set.isCompleted !== "boolean"
            ) {
                return res.status(400).json({
                    success: false,
                    message: "נתוני הסט אינם תקינים"
                });
            }
        }

        const workout = await Workout.findOne({
            _id: workoutId,
            userId: req.user._id
        });

        if (!workout) {
            return res.status(404).json({
                success: false,
                message: "האימון לא נמצא"
            });
        }

        const workoutLog = await WorkoutLog.create({
            userId: req.user._id,
            workoutId,
            workoutTitle,
            startTime: start,
            endTime: end,
            durationSeconds,
            sets
        });

        return res.status(201).json({
            success: true,
            data: workoutLog
        });

    } catch (error) {
        next(error);
    }
};

export const getWorkoutLogs = async (req, res, next) => {
    try {
        const workoutLogs = await WorkoutLog.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: workoutLogs
        });

    } catch (error) {
        next(error);
    }
};
