import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import ExerciseCard from "./ExerciseCard";

const categories = [
  { value: "all", label: "הכל" },
  { value: "chest", label: "חזה", bodyPart: "Chest" },
  { value: "back", label: "גב", bodyPart: "Back" },
  { value: "legs", label: "רגליים", bodyPart: "Legs" },
  { value: "arms", label: "זרועות", bodyPart: "Arms" },
  { value: "core", label: "ליבה", bodyPart: "Core" },
];

export default function ExerciseLibrary({ category, setCategory, addExercise }) {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchExercises = async () => {
      setLoading(true);
      setError("");

      try {
        const url = new URL(`${API_URL}/api/v1/exercises`);
        url.searchParams.set("limit", "20");

        const bodyPart = categories.find((item) => item.value === category)?.bodyPart;
        if (bodyPart) {
          url.searchParams.set("bodyPart", bodyPart);
        }

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Failed to fetch exercises (${response.status})`);
        }

        const data = await response.json();

        if (!Array.isArray(data.results)) {
          throw new Error("Invalid exercises response");
        }

        if (!controller.signal.aborted) {
          setExercises(data.results);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError("לא ניתן לטעון את התרגילים. ודאי שהשרת פועל ונסי שוב.");
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchExercises();

    return () => controller.abort();
  }, [category]);

  return (
    <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">
            ספריית תרגילים
          </h2>
          <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">
            לחצי על תרגיל להוספה לבונה האימונים
          </p>
        </div>
      </header>

      <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="סינון לפי קבוצת שריר">
        {categories.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={
              category === value
                ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm"
                : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"
            }
            onClick={() => setCategory(value)}
            aria-pressed={category === value}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p role="status" className="text-body-md text-on-surface-variant">טוען תרגילים...</p>
      ) : error ? (
        <p role="alert" className="text-body-md text-on-surface-variant">{error}</p>
      ) : (
        <div id="exercise-library-list" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
          {exercises.length === 0 ? (
            <p className="text-body-md text-on-surface-variant">לא נמצאו תרגילים.</p>
          ) : (
            exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                addExercise={addExercise}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
