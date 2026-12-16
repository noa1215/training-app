// הקובץ מיועד לתאר את נתיבי יצירת האימונים, שליפתם ועדכונם.
// בהמשך יוגדרו בו נתיבי API ויחוברו לפעולות המתאימות.

import express from "express";
import Workout from "../models/Workout.js";

const router = express.Router();

// POST /api/v1/workouts
router.post("/", async (req, res) => {
  try {
    const { title, exercises } = req.body;

    // יצירת תוכנית אימון חדשה
    const workout = new Workout({
      userId: req.user._id,
      createdBy: req.user._id,
      title,
      exercises
    });

    await workout.save();

    res.status(201).json({
      success: true,
      message: "Workout created successfully",
      data: workout
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create workout",
      error: error.message
    });
  }
});
