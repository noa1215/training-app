import { useState, useRef, useEffect } from "react";
import { API_URL } from "../../config";

const bodyParts = [
  { value: "Legs", label: "רגליים וישבן" },
  { value: "Back", label: "גב" },
  { value: "Chest", label: "חזה" },
  { value: "Shoulders", label: "כתפיים" },
  { value: "Arms", label: "זרועות" },
  { value: "Core", label: "ליבה" }
];

const difficulties = [
  { value: "Beginner", label: "מתחילה" },
  { value: "Intermediate", label: "בינונית" },
  { value: "Advanced", label: "מתקדמת" }
];

function ExerciseImage({ exercise }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="ai-exercise-image">

      {failed ? (
        <span className="material-symbols-outlined">
          fitness_center
        </span>
      ) : (
        <img
          src={`${API_URL}/api/v1/exercises/${encodeURIComponent(exercise.externalId)}/heatmap`}
          alt={exercise.name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}

    </div>
  );
}

export default function AIWorkoutGenerator({
  onGenerated,
  hasDraft = false
}) {

  const [bodyPart, setBodyPart] = useState("Legs");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [difficulty, setDifficulty] = useState("Beginner");

  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const controllerRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  const generateWorkout = async () => {

    if (loading) return;

    setLoading(true);
    setError("");

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/v1/exercises/generate`,
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {})
          },
          body: JSON.stringify({
            bodyPart,
            durationMinutes,
            difficulty
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || `Server error: ${response.status}`
        );
      }

      if (
        typeof data?.title !== "string" ||
        !Array.isArray(data?.exercises) ||
        data.exercises.length === 0 ||
        data.exercises.length > 8 ||
        !data.exercises.every(
          exercise => exercise?.externalId && exercise.name
        )
      ) {
        throw new Error("התקבל אימון לא תקין");
      }

      setWorkout(data);

    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
        setError(error.message);
      }

    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const difficultyLabel = difficulties.find(
    item => item.value === (workout?.difficulty ?? difficulty)
  )?.label;

  // מסך טעינה
  if (loading) {
    return (
      <div className="ai-loading">

        <div className="ai-spinner" />

        <h2>בונים את האימון שלך</h2>

        <p>בוחרים את התרגילים המתאימים עבורך...</p>

      </div>
    );
  }

  // מסך התוצאות
  if (workout) {
    return (
      <div className="ai-result">

        <div className="ai-result-header">

          <button
            type="button"
            className="ai-back"
            onClick={() => {
              setWorkout(null);
              setError("");
            }}
          >
            <span className="material-symbols-outlined">
              arrow_forward
            </span>
            שינוי העדפות
          </button>

          <h2>{workout.title}</h2>

          <div className="ai-stats">

            <div className="ai-stat">
              <span className="material-symbols-outlined">
                schedule
              </span>
              <strong>
                {workout.durationMinutes ?? durationMinutes}
              </strong>
              <small>דקות (יעד)</small>
            </div>

            <div className="ai-stat">
              <span className="material-symbols-outlined">
                fitness_center
              </span>
              <strong>{workout.exercises.length}</strong>
              <small>תרגילים</small>
            </div>

            <div className="ai-stat">
              <span className="material-symbols-outlined">
                monitoring
              </span>
              <strong>{difficultyLabel}</strong>
              <small>רמת קושי</small>
            </div>

          </div>

        </div>

        {/* רק הרשימה נגללת */}
        <div className="ai-exercise-list">

          {workout.exercises.map((exercise) => (
            <article
              className="ai-exercise-card"
              key={exercise.externalId}
            >

              <ExerciseImage exercise={exercise} />

              <div className="ai-exercise-details">

                <h3 dir="auto">{exercise.name}</h3>

                <p className="ai-muscles">
                  {exercise.primaryGroups?.join(", ")}
                </p>

                <p className="ai-equipment">
                  {exercise.equipment}
                </p>

                <div className="ai-exercise-tags">
                  <span>{exercise.targetSets} סטים</span>
                  <span>{exercise.targetReps} חזרות</span>
                </div>

              </div>

            </article>
          ))}

        </div>

        {/* כפתור קבוע בתחתית */}
        <footer className="ai-result-footer">

          
          <button
            type="button"
            className="ai-primary-button"
            disabled={typeof onGenerated !== "function"}
            onClick={() => onGenerated(workout)}
          >
            <span className="material-symbols-outlined">
              playlist_add_check
            </span>
            העבר לבונה האימונים
          </button>

        </footer>

      </div>
    );
  }

  // מסך בחירת האימון
  return (
    <div className="ai-setup">

      <div className="ai-setup-header">

        <div className="ai-logo">
          <span className="material-symbols-outlined">
            auto_awesome
          </span>
        </div>

        <h2>בונה האימונים החכם</h2>

        <p>התאימי את האימון למטרות שלך</p>

      </div>

      <div className="ai-fields">

        <label>
          <span>אזור מיקוד</span>

          <select
            value={bodyPart}
            onChange={event => setBodyPart(event.target.value)}
          >
            {bodyParts.map(item => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

        </label>

        <label>
          <span>משך האימון</span>

          <select
            value={durationMinutes}
            onChange={event =>
              setDurationMinutes(Number(event.target.value))
            }
          >
            {[15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map(
              minutes => (
                <option key={minutes} value={minutes}>
                  {minutes} דקות
                </option>
              )
            )}
          </select>

        </label>

        <label>
          <span>רמת קושי</span>

          <select
            value={difficulty}
            onChange={event => setDifficulty(event.target.value)}
          >
            {difficulties.map(item => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

        </label>

      </div>

      {error && (
        <p className="ai-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        className="ai-primary-button"
        onClick={generateWorkout}
      >
        <span className="material-symbols-outlined">
          auto_awesome
        </span>
        יצירת אימון מומלץ
      </button>

    </div>
  );
}