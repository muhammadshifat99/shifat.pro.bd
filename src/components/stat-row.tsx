/** True figures only — no invented stats. Server-rendered final
 * values; the static runtime animates them once on view.
 * "Working since" counts DOWN from the visitor's current year
 * (device date) to 2020. */
const STATS = [
  { value: 65, suffix: "+", label: "Technologies", countdown: false },
  { value: 7, suffix: "+", label: "Projects", countdown: false },
  { value: 2020, suffix: "", label: "Working since", countdown: true },
] as const;

export default function StatRow() {
  return (
    <div
      data-stat-row
      className="grid grid-cols-3 gap-3 border-t border-border/70 pt-6"
      aria-label="65 plus technologies, 7 plus projects, working since 2020"
    >
      {STATS.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-0.5">
          <span className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
            <span data-count={stat.value} {...(stat.countdown ? { "data-countdown": "" } : {})}>{stat.value}</span>
            {stat.suffix && <span className="text-primary">{stat.suffix}</span>}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider whitespace-nowrap sm:tracking-widest text-muted-foreground sm:text-xs">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
