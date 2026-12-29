import { useState, useEffect, useCallback } from "react";
import { API_URL } from "../config";
export default function useWorkoutBuilder() {
  const [category, setCategory] = useState("all");
  const [limitAlert, setLimitAlert] = useState(false);
  const [saved, setSaved] = useState(false);
  const [builderTitle, setBuilderTitle] = useState("אימון D — כוח משולב");
  const [saveError, setSaveError] = useState("");

  const [workouts, setWorkouts] = useState([]);
  const [workoutsLoading, setWorkoutsLoading] = useState(false);
  const [selectedExercises, setSelectedExercises] = useState([]);

  // פרטי האימון שנוצר באמצעות AI
  const [workoutMeta, setWorkoutMeta] = useState(null);
  const API_BASE_URL = `${API_URL}/api/v1`;
  // שליפת האימונים של המשתמשת
  const getMyWorkouts = useCallback(async () => {
    try {
      setWorkoutsLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/workouts/my-workouts`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to fetch workouts",
        );
      }
      setWorkouts(data.data || []);
    } catch (error) {
      console.error("Failed to load workouts:", error);
    } finally {
      setWorkoutsLoading(false);
    }
  }, []);

  useEffect(() => {
    getMyWorkouts();
  }, [getMyWorkouts]);

  // הוספת תרגיל ידנית
  function addExercise(name, cat, exercise) {
    if (selectedExercises.length >= 8) {
      setLimitAlert(true);
      return;
    }

    if (selectedExercises.some((ex) => ex.id === exercise.id)) {
      return;
    }

    setLimitAlert(false);
    setSaved(false);

    setSelectedExercises((previous) => [
      ...previous,
      {
        ...exercise,
        name,
        cat,
        targetSets: exercise.targetSets ?? 3,
        targetReps: exercise.targetReps ?? 10,
        targetWeight: exercise.targetWeight ?? 0,
      },
    ]);
  }

  // טעינת אימון שהתקבל מה-AI
  const applyGeneratedWorkout = useCallback((workout) => {
    if (
      !workout ||
      typeof workout.title !== "string" ||
      !Array.isArray(workout.exercises) ||
      workout.exercises.length === 0 ||
      workout.exercises.length > 8 ||
      !workout.exercises.every((ex) => ex?.externalId && ex.name)
    ) {
      return false;
    }

    setBuilderTitle(workout.title);

    setWorkoutMeta({
      bodyPart: workout.bodyPart,
      durationMinutes: workout.durationMinutes,
      difficulty: workout.difficulty,
    });

    setSelectedExercises(
      workout.exercises.map((exercise, index) => ({
        ...exercise,
        id: exercise.externalId,
        cat: exercise.bodyPart,
        orderIndex: index,
      })),
    );

    setLimitAlert(false);
    setSaved(false);
    setSaveError("");

    return true;
  }, []);

  // שינוי סטים, חזרות או משקל
  function updateExercise(index, field, value) {
    if (!["targetSets", "targetReps", "targetWeight"].includes(field)) {
      return;
    }

    if (!Number.isFinite(value)) return;

    if (field === "targetWeight") {
      if (value < 0) return;
    } else if (!Number.isInteger(value) || value < 1) {
      return;
    }

    setSaved(false);
    setSaveError("");

    setSelectedExercises((previous) =>
      previous.map((exercise, i) =>
        i === index ? { ...exercise, [field]: value } : exercise,
      ),
    );
  }

  // הסרת תרגיל
  function removeExercise(index) {
    setLimitAlert(false);
    setSaved(false);

    setSelectedExercises((previous) =>
      previous
        .filter((_, i) => i !== index)
        .map((exercise, i) => ({
          ...exercise,
          orderIndex: i,
        })),
    );
  }

  // שמירה אמיתית ב-MongoDB

  // שמירה אמיתית ב-MongoDB
  async function saveWorkout(title = builderTitle) {
    try {
      setSaveError("");

      const token = localStorage.getItem("token");

      const workoutTitle =
        typeof title === "string" ? title.trim() : builderTitle.trim();

      // הכנת נתוני האימון
      const payload = {
        title: workoutTitle,

        exercises: selectedExercises.map((exercise, index) => ({
          externalId: String(exercise.externalId ?? exercise.id),
          name: exercise.name,
          bodyPart: exercise.bodyPart,
          equipment: exercise.equipment,
          category: exercise.category,
          difficulty: exercise.difficulty,
          primaryGroups: exercise.primaryGroups || [],

          targetSets: Number(exercise.targetSets ?? 3),
          targetReps: Number(exercise.targetReps ?? 10),
          targetWeight: Number(exercise.targetWeight ?? 0),

          orderIndex: index,
        })),

        isCurrent: false,
      };

      // שליחת הבקשה לשרת
      const response = await fetch(`${API_BASE_URL}/workouts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      // קבלת התשובה מהשרת
      const data = await response.json().catch(() => null);

      // בדיקת הצלחת השמירה
      if (!response.ok) {
        throw new Error(data?.error || data?.message || "שמירת האימון נכשלה");
      }

      // הצגת הודעת הצלחה
      setSaved(true);

      // איפוס בונה האימון
      setSelectedExercises([]);
      setBuilderTitle("");
      setLimitAlert(false);

      // רענון רשימת האימונים השמורים
      await getMyWorkouts();

      return data;
    } catch (error) {
      setSaveError(error.message);
      setSaved(false);

      console.error("Save workout error:", error);

      throw error;
    }
  }

  async function setCurrentWorkout(workoutId) {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/workouts/${workoutId}/set-current`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to set current workout");
      }

      // רענון כל האימונים לאחר העדכון
      await getMyWorkouts();

      return data;
    } catch (error) {
      console.error("Set current workout error:", error);
      throw error;
    }
  }

  async function deleteWorkout(workoutId) {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/workouts/${workoutId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "מחיקת האימון נכשלה");
      }

      // רענון רשימת האימונים לאחר המחיקה
      await getMyWorkouts();

      return data;
    } catch (error) {
      console.error("Delete workout error:", error);
      throw error;
    }
  }

  // טעינת אימון שהתקבל ממחולל ה-AI לתוך בונה האימונים
  const loadGeneratedWorkout = useCallback((generatedWorkout) => {
    if (!generatedWorkout || !Array.isArray(generatedWorkout.exercises)) {
      return;
    }

    if (generatedWorkout.exercises.length > 8) {
      setSaveError("לא ניתן להוסיף יותר מ-8 תרגילים לאימון.");
      return;
    }

    const exercises = generatedWorkout.exercises.map((exercise) => ({
      ...exercise,

      // התאמת המזהה למבנה שבו משתמש בונה האימונים
      id: String(exercise.externalId ?? exercise.id),
      externalId: String(exercise.externalId ?? exercise.id),

      name: exercise.name,
      cat: exercise.category || exercise.bodyPart || "",

      // שמירת נתוני האימון שה-AI המליץ עליהם
      targetSets: exercise.targetSets ?? 3,
      targetReps: exercise.targetReps ?? 10,
      targetWeight: exercise.targetWeight ?? 0,

      primaryGroups: exercise.primaryGroups || [],
    }));

    // העברת שם האימון והתרגילים לבונה
    setBuilderTitle(generatedWorkout.title || "אימון מומלץ");
    setSelectedExercises(exercises);

    // איפוס הודעות ומצבים קודמים
    setLimitAlert(false);
    setSaved(false);
    setSaveError("");
  }, []);
  // עדכון מספר סטים, חזרות או משקל בתרגיל מסוים
  function updateExercise(index, field, value) {
    setSelectedExercises((previous) =>
      previous.map((exercise, i) =>
        i === index
          ? {
              ...exercise,
              [field]: value === "" ? "" : Number(value),
            }
          : exercise,
      ),
    );

    setSaved(false);
  }

  return {
    category,
    setCategory,
    limitAlert,
    saved,
    selectedExercises,
    builderTitle,
    setBuilderTitle,
    saveError,
    addExercise,
    removeExercise,
    saveWorkout,
    setCurrentWorkout,
    loadGeneratedWorkout,
    // חיבור ל-AI
    applyGeneratedWorkout,
    updateExercise,
    workoutMeta,
    deleteWorkout,
    updateExercise,
    // תאימות לקומפוננטה שהכנו
    workoutTitle: builderTitle,
    setWorkoutTitle: setBuilderTitle,

    // נתוני האימונים השמורים
    workouts,
    workoutsLoading,
    getMyWorkouts,
  };
}
