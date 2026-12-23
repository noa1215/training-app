export default function MetricCard({ metric }) { return (<article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-1">
            <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">{metric.label}</span>
            <span className={metric.valueClass} data-design-text-token="headline-md">{metric.value}</span>
            <span className={metric.noteClass} data-design-text-token="label-sm">{metric.note}</span>
          </article>); }