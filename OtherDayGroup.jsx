import { shortDayLabel } from "@/lib/dates";
import { Timeline } from "@/components/agenda/Timeline";

export function OtherDayGroup({ date, tasks, onToggle, onOpen }) {
  return (
    <section className="mt-8">
      <p className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        {shortDayLabel(date)}
      </p>
      <Timeline tasks={tasks} showNow={false} onToggle={onToggle} onOpen={onOpen} />
    </section>
  );
}
