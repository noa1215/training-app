// התפקיד שלו הוא לשלוף את כל התרגילים שקיימים בספרייה ולהחזיר אותם ל-Frontend,
//  עם אפשרות לסנן לפי קטגוריה.
import Workout from '../models/Workout.js';
import Exercise from '../models/Exercise.js';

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

    const mappedExercises = await Promise.all(
      exercises.map(async (exercise, index) => {
        const externalId = String(exercise.externalId || exercise.id || '').trim();

        if (!externalId) {
          throw new Error('חסר מזהה תרגיל');
        }

        const exerciseDocument = await Exercise.findOneAndUpdate(
          { externalId },
          {
            $set: {
              externalId,
              name: exercise.name,
              bodyPart: exercise.bodyPart,
              equipment: exercise.equipment,
              category: exercise.category,
              difficulty: exercise.difficulty,
              primaryGroups: exercise.primaryGroups || [],
            },
          },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        return {
          exerciseId: exerciseDocument._id,
          targetSets: exercise.targetSets ?? 3,
          targetReps: exercise.targetReps ?? 10,
          targetWeight: exercise.targetWeight ?? 0,
          orderIndex: exercise.orderIndex ?? index,
        };
      })
    );

    // יצירת מופע האימון - userId נלקח באופן מאובטח מהטוקן המאומת (req.user.id)
    const workout = new Workout({
      userId: req.user.id,
      createdBy: req.user.id,
      title,
      exercises: mappedExercises,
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
    // שליפת כל האימונים של המשתמשת + populate לפרטי התרגיל בספרייה
    const workouts = await Workout.find({ userId: req.user.id })
      .populate('exercises.exerciseId', 'name category requiresWeight defaultSets defaultReps')
      .sort({ isCurrent: -1, createdAt: -1 }); // אימון נוכחי יופיע ראשון

    res.status(200).json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'שגיאת שרת בעת שליפת האימונים',
      error: error.message
    });
  }
};

// ==========================================
// 3. GET /api/v1/workouts/:id
// שליפת אימון לפי מזהה למתאמנת המחוברת
// ==========================================
export const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      userId: req.user.id,
    }).populate(
      'exercises.exerciseId',
      'name bodyPart equipment category difficulty primaryGroups'
    );

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'האימון לא נמצא או שאינך מורשית לצפות בו',
      });
    }

    return res.status(200).json({
      success: true,
      data: workout,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'מזהה האימון אינו תקין',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'שגיאת שרת בעת שליפת האימון',
    });
  }
};

// ==========================================
// 4. PUT /api/v1/workouts/:id/set-current
// הגדרת אימון מסוים כאימון הנוכחי הפעיל
// ==========================================
 export const setCurrentWorkout = async (req, res) => {
  try {
    const workoutId = req.params.id;

    // מציאת האימון ואימות ששייך למתאמנת המחוברת
    const workout = await Workout.findOne({ _id: workoutId, userId: req.user.id });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'האימון לא נמצא או שאינך מורשת לעדכן אותו'
      });
    }

    // הגדרה כאימון נוכחי
    workout.isCurrent = true;

    // השמירה תפעיל את ה-pre-save hook שאיפס אוטומטית ל-false את שאר האימונים של אותה משתמשת!
    await workout.save();

    res.status(200).json({
      success: true,
      message: 'האימון הוגדר כאימון הנוכחי בהצלחה',
      data: workout
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'שגיאת שרת בעת עדכון האימון הנוכחי',
      error: error.message
    });
  }
};