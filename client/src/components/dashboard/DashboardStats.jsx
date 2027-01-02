import MetricCard from "./MetricCard";
import { Skeleton } from "../LoadingState";

export default function DashboardStats({ metrics }) {
  if (!metrics) {
    return (
      <section
        className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
        aria-busy="true"
      >
        {[0, 1, 2].map((i) => (
          <article
            key={i}
            className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <Skeleton width="60%" height={12} />
            <Skeleton width="40%" height={28} />
            <Skeleton width="70%" height={12} />
          </article>
        ))}
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} metric={metric} />
      ))}
    </section>
  );
}
