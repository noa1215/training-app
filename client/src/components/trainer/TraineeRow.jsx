export default function TraineeRow({ trainee, query, selectTrainee, highlighted }) { return (
<tr className={highlighted ? "trainee-row bg-surface-container-high" : "trainee-row hover:bg-surface-container-high"} data-name={trainee.name} hidden={!trainee.search.includes(query.trim().toLowerCase())}>
                  <td className="px-gutter-md py-3.5">
                    <span className="block font-label text-label-lg text-on-surface">{trainee.name}</span>
                    <span className="text-label-sm text-on-surface-variant">{trainee.email}</span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-body-md text-on-surface-variant">{trainee.workout}</td>
                  <td className={"px-gutter-md py-3.5 font-mono text-mono-metric tabular-nums " + (highlighted ? "text-primary" : "text-on-surface")}>{trainee.count}</td>
                  <td className="px-gutter-md py-3.5">
                    <button type="button" className={highlighted ? "px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm" : "px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary"} onClick={() => selectTrainee(trainee.name, trainee.workout)}>ערוך</button>
                  </td>
                </tr>
); }