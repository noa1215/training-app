// התפקיד שלו הוא לשלוף את כל התרגילים שקיימים בספרייה ולהחזיר אותם ל-Frontend,
//  עם אפשרות לסנן לפי קטגוריה.
import Workout from '../models/Workout.js';

// ==========================================
// 1. POST /api/v1/workouts
// יצירת אימון חדש עבור המתאמנת
// ==========================================
export const createWorkout = async (req, res) => {
  try {
    const { title, exercises, isCurrent } = req.body;

    // אימות בסיסי של תקינות הקלט
    if (!title || !exercises || !Array.isArray(exercises)) {
      return res.status(400).json({
        success: false,
        message: 'חובה לספק שם אימון ומערך תרגילים תקין'
      });
    }

    // יצירת מופע האימון - userId נלקח באופן מאובטח מהטוקן המאומת (req.user.id)
    const workout = new Workout({
      userId: req.user.id,
      createdBy: req.user.id,
      title,
      exercises,
      isCurrent: isCurrent || false
    });

    // הפעולה save מפעילה אוטומטית את אכיפת 8 התרגילים ואת ה-pre-save hook ב-Mongoose
    await workout.save();

    res.status(201).json({
      success: true,
      message: 'האימון נוצר בהצלחה',
      data: workout
    });
  } catch (error) {
    // טיפול בשגיאת ולידציה של Mongoose (למשל: ניסיון הזנת יותר מ-8 תרגילים)
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'שגיאת שרת בעת יצירת האימון',
      error: error.message
    });
  }
};

// ==========================================
// 2. GET /api/v1/workouts/my-workouts
// שליפת כל האימונים של המתאמנת המחוברת
// ==========================================

export const getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: workouts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch workouts',
      error: error.message
    });
  }
};


export const setCurrentWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout not found"
      });
    }

    workout.isCurrent = true;

    await workout.save();

    res.status(200).json({
      success: true,
      message: "Workout set as current successfully",
      data: workout
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteWorkout = async (req, res) => {
  try {
    // מחיקת אימון רק אם הוא שייך למשתמש המחובר
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Workout deleted successfully",
      data: workout
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete workout",
      error: error.message
    });
  }
};
