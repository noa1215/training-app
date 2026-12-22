import ActiveWorkoutHeader from "../components/activeWorkout/ActiveWorkoutHeader";
import WorkoutFinishedBanner from "../components/activeWorkout/WorkoutFinishedBanner";
import ChestPressExercise from "../components/activeWorkout/ChestPressExercise";
import RowExercise from "../components/activeWorkout/RowExercise";
import useActiveWorkout from "../hooks/useActiveWorkout";

export default function ActiveWorkout() {
  const { formatTime, seconds, running, finished, toggleTimer, handleFinishWorkout, completedSets, toggleSet } = useActiveWorkout();
  return (
    <div className="min-h-screen flex flex-col">
        <ActiveWorkoutHeader formatTime={formatTime} seconds={seconds} running={running} finished={finished} toggleTimer={toggleTimer} handleFinishWorkout={handleFinishWorkout} />
      <main className="flex-1 max-w-4xl w-full mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
        <WorkoutFinishedBanner finished={finished} />
        <ChestPressExercise completedSets={completedSets} toggleSet={toggleSet} />
        <RowExercise completedSets={completedSets} toggleSet={toggleSet} />
      </main>
    </div>
  );
}
