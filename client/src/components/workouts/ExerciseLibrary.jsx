import ExerciseCard from "./ExerciseCard";
import { exercises } from "../../data/exercises";

export default function ExerciseLibrary({ category, setCategory, addExercise }) {
  return (
          <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">ספריית תרגילים</h2>
                <p className="text-body-md text-on-surface-variant" data-design-text-token="body-md">לחצי על תרגיל להוספה לבונה האימונים</p>
              </div>
            </header>
            <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="סינון לפי קבוצת שריר">
              <button type="button" className={category === "all" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("all")} aria-pressed={category === "all"}>הכל</button>
              <button type="button" className={category === "chest" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("chest")} aria-pressed={category === "chest"}>חזה</button>
              <button type="button" className={category === "back" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("back")} aria-pressed={category === "back"}>גב</button>
              <button type="button" className={category === "legs" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("legs")} aria-pressed={category === "legs"}>רגליים</button>
              <button type="button" className={category === "arms" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("arms")} aria-pressed={category === "arms"}>זרועות</button>
              <button type="button" className={category === "core" ? "filter-chip px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm" : "filter-chip px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm"} onClick={() => setCategory("core")} aria-pressed={category === "core"}>ליבה</button>
            </div>
            <div id="exercise-library-list" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {exercises.map(exercise => <ExerciseCard key={exercise.id} {...{exercise, category, addExercise}} />)}
            </div>
          </div>
  );
}
