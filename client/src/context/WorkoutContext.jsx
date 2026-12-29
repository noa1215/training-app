import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from '../config';

// כתובת הבסיס של ה-API בשרת
const API_BASE_URL = `${API_URL}/api/v1`;
// יצירת ה-Context
const WorkoutContext = createContext();

export const WorkoutProvider = ({ children }) => {
  // ==========================================
  // STATE (מצב הנתונים)
  // ==========================================
  const [exerciseLibrary, setExerciseLibrary] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [currentWorkout, setCurrentWorkoutState] = useState(null);

  // State ייעודי עבור בונה האימונים (Workout Builder)
  const [builderTitle, setBuilderTitle] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ==========================================
  // ACTIONS (פעולות וסנכרון מול השרת)
  // ==========================================

  // 1. שליפת ספריית התרגילים מהשרת
  const fetchExerciseLibrary = useCallback(async (category = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = category
        ? `${API_BASE_URL}/exercises?category=${category}`
        : `${API_BASE_URL}/exercises`;
      const response = await axios.get(url);
      setExerciseLibrary(response.data.data);//צריך לוודא שזה המבנה שהשרת מחזיר
    } catch (err) {
      setError(err.response?.data?.message || 'שגיאה בשליפת ספריית התרגילים');
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. שליפת האימונים של המתאמנת המחוברת
  const fetchMyWorkouts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/workouts/my-workouts`);
      const fetchedWorkouts = response.data.data;
      
      // איתור האימון הנוכחי הפעיל (isCurrent === true)
      const current = fetchedWorkouts.find((w) => w.isCurrent) || null;

      setWorkouts(fetchedWorkouts);
      setCurrentWorkoutState(current);
    } catch (err) {
      setError(err.response?.data?.message || 'שגיאה בשליפת האימונים שלי');
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. בונה האימונים: הוספת תרגיל (כולל אכיפת מגבלת 8 תרגילים!)
  const addExerciseToBuilder = (exercise) => {
    // אכיפת מגבלת מקסימום 8 תרגילים באימון בודד
    if (selectedExercises.length >= 8) {
      setError('לא ניתן להוסיף יותר מ-8 תרגילים באימון בודד');
      return false;
    }

    // מניעת הוספת תרגיל כפול לבונה האימונים
    const exists = selectedExercises.some((e) => e.exerciseId === exercise._id);
    if (exists) {
      setError('תרגיל זה כבר קיים באימון');
      return false;
    }

    const newExerciseItem = {
      exerciseId: exercise._id,
      name: exercise.name,
      category: exercise.category,
      requiresWeight: exercise.requiresWeight,
      targetSets: exercise.defaultSets || 3,
      targetReps: exercise.defaultReps || 10,
      targetWeight: 0,
      orderIndex: selectedExercises.length + 1
    };

    setSelectedExercises((prev) => [...prev, newExerciseItem]);
    setError(null);
    return true;
  };

  // 4. בונה האימונים: הסרת תרגיל
  const removeExerciseFromBuilder = (exerciseId) => {
    setSelectedExercises((prev) =>
      prev
        .filter((e) => e.exerciseId !== exerciseId)
        .map((item, idx) => ({ ...item, orderIndex: idx + 1 }))
    );
    setError(null);
  };

  // 5. ניקוי בונה האימונים
  const resetBuilder = () => {
    setBuilderTitle('');
    setSelectedExercises([]);
    setError(null);
  };

  // 6. שמירת אימון חדש בשרת (POST /api/v1/workouts)
  const saveWorkout = async (isCurrent = false) => {
    if (!builderTitle.trim()) {
      setError('חובה לאפיין שם לאימון');
      return false;
    }

    if (selectedExercises.length === 0) {
      setError('אימון חייב להכיל לפחות תרגיל אחד');
      return false;
    }

    setLoading(true);
    setError(null);
    try {
      const payload = {
        title: builderTitle,
        exercises: selectedExercises,
        isCurrent
      };

      await axios.post(`${API_BASE_URL}/workouts`, payload);
      
      // רענון האימונים ואיפוס הטופס
      await fetchMyWorkouts();
      resetBuilder();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'שגיאה בשמירת האימון בשרת');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // 7. הגדרת אימון כ"אימון נוכחי" (PUT /api/v1/workouts/:id/set-current)
  const setCurrentWorkout = async (workoutId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_BASE_URL}/workouts/${workoutId}/set-current`);
      const updatedWorkout = response.data.data;

      // עדכון ה-State המקומי ב-React
      setWorkouts((prevWorkouts) =>
        prevWorkouts.map((w) => ({
          ...w,
          isCurrent: w._id === workoutId
        }))
      );
      setCurrentWorkoutState(updatedWorkout);
    } catch (err) {
      setError(err.response?.data?.message || 'שגיאה בהגדרת אימון נוכחי');
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  // ערכי ה-Context שיהיו זמינים לכל הרכיבים
  const value = {
    exerciseLibrary,
    workouts,
    currentWorkout,
    builderTitle,
    selectedExercises,
    loading,
    error,
    setBuilderTitle,
    fetchExerciseLibrary,
    fetchMyWorkouts,
    addExerciseToBuilder,
    removeExerciseFromBuilder,
    resetBuilder,
    saveWorkout,
    setCurrentWorkout,
    clearError
  };

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
};

// Custom Hook לשימוש קל ומהיר בכל רכיב
export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};