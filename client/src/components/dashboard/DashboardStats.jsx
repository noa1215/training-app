import MetricCard from "./MetricCard";
import { metrics } from "../../data/dashboard";

export default function DashboardStats() {
  return (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {metrics.map(metric => <MetricCard key={metric.label} metric={metric} />)}
        </section>
  );
}
