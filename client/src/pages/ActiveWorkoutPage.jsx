import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Stopwatch from "../components/Stopwatch"; // TODO: adjust path to your project

const getId = (value) =>
  value && typeof value === "object" ? value._id : value;

export default function ActiveWorkoutPage() {
  const { workoutId } = useParams();
  const navigate = useNavigate();

  const [workout, setWorkout] = useState(null);
  const [sets, setSets] = useState([]);
  const [startedAt, setStartedAt] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load the workout and build one entry per planned set
  useEffect(() => {
    async function loadWorkout() {
      try {
        // TODO: confirm the real endpoint; it should populate exerciseId so we get the exercise name
        const res = await api.get(`/workouts/${workoutId}`);
        const data = res.data?.data ?? res.data; // server may wrap the result in { success, data }
        setWorkout(data);

        const ordered = [...data.exercises].sort(
          (a, b) => a.orderIndex - b.orderIndex,
        );
        const initialSets = [];

        ordered.forEach((ex) => {
          for (let i = 1; i <= ex.targetSets; i++) {
            initialSets.push({
              exerciseId: getId(ex.exerciseId),
              exerciseName: ex.exerciseId?.name ?? "תרגיל",
              setNumber: i,
              targetReps: ex.targetReps,
              weight: ex.targetWeight ? String(ex.targetWeight) : "",
              reps: "",
              completed: false,
            });
          }
        });

        setSets(initialSets);
      } catch (err) {
        setError("לא הצלחנו לטעון את האימון");
      } finally {
        setLoading(false);
      }
    }
    loadWorkout();
  }, [workoutId]);

  const updateSet = (exerciseId, setNumber, changes) => {
    setSets((prev) =>
      prev.map((s) =>
        s.exerciseId === exerciseId && s.setNumber === setNumber
          ? { ...s, ...changes }
          : s,
      ),
    );
  };

  // Group sets by exercise, keeping the original order
  const exercises = useMemo(() => {
    const groups = [];
    sets.forEach((s) => {
      let group = groups.find((g) => g.exerciseId === s.exerciseId);
      if (!group) {
        group = { exerciseId: s.exerciseId, name: s.exerciseName, sets: [] };
        groups.push(group);
      }
      group.sets.push(s);
    });
    return groups;
  }, [sets]);

  const completedCount = sets.filter((s) => s.completed).length;

  const handleFinish = async () => {
    if (!startedAt) {
      setError("יש להתחיל את שעון העצר לפני סיום האימון");
      return;
    }

    setSaving(true);
    setError("");

    const payload = {
      workoutId: workout._id,
      workoutTitle: workout.title,
      startTime: startedAt.toISOString(),
      endTime: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      sets: sets.map((s) => ({
        exerciseId: s.exerciseId,
        setNumber: s.setNumber,
        weightUsed: Number(s.weight) || 0,
        repsCompleted: parseInt(s.reps, 10) || 0,
        isCompleted: s.completed,
      })),
    };

    try {
      // Server route: /api/v1/workout-logs. If VITE_API_URL already ends with /api/v1, keep the path below as is.
      await api.post("/workout-logs", payload);
      navigate("/"); // TODO: destination after saving
    } catch (err) {
      setError(err.response?.data?.message || "השמירה נכשלה, נסי שוב");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>טוענים...</p>;
  if (!workout) return <p>{error || "האימון לא נמצא"}</p>;

  return (
    <div dir="rtl" className="active-workout">
      <h1>{workout.title}</h1>

      <Stopwatch
        onStart={() => setStartedAt((prev) => prev ?? new Date())}
        onReset={() => setStartedAt(null)}
        onTick={setElapsedSeconds}
      />

      <p>
        הושלמו {completedCount} מתוך {sets.length} סטים
      </p>

      {exercises.map((ex) => (
        <section key={ex.exerciseId}>
          <h2>{ex.name}</h2>
          {ex.sets.map((s) => (
            <div key={s.setNumber} className="set-row">
              <span>סט {s.setNumber}</span>
              <span>יעד: {s.targetReps} חזרות</span>

              <input
                type="number"
                min="0"
                placeholder="משקל (ק״ג)"
                value={s.weight}
                onChange={(e) =>
                  updateSet(ex.exerciseId, s.setNumber, {
                    weight: e.target.value,
                  })
                }
              />
              <input
                type="number"
                min="0"
                step="1"
                placeholder="חזרות"
                value={s.reps}
                onChange={(e) =>
                  updateSet(ex.exerciseId, s.setNumber, {
                    reps: e.target.value,
                  })
                }
              />
              <label>
                <input
                  type="checkbox"
                  checked={s.completed}
                  onChange={(e) =>
                    updateSet(ex.exerciseId, s.setNumber, {
                      completed: e.target.checked,
                    })
                  }
                />
                הושלם
              </label>
            </div>
          ))}
        </section>
      ))}

      {error && <p role="alert">{error}</p>}

      <button onClick={handleFinish} disabled={saving}>
        {saving ? "שומרת..." : "סיום אימון"}
      </button>
    </div>
  );
}
