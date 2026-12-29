export function DayHeading({ label, done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="px-5 pb-5 pt-2">
      <h1 className="text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[1.9rem]">
        {label}
      </h1>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="shrink-0 text-[0.78rem] font-medium tabular-nums text-muted-foreground">
          {done}/{total} goals done
        </p>
      </div>
    </div>
  );
}
