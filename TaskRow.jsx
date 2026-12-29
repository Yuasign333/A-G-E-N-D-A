import { Check, Mail } from "lucide-react";
import { timeLabel, toMinutes } from "@/lib/dates";
import { FormattedNotes } from "@/components/agenda/FormattedNotes";

const BADGE = {
  late: "bg-[#fdeceb] text-[#c0392b] dark:bg-[#3a1c1c] dark:text-[#f08d84]",
  soon: "bg-[#e8f0fe] text-[#1c6ef2] dark:bg-[#14243f] dark:text-[#7aa9ff]",
};

export function TaskRow({ task, nowMin, onToggle, onOpen }) {
  const mins = toMinutes(task.time);
  const diff = mins === null || nowMin === null ? null : mins - nowMin;
  const late = !task.done && diff !== null && diff < 0;
  const soon = !task.done && diff !== null && diff >= 0 && diff <= 60;

  const meta = mins === null ? "Quick reminder" : timeLabel(task.time);

  return (
    <div className="flex items-stretch">
      <div className="relative flex w-8 shrink-0 items-center justify-center">
        <span
          className={`size-2.5 rounded-full ring-4 ring-background ${
            late ? "bg-[#e2483d]" : "bg-[#c6c6cc] dark:bg-[#4b4b52]"
          }`}
        />
      </div>

      <div className="flex flex-1 items-center gap-3.5 rounded-[20px] border border-border bg-card px-4 py-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none">
        <button
          type="button"
          onClick={() => onToggle(task)}
          aria-label={task.done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
          className={`flex size-[1.35rem] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-all active:scale-90 ${
            task.done
              ? "border-primary bg-primary text-primary-foreground"
              : "border-[#c6c6cc] bg-transparent text-transparent dark:border-[#4b4b52]"
          }`}
        >
          <Check className="size-3.5" strokeWidth={3.2} />
        </button>

        <button type="button" onClick={() => onOpen(task)} className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1.5 text-[0.73rem] font-semibold text-primary">
            <span className="truncate">{meta}</span>
            <Mail className="size-3.5 shrink-0" strokeWidth={2} />
          </div>

          <p
            className={`mt-1 text-[1.02rem] font-bold leading-[1.35] tracking-[-0.01em] ${
              task.done ? "text-muted-foreground line-through" : "text-foreground"
            }`}
          >
            {task.title}
          </p>

          {task.notes ? (
            <FormattedNotes
              text={task.notes}
              className="mt-1 text-[0.82rem] leading-5 text-muted-foreground"
            />
          ) : null}

          {late || soon ? (
            <span
              className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[0.72rem] font-semibold ${
                late ? BADGE.late : BADGE.soon
              }`}
            >
              {late ? "Overdue" : diff === 0 ? "now" : `in ${diff}m`}
            </span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
