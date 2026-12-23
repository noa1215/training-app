import TrainerHeader from "../components/trainer/TrainerHeader";
import TraineeSearch from "../components/trainer/TraineeSearch";
import TraineeTable from "../components/trainer/TraineeTable";
import WorkoutEditor from "../components/trainer/WorkoutEditor";
import WorkoutNotifications from "../components/trainer/WorkoutNotifications";
import AppLayout from "../layouts/AppLayout";
import useTrainerEditor from "../hooks/useTrainerEditor";

export default function TrainerAdmin() {
  const editor = useTrainerEditor();

  return (
    <AppLayout>
      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <TrainerHeader total={editor.totalAll} />
        <WorkoutNotifications notifications={editor.notifications} dismiss={editor.dismissNotification} />
        <TraineeSearch query={editor.query} setQuery={editor.setQuery} />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <TraineeTable
            trainees={editor.trainees}
            loading={editor.loading}
            error={editor.error}
            selectedId={editor.selected?._id}
            selectTrainee={editor.selectTrainee}
          />
          <WorkoutEditor
            trainee={editor.selected}
            workoutTitle={editor.workoutTitle}
            changeTitle={editor.changeTitle}
            workoutDescription={editor.workoutDescription}
            changeDescription={editor.changeDescription}
            saving={editor.saving}
            saved={editor.saved}
            saveError={editor.saveError}
            saveTrainerChanges={editor.saveTrainerChanges}
          />
        </section>
      </main>
    </AppLayout>
  );
}