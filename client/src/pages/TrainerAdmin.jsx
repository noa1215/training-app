import TrainerHeader from "../components/trainer/TrainerHeader";
import TraineeSearch from "../components/trainer/TraineeSearch";
import TraineeTable from "../components/trainer/TraineeTable";
import WorkoutEditor from "../components/trainer/WorkoutEditor";
import AppLayout from "../layouts/AppLayout";
import useTrainerEditor from "../hooks/useTrainerEditor";

export default function TrainerAdmin() {
  const { query, setQuery, traineeName, workoutTitle, setWorkoutTitle, saved, setSaved, selectTrainee, saveTrainerChanges } = useTrainerEditor();
  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <TrainerHeader />
        <TraineeSearch query={query} setQuery={setQuery} />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <TraineeTable query={query} selectTrainee={selectTrainee} />
        <WorkoutEditor traineeName={traineeName} workoutTitle={workoutTitle} setWorkoutTitle={setWorkoutTitle} setSaved={setSaved} saved={saved} saveTrainerChanges={saveTrainerChanges} />
        </section>
      </main>
    </AppLayout>
  );
}
