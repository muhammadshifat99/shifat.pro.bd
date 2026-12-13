/** True figures only — no invented stats. Server-rendered final
 * values; the static runtime animates them once on view.
 * "Working since" counts DOWN from the visitor's current year
 * (device date) to 2020.
 *
 * Crawler/a11y safety: the animated numbers are decorative
 * (aria-hidden) because mid-animation they show wrong values.
 * Each stat carries its correct final value as visually-hidden
 * real text plus an aria-label, so crawlers, AI agents and
 * screen readers always read 65+ / 7+ / 2020 — never a
 * mid-count number. Human visitors see the same animation. */
const STATS = [
  {
    value: 65,
    suffix: "+",
    label: "Technologies",
    countdown: false,
    srText: "65+ Technologies",
    ariaLabel: "65 plus technologies",
  },
  {
    value: 7,
    suffix: "+",
    label: "Projects",
    countdown: false,
    srText: "7+ Projects",
    ariaLabel: "7 plus projects",
  },
  {
    value: 2020,
    suffix: "",
    label: "Working since",
    countdown: true,
    srText: "Working since 2020",
    ariaLabel: "Working since 2020",
  },
] as const;

export default function StatRow() {
  return (
    <div
      data-stat-row
      className="grid grid-cols-3 gap-3 border-t border-border/70 pt-6"
    >
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-0.5"
          role="img"
          aria-label={stat.ariaLabel}
        >
          <span className="sr-only">{stat.srText}</span>
          <span
            aria-hidden="true"
            className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl"
          >
            <span data-count={stat.value} {...(stat.countdown ? { "data-countdown": "" } : {})}>{stat.value}</span>
            {stat.suffix && <span className="text-primary">{stat.suffix}</span>}
          </span>
          <span
            aria-hidden="true"
            className="text-[11px] font-medium uppercase tracking-wider whitespace-nowrap sm:tracking-widest text-muted-foreground sm:text-xs"
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
