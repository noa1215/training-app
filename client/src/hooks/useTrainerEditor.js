import { useState } from "react";
export default function useTrainerEditor() {
  const [query, setQuery] = useState("");
  const [traineeName, setTraineeName] = useState("נועה כהן");
  const [workoutTitle, setWorkoutTitle] = useState("אימון A — פלג גוף עליון");
  const [saved, setSaved] = useState(false);
  function selectTrainee(name, workout) {
    setTraineeName(name); setWorkoutTitle(workout); setSaved(false);
  }
  function saveTrainerChanges() { setSaved(true); }

  return { query, setQuery, traineeName, workoutTitle, setWorkoutTitle, saved, setSaved, selectTrainee, saveTrainerChanges };
}
