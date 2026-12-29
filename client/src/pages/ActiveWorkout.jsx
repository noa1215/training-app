
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

import Stopwatch from "../components/Stopwatch";
import ActiveWorkoutHeader from "../components/activeWorkout/ActiveWorkoutHeader";
import WorkoutFinishedBanner from "../components/activeWorkout/WorkoutFinishedBanner";
import ChestPressExercise from "../components/activeWorkout/ChestPressExercise";

const getWorkoutExerciseId = (exercise) => {
  const id = exercise?._id ?? exercise?.exerciseId;
  return typeof id === "object" ? id?._id : id;
};

export default function ActiveWorkout() {
  const { workoutId } = useParams();
  const navigate = useNavigate();

  const [workout, setWorkout] = useState(null);
  const [sets, setSets] = useState([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!running || finished || saved) return;

    const interval = setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running, finished, saved]);

  useEffect(() => {
    async function loadWorkout() {
      try {
        const response = await api.get(`/workouts/${workoutId}`);
        const data = response.data?.data ?? response.data;

        setWorkout(data);

        const orderedExercises = [...(data.exercises || [])].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );

        const initialSets = [];

        orderedExercises.forEach((exercise) => {
          for (let i = 1; i <= exercise.targetSets; i++) {
            initialSets.push({
              exerciseId: getWorkoutExerciseId(exercise),
              externalId: exercise.externalId || exercise.exerciseId?.externalId || "",
              exerciseName:
                exercise.exerciseId?.name || exercise.name || "תרגיל",
              muscleGroup: exercise.muscleGroup || exercise.bodyPart || "",
              targetSets: exercise.targetSets,
              targetReps: exercise.targetReps,
              setNumber: i,
              weight: String(exercise.targetWeight ?? ""),
              reps: String(exercise.targetReps ?? ""),
              completed: false,
            });
          }
        });

        setSets(initialSets);
      } catch {
        setError("לא הצלחנו לטעון את האימון");
      } finally {
        setLoading(false);
      }
    }

    if (workoutId) {
      loadWorkout();
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setLoading(false);
      setError("לא התקבל מזהה אימון");
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [workoutId]);

  const formatTime = (value) => {
    const minutes = Math.floor(value / 60);
    const remainingSeconds = value % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const handleStart = () => {
    if (finished || saved) return;

    setStartedAt((prev) => prev ?? new Date());
    setRunning(true);
  };

  const handleStop = () => {
    setRunning(false);
  };

  const handleReset = () => {
    if (finished || saved) return;

    setStartedAt(null);
    setElapsedSeconds(0);
    setRunning(false);
  };

  const updateSet = (exerciseId, setNumber, changes) => {
    setSets((prev) =>
      prev.map((set) =>
        set.exerciseId === exerciseId && set.setNumber === setNumber
          ? { ...set, ...changes }
          : set
      )
    );
  };

  const exercises = useMemo(() => {
    const groups = [];

    sets.forEach((set) => {
      let group = groups.find(
        (item) => item.exerciseId === set.exerciseId
      );

      if (!group) {
        group = {
          exerciseId: set.exerciseId,
          externalId: set.externalId,
          name: set.exerciseName,
          muscleGroup: set.muscleGroup,
          targetSets: set.targetSets,
          targetReps: set.targetReps,
          sets: [],
        };

        groups.push(group);
      }

      group.sets.push(set);
    });

    return groups;
  }, [sets]);

  const completedCount = sets.filter((set) => set.completed).length;

  const handleFinishWorkout = async () => {
    if (!startedAt) {
      setError("יש להתחיל את האימון לפני שמסיימים אותו");
      return;
    }

    if (saving || saved) return;

    setSaving(true);
    setError("");
    setRunning(false);

    const payload = {
      workoutId: workout._id,
      workoutTitle: workout.title,
      startTime: startedAt.toISOString(),
      endTime: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      sets: sets.map((set) => ({
        exerciseId: set.exerciseId,
        setNumber: set.setNumber,
        weightUsed: Number(set.weight) || 0,
        repsCompleted: Number.parseInt(set.reps, 10) || 0,
        isCompleted: set.completed,
      })),
    };

    try {
      await api.post("/workout-logs", payload);
      setSaved(true);
      setFinished(true);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "שמירת האימון נכשלה. נסי שוב."
      );
      setRunning(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p dir="rtl">טוענים את האימון...</p>;

  if (!workout) {
    return <p dir="rtl">{error || "האימון לא נמצא"}</p>;
  }

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <ActiveWorkoutHeader
        workoutTitle={workout.title}
        formatTime={formatTime}
        seconds={elapsedSeconds}
        running={running}
        finished={finished}
        toggleTimer={running ? handleStop : handleStart}
        handleFinishWorkout={handleFinishWorkout}
        saving={saving}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
        <Stopwatch
          seconds={elapsedSeconds}
          running={running}
          onToggle={running ? handleStop : handleStart}
          onReset={handleReset}
        />

        <WorkoutFinishedBanner finished={saved} />

        <p className="text-label-sm text-on-surface-variant">
          הושלמו {completedCount} מתוך {sets.length} סטים
        </p>

        {exercises.map((exercise, index) => (
          <ChestPressExercise
            key={exercise.exerciseId}
            exercise={exercise}
            exerciseNumber={index + 1}
            totalExercises={exercises.length}
            onUpdateSet={updateSet}
          />
        ))}

        {error && (
          <p role="alert" className="text-error">
            {error}
          </p>
        )}

        {saving && <p>האימון נשמר...</p>}
      </main>
    </div>
  );
}
