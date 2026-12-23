export default function TraineeRow({ trainee, selected, selectTrainee }) {
  return (
    <tr className={selected ? "trainee-row bg-surface-container-high" : "trainee-row hover:bg-surface-container-high"}>
      <td className="px-gutter-md py-3.5">
        <span className="block font-label text-label-lg text-on-surface">{trainee.fullName}</span>
        <span className="text-label-sm text-on-surface-variant">{trainee.email}</span>
      </td>
      <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">
        {trainee.workoutPlan?.title || "לא הוגדרה תוכנית"}
      </td>
      {/* יתמלא כשיהיה WorkoutLog (SET-402 ו-403) */}
      <td className="px-gutter-md py-3.5 font-mono text-mono-metric tabular-nums text-on-surface">—</td>
      <td className="px-gutter-md py-3.5">
        <button
          type="button"
          className={selected
            ? "px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm"
            : "px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary"}
          onClick={() => selectTrainee(trainee)}
        >
          ערוך
        </button>
      </td>
    </tr>
  );
}