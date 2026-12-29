export function NowMarker({ label }) {
  return (
    <div className="flex items-stretch">
      <div className="relative flex w-8 shrink-0 items-center justify-center">
        <span className="size-2.5 rounded-full bg-primary ring-4 ring-background" />
      </div>
      <div className="flex flex-1 items-center gap-2 py-0.5">
        <span className="h-px flex-1 bg-primary/60" />
        <span className="shrink-0 text-[0.72rem] font-bold text-primary">Now</span>
        <span className="shrink-0 text-[0.72rem] font-medium tabular-nums text-muted-foreground">
          · {label}
        </span>
      </div>
    </div>
  );
}
