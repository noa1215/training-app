import { useState } from "react";
export default function useWorkoutBuilder() {
  const [category, setCategory] = useState("all");
  const [limitAlert, setLimitAlert] = useState(false);
  const [saved, setSaved] = useState(false);
  const [selectedExercises, setSelectedExercises] = useState([
    { name: 'לחיצת חזה כנגד מוט', cat: 'חזה' },
    { name: 'פולי עליון אחיזה רחבה', cat: 'גב' },
    { name: 'סקוואט כנגד מוט', cat: 'רגליים' },
    { name: 'לחיצת כתפיים דאמבלים', cat: 'כתפיים' },
    { name: 'כפיפת מרפקים דאמבלים', cat: 'זרועות' },
    { name: 'פשיטת מרפקים כבל', cat: 'זרועות' },
    { name: 'פלאנק סטטי', cat: 'ליבה' }
  ]);
  function addExercise(name, cat) {
    if (selectedExercises.length >= 8) { setLimitAlert(true); return; }
    setLimitAlert(false); setSaved(false);
    setSelectedExercises(previous => [...previous, { name, cat }]);
  }
  function removeExercise(index) {
    setLimitAlert(false); setSaved(false);
    setSelectedExercises(previous => previous.filter((_, i) => i !== index));
  }
  function saveWorkout() { setSaved(true); }

  return { category, setCategory, limitAlert, saved, selectedExercises, addExercise, removeExercise, saveWorkout };
}
