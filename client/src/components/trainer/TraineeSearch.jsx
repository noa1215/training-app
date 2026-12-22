
export default function TraineeSearch({ query, setQuery }) {
  return (
        <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col sm:flex-row gap-gutter-sm">
          <div className="relative flex-1 flex items-center">
            <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none" aria-hidden="true">search</span>
            <input type="search" placeholder="חיפוש מתאמנת לפי שם או אימייל..." className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant pr-10 pl-3.5 py-2 text-body-md focus:border-primary focus:ring-1 focus:ring-primary" onChange={(event) => setQuery(event.target.value)} value={query} />
          </div>
        </div>
  );
}
