
import { useState } from "react";

export default function useWorkoutBuilder() {
  const [category, setCategory] = useState("all");
  const [limitAlert, setLimitAlert] = useState(false);
  const [saved, setSaved] = useState(false);
const [builderTitle, setBuilderTitle] = useState("אימון D — כוח משולב");
const [saveError, setSaveError] = useState("");
  // מתחילים עם אימון ריק
  const [selectedExercises, setSelectedExercises] = useState([]);

  // הוספת תרגיל שנבחר מספריית התרגילים
  function addExercise(name, cat, exercise) {
    if (selectedExercises.length >= 8) {
      setLimitAlert(true);
      return;
    }

    // מניעת הוספה כפולה של אותו תרגיל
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

  // הסרת תרגיל לפי המיקום שלו במערך
  function removeExercise(index) {
    setLimitAlert(false);
    setSaved(false);

    setSelectedExercises((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }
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
    return data;

  } catch (error) {
    setSaveError(error.message);
    setSaved(false);
    console.error("Save workout error:", error);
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
  saveWorkout
};
}

