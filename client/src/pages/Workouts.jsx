import WorkoutsHeader from "../components/workouts/WorkoutsHeader";
import WorkoutPlans from "../components/workouts/WorkoutPlans";
import ExerciseLibrary from "../components/workouts/ExerciseLibrary";
import WorkoutBuilder from "../components/workouts/WorkoutBuilder";
import AppLayout from "../layouts/AppLayout";
import useWorkoutBuilder from "../hooks/useWorkoutBuilder";

export default function Workouts() {
  const { category, setCategory, limitAlert, saved, selectedExercises, addExercise, removeExercise, saveWorkout } = useWorkoutBuilder();
  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-xl">
        <WorkoutsHeader />
        <WorkoutPlans />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <ExerciseLibrary category={category} setCategory={setCategory} addExercise={addExercise} />
        <WorkoutBuilder selectedExercises={selectedExercises} limitAlert={limitAlert} saved={saved} removeExercise={removeExercise} saveWorkout={saveWorkout} />
        </section>
      </main>
    </AppLayout>
  );
}
