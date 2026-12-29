import { minutesNow, nowTimeLabel, toMinutes } from "@/lib/dates";
import { NowMarker } from "@/components/agenda/NowMarker";
import { TaskRow } from "@/components/agenda/TaskRow";

export function Timeline({ tasks, onToggle, onOpen, showNow = true }) {
  const nowMin = showNow ? minutesNow() : null;
  const hasTimed = showNow && tasks.some((task) => toMinutes(task.time) !== null);

  const rows = [];
  let placed = false;
  tasks.forEach((task) => {
    const mins = toMinutes(task.time);
    if (!placed && hasTimed && mins !== null && mins > nowMin) {
      rows.push("now");
      placed = true;
    }
    rows.push(task);
  });
  if (showNow && !placed && hasTimed) rows.push("now");

  return (
    <div className="relative">
      <span aria-hidden className="absolute bottom-8 left-4 top-3 w-px bg-border" />
      <div className="space-y-3">
        {rows.map((row) =>
          row === "now" ? (
            <NowMarker key="now" label={nowTimeLabel()} />
          ) : (
            <TaskRow
              key={row.id}
              task={row}
              nowMin={nowMin}
              onToggle={onToggle}
              onOpen={onOpen}
            />
          )
        )}
      </div>
    </div>
  );
}
