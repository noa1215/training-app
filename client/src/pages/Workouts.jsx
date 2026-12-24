
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import WorkoutsHeader from "../components/workouts/WorkoutsHeader";
import WorkoutPlans from "../components/workouts/WorkoutPlans";
import ExerciseLibrary from "../components/workouts/ExerciseLibrary";
import WorkoutBuilder from "../components/workouts/WorkoutBuilder";
import AppLayout from "../layouts/AppLayout";
import useWorkoutBuilder from "../hooks/useWorkoutBuilder";

export default function Workouts() {

  const workoutBuilder = useWorkoutBuilder();

  const location = useLocation();
  const navigate = useNavigate();

  // קבלת אימון שהגיע ממחולל ה-AI
  useEffect(() => {

    const generatedWorkout = location.state?.generatedWorkout;

    if (!generatedWorkout) return;

    // הכנסת האימון לבונה האימונים
    workoutBuilder.loadGeneratedWorkout(generatedWorkout);

    // ניקוי הנתונים מהניווט כדי שלא נטען שוב
    navigate(location.pathname, {
      replace: true,
      state: null
    });

  }, [
    location.state,
    location.pathname,
    navigate,
    workoutBuilder.loadGeneratedWorkout
  ]);

  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-xl">

        <WorkoutsHeader />

        {/* תוכניות האימון השמורות */}
        <WorkoutPlans
          workouts={workoutBuilder.workouts}
          workoutsLoading={workoutBuilder.workoutsLoading}
          onSetCurrent={workoutBuilder.setCurrentWorkout}
          onDelete={workoutBuilder.deleteWorkout}
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">

          <ExerciseLibrary
            category={workoutBuilder.category}
            setCategory={workoutBuilder.setCategory}
            addExercise={workoutBuilder.addExercise}
          />



          <WorkoutBuilder
              selectedExercises={workoutBuilder.selectedExercises}
              limitAlert={workoutBuilder.limitAlert}
              saved={workoutBuilder.saved}
              removeExercise={workoutBuilder.removeExercise}
              updateExercise={workoutBuilder.updateExercise}
              saveWorkout={workoutBuilder.saveWorkout}
              builderTitle={workoutBuilder.builderTitle}
              setBuilderTitle={workoutBuilder.setBuilderTitle}
              saveError={workoutBuilder.saveError}
            />

        </section>
      </main>
    </AppLayout>
  );
}
