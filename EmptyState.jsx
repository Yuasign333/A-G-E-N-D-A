import { Plus } from "lucide-react";

export function EmptyState({ onAdd }) {
  return (
    <div className="rounded-[20px] border border-dashed border-border bg-card px-6 py-12 text-center">
      <p className="text-[1.05rem] font-bold tracking-[-0.01em] text-foreground">
        Nothing on the timeline yet
      </p>
      <p className="mx-auto mt-1.5 max-w-[15rem] text-[0.85rem] leading-6 text-muted-foreground">
        Add the first goal of your day and it shows up here with its time.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[0.8rem] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Plus className="size-4" strokeWidth={2.6} />
        Add a task
      </button>
    </div>
  );
}
