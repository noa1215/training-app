
import { useState, useEffect, useCallback } from "react";

export default function useWorkoutBuilder() {
  const [category, setCategory] = useState("all");
  const [limitAlert, setLimitAlert] = useState(false);
  const [saved, setSaved] = useState(false);
  const [builderTitle, setBuilderTitle] = useState("אימון D — כוח משולב");
  const [saveError, setSaveError] = useState("");

  // רשימת האימונים של המשתמש
  const [workouts, setWorkouts] = useState([]);
  const [workoutsLoading, setWorkoutsLoading] = useState(false);

  // תרגילים שנבחרו לבניית האימון
  const [selectedExercises, setSelectedExercises] = useState([]);

  // שליפת כל האימונים של המשתמש המחובר
  const getMyWorkouts = useCallback(async () => {
    try {
      setWorkoutsLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:3000/api/v1/workouts/my-workouts",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch workouts");
      }

      setWorkouts(data.data || []);

    } catch (error) {
      console.error("Failed to load workouts:", error);
    } finally {
      setWorkoutsLoading(false);
    }
  }, []);

  // טעינת האימונים אוטומטית בכניסה לעמוד
  useEffect(() => {
    getMyWorkouts();
  }, [getMyWorkouts]);

  // הוספת תרגיל שנבחר מספריית התרגילים
  function addExercise(name, cat, exercise) {
    if (selectedExercises.length >= 8) {
      setLimitAlert(true);
      return;
    }

    // מניעת הוספה כפולה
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
        cat
      }
    ]);
  }

  // הסרת תרגיל
  function removeExercise(index) {
    setLimitAlert(false);
    setSaved(false);

    setSelectedExercises((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  // שמירת תוכנית אימון חדשה
  async function saveWorkout(builderTitle) {
    try {
      setSaveError("");

      const token = localStorage.getItem("token");

      const payload = {
        title: builderTitle,

        exercises: selectedExercises.map((exercise, index) => ({
          externalId: String(exercise.id),
          name: exercise.name,
          bodyPart: exercise.bodyPart,
          equipment: exercise.equipment,
          category: exercise.category,
          difficulty: exercise.difficulty,
          primaryGroups: exercise.primaryGroups || [],
          targetSets: 3,
          targetReps: 10,
          targetWeight: 0,
          orderIndex: index
        })),

        isCurrent: false
      };

      const response = await fetch(
        "http://localhost:3000/api/v1/workouts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "שמירת האימון נכשלה");
      }

      setSaved(true);

      // רענון רשימת האימונים לאחר שמירה מוצלחת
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
      `http://localhost:3000/api/v1/workouts/${workoutId}/set-current`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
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

    // נתוני האימונים השמורים
    workouts,
    workoutsLoading,
    getMyWorkouts
  };
}
