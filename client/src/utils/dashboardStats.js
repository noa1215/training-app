const DAY = 24 * 60 * 60 * 1000;
const logDate = (log) => new Date(log.endTime || log.createdAt);

const VALUE = "font-mono text-headline-md text-on-surface tabular-nums";
const VALUE_PRIMARY = "font-mono text-headline-md text-primary tabular-nums";
const NOTE = "text-label-sm text-on-surface-variant";

export function buildMetrics(logs) {
  const since = Date.now() - 30 * DAY;
  const recent = logs.filter((l) => logDate(l).getTime() >= since);
  const count = recent.length;

  const avgMinutes = count
    ? Math.round(recent.reduce((s, l) => s + (l.durationSeconds || 0), 0) / count / 60)
    : 0;

  const volume = Math.round(
    recent.reduce(
      (total, l) =>
        total +
        (l.sets || []).reduce(
          (s, set) => (set.isCompleted ? s + (set.weightUsed || 0) * (set.repsCompleted || 0) : s),
          0
        ),
      0
    )
  );

  const perWeek = (count / (30 / 7)).toFixed(1);

  return [
    {
      label: "אימונים ב-30 הימים האחרונים",
      value: String(count),
      note: count ? `${perWeek} אימונים בשבוע בממוצע` : "עדיין אין אימונים שנשמרו",
      valueClass: VALUE,
      noteClass: NOTE,
    },
    {
      label: "משך אימון ממוצע",
      value: count ? `${avgMinutes} דק'` : "—",
      note: count ? `לפי ${count} אימונים` : "אין נתונים עדיין",
      valueClass: VALUE,
      noteClass: NOTE,
    },
    {
      label: "נפח משקל מצטבר",
      value: `${volume.toLocaleString("en-US")} ק"ג`,
      note: "30 הימים האחרונים",
      valueClass: VALUE_PRIMARY,
      noteClass: NOTE,
    },
  ];
}

// מספר האימונים בכל אחד מ-5 השבועות האחרונים
export function buildWeeklySeries(logs) {
  const labels = ["לפני 4 שבועות", "לפני 3 שבועות", "לפני שבועיים", "שבוע שעבר", "השבוע"];
  const weeks = labels.length;
  const buckets = labels.map((label) => ({ label, count: 0 }));
  const now = Date.now();

  logs.forEach((log) => {
    const age = now - logDate(log).getTime();
    if (age < 0) return;
    const index = weeks - 1 - Math.floor(age / (7 * DAY));
    if (index >= 0 && index < weeks) buckets[index].count += 1;
  });

  return buckets;
}