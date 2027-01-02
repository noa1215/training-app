import TraineeRow from "./TraineeRow";
import LoadingState from "../LoadingState";

export default function TraineeTable({
  trainees,
  loading,
  error,
  selectedId,
  selectTrainee,
}) {
  return (
    <div className="lg:col-span-7 w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-md">
      <table className="w-full text-right border-collapse">
        <thead>
          <tr className="border-b border-outline-variant bg-surface-container-low">
            <th
              scope="col"
              className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant"
            >
              מתאמנת
            </th>
            <th
              scope="col"
              className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant"
            >
              אימון נוכחי
            </th>
            <th
              scope="col"
              className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant"
            >
              החודש
            </th>
            <th
              scope="col"
              className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant"
            >
              פעולה
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {loading && (
            <tr>
              <td colSpan={4}>
                <LoadingState text="טוענים את המתאמנות..." />
              </td>
            </tr>
          )}
          {!loading && error && (
            <tr>
              <td
                colSpan={4}
                className="px-gutter-md py-6 text-center text-error"
                role="alert"
              >
                {error}
              </td>
            </tr>
          )}
          {!loading && !error && trainees.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="px-gutter-md py-6 text-center text-on-surface-variant"
              >
                לא נמצאו מתאמנות.
              </td>
            </tr>
          )}
          {!loading &&
            !error &&
            trainees.map((trainee) => (
              <TraineeRow
                key={trainee._id}
                trainee={trainee}
                selected={trainee._id === selectedId}
                selectTrainee={selectTrainee}
              />
            ))}
        </tbody>
      </table>
    </div>
  );
}
