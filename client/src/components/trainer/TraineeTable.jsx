import TraineeRow from "./TraineeRow";
import { trainees } from "../../data/trainees";

export default function TraineeTable({ query, selectTrainee }) {
  return (
          <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="lg:col-span-7 w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-md">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">מתאמנת</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">אימון נוכחי</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">החודש</span>
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-sm text-on-surface-variant">
                    <span data-design-text-token="label-sm">פעולה</span>
                  </th>
                </tr>
              </thead>
              <tbody id="trainees-tbody" className="divide-y divide-outline-variant">
                {trainees.map((trainee, index) => <TraineeRow key={trainee.email} {...{trainee, query, selectTrainee}} highlighted={index === 0} />)}
              </tbody>
            </table>
          </div>
  );
}
