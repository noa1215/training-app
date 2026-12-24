
// Controller לניהול תוכניות האימון של המשתמשת.

import Workout from '../models/Workout.js';

// קבלת מזהה המשתמש המחובר
const getUserId = (req) => req.user?._id || req.user?.id;


// ==========================================
// 1. POST /api/v1/workouts
// יצירת אימון חדש
// ==========================================

export const createWorkout = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { title, exercises, isCurrent } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'המשתמש אינו מחובר'
      });
    }

    if (!Array.isArray(exercises) || exercises.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'חובה לספק לפחות תרגיל אחד'
      });
    }

    if (exercises.length > 8) {
      return res.status(400).json({
        success: false,
        message: 'אימון אינו יכול להכיל יותר מ-8 תרגילים'
      });
    }

    // יצירת שם אוטומטי אם לא הוזן שם
    let finalTitle = typeof title === 'string' ? title.trim() : '';

    if (!finalTitle) {
      const existingTitles = await Workout.distinct('title', { userId });

      const numbers = existingTitles
        .map(name => name.match(/^אימון\s+(\d+)$/))
        .filter(Boolean)
        .map(match => Number(match[1]));

      let nextNumber = Math.max(0, ...numbers) + 1;

      while (existingTitles.includes(`אימון ${nextNumber}`)) {
        nextNumber++;
      }

      finalTitle = `אימון ${nextNumber}`;
    }

    // שמירת פרטי התרגילים בתוך האימון
    const mappedExercises = exercises.map((exercise, index) => ({
      externalId: String(
        exercise.externalId ?? exercise.id ?? ''
      ).trim(),

      name: String(exercise.name ?? '').trim(),

      bodyPart: exercise.bodyPart,
      equipment: exercise.equipment,
      category: exercise.category,
      difficulty: exercise.difficulty,

      primaryGroups: Array.isArray(exercise.primaryGroups)
        ? exercise.primaryGroups
        : [],

      targetSets: Number(exercise.targetSets ?? 3),
      targetReps: Number(exercise.targetReps ?? 10),
      targetWeight: Number(exercise.targetWeight ?? 0),

      orderIndex: index
    }));

    // בדיקת מזהים ושמות
    const invalidExercise = mappedExercises.some(
      exercise => !exercise.externalId || !exercise.name
    );

    if (invalidExercise) {
      return res.status(400).json({
        success: false,
        message: 'חסר מזהה או שם של אחד התרגילים'
      });
    }

    const workout = new Workout({
      userId,
      createdBy: userId,
      title: finalTitle,
      exercises: mappedExercises,
      isCurrent: Boolean(isCurrent)
    });

    await workout.save();

    return res.status(201).json({
      success: true,
      message: 'האימון נוצר בהצלחה',
      data: workout
    });

  } catch (error) {
    console.error('Create workout error:', error);

    return res.status(
      error.name === 'ValidationError' ? 400 : 500
    ).json({
      success: false,
      message: 'שגיאה בעת יצירת האימון',
      error: error.message
    });
  }
};


// ==========================================
// 2. GET /api/v1/workouts/my-workouts
// שליפת כל האימונים של המשתמש המחובר
// ==========================================

export const getMyWorkouts = async (req, res) => {
  try {
    const userId = getUserId(req);

    const workouts = await Workout.find({
      userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: workouts
    });

  } catch (error) {
    console.error('Get workouts error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch workouts',
      error: error.message
    });
  }
};


// ==========================================
// 3. GET /api/v1/workouts/:id
// שליפת אימון לפי מזהה
// ==========================================

export const getWorkoutById = async (req, res) => {
  try {
    const userId = getUserId(req);

    const workout = await Workout.findOne({
      _id: req.params.id,
      userId
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'האימון לא נמצא או שאינך מורשית לצפות בו'
      });
    }

    return res.status(200).json({
      success: true,
      data: workout
    });

  } catch (error) {
    console.error('Get workout error:', error);

    return res.status(
      error.name === 'CastError' ? 400 : 500
    ).json({
      success: false,
      message: 'שגיאה בעת שליפת האימון',
      error: error.message
    });
  }
};


// ==========================================
// 4. PUT /api/v1/workouts/:id/set-current
// הגדרת אימון כאימון הנוכחי
// ==========================================

export const setCurrentWorkout = async (req, res) => {
  try {
    const userId = getUserId(req);

    const workout = await Workout.findOne({
      _id: req.params.id,
      userId
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'Workout not found'
      });
    }

    workout.isCurrent = true;

    await workout.save();

    return res.status(200).json({
      success: true,
      message: 'Workout set as current successfully',
      data: workout
    });

  } catch (error) {
    console.error('Set current workout error:', error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 5. DELETE /api/v1/workouts/:id
// מחיקת אימון
// ==========================================

export const deleteWorkout = async (req, res) => {
  try {
    const userId = getUserId(req);

    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      userId
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'Workout not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Workout deleted successfully',
      data: workout
    });

  } catch (error) {
    console.error('Delete workout error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to delete workout',
      error: error.message
    });
  }
};
