import { useEffect, useState } from "react";
import { getTrainees, updateTraineeWorkout } from "../api/trainer";
import { connectSocket, onWorkoutFinished } from "../socket";

export default function useTrainerEditor() {
  const [query, setQuery] = useState("");
  const [trainees, setTrainees] = useState([]);
  const [totalAll, setTotalAll] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selected, setSelected] = useState(null);
  const [workoutTitle, setWorkoutTitle] = useState("");
  const [workoutDescription, setWorkoutDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [notifications, setNotifications] = useState([]);

  // טעינת מתאמנות מהשרת, עם השהיה של 300ms כדי לא לשלוח בקשה על כל הקלדה
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getTrainees({ search: query.trim() });
        if (cancelled) return;
        setTrainees(res.data.trainees);
        if (!query.trim()) setTotalAll(res.total);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  // התראות בזמן אמת על סיום אימון
  useEffect(() => {
    connectSocket();
    const off = onWorkoutFinished((n) => {
      setNotifications((prev) =>
        [{ ...n, id: `${n.traineeId}-${n.finishedAt}` }, ...prev].slice(0, 5)
      );
    });
    return off;
  }, []);

  function selectTrainee(trainee) {
    setSelected(trainee);
    setWorkoutTitle(trainee.workoutPlan?.title || "");
    setWorkoutDescription(trainee.workoutPlan?.description || "");
    setSaved(false);
    setSaveError("");
  }

  function changeTitle(value) {
    setWorkoutTitle(value);
    setSaved(false);
  }

  function changeDescription(value) {
    setWorkoutDescription(value);
    setSaved(false);
  }

  async function saveTrainerChanges() {
    if (!selected) return;
    setSaving(true);
    setSaved(false);
    setSaveError("");
    try {
      const res = await updateTraineeWorkout(selected._id, {
        title: workoutTitle.trim(),
        description: workoutDescription.trim(),
      });
      const updated = res.data.trainee;

      // עדכון הטבלה והבחירה בלי לטעון הכול מחדש
      setTrainees((prev) =>
        prev.map((t) => (t._id === updated._id ? { ...t, workoutPlan: updated.workoutPlan } : t))
      );
      setSelected((prev) => ({ ...prev, workoutPlan: updated.workoutPlan }));
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function dismissNotification(id) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  return {
    query, setQuery,
    trainees, totalAll, loading, error,
    selected, selectTrainee,
    workoutTitle, changeTitle,
    workoutDescription, changeDescription,
    saving, saved, saveError, saveTrainerChanges,
    notifications, dismissNotification,
  };
}