import { useEffect, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { TimeOfDayField } from "@/components/agenda/task-form/TimeOfDayField";
import { RemindChips } from "@/components/agenda/task-form/RemindChips";
import { NotesField } from "@/components/agenda/task-form/NotesField";
import { todayISO } from "@/lib/dates";

const LABEL = "text-[0.82rem] font-medium text-muted-foreground";
const PILL_INPUT =
  "h-12 w-full rounded-full border border-border bg-card px-4 text-[0.95rem] text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/30";
const ROW = "flex items-center justify-between rounded-full border border-border px-4 py-2.5";

export function TaskSheet({ open, onOpenChange, task, reminderEmail, onSave, onDelete }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(todayISO());
  const [remind, setRemind] = useState("exact");
  const [emailReminder, setEmailReminder] = useState(true);

  useEffect(() => {
    if (!open) return;
    setTitle(task?.title || "");
    setTime(task?.time || "");
    setNotes(task?.notes || "");
    setDate(task?.date || todayISO());
    setRemind(task?.remind || "exact");
    setEmailReminder(task?.email_reminder ?? true);
  }, [open, task]);

  const quick = !time;

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: task?.id,
      title: title.trim(),
      time: quick ? "" : time,
      notes: notes.trim(),
      date,
      remind,
      email_reminder: emailReminder,
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="mx-auto flex max-h-[92dvh] w-full max-w-lg flex-col rounded-t-[28px] border-border bg-card p-0 [&>button]:hidden"
      >
        <div className="flex items-center justify-between px-6 pb-1 pt-5">
          <SheetTitle className="text-[1.35rem] font-bold tracking-[-0.01em]">
            {task ? "Edit task" : "New task"}
          </SheetTitle>
          <SheetClose
            aria-label="Close"
            className="inline-flex size-9 items-center justify-center rounded-full border border-primary/40 text-primary transition-colors hover:bg-primary/10"
          >
            <X className="size-4" strokeWidth={2.4} />
          </SheetClose>
        </div>

        <form onSubmit={submit} className="flex-1 overflow-y-auto px-6 pb-2 pt-4">
          <label htmlFor="task-title" className={LABEL}>
            Assignment / Goal Title
          </label>
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Finish chemistry lab report"
            autoFocus
            className={`${PILL_INPUT} mt-2`}
          />

          <div className={`${ROW} mt-4`}>
            <span className="text-[0.88rem] font-medium text-foreground">
              Quick reminder · no time
            </span>
            <Switch
              checked={quick}
              onCheckedChange={(checked) => setTime(checked ? "" : time || "09:00")}
            />
          </div>

          {quick ? null : (
            <div className="mt-5">
              <TimeOfDayField value={time} onChange={setTime} />
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className={LABEL}>Date</span>
              {date === todayISO() ? (
                <span className="text-[0.82rem] font-semibold text-primary">Today</span>
              ) : null}
            </div>
            <div className="relative">
              <input
                type="date"
                aria-label="Date"
                value={date}
                onChange={(event) => setDate(event.target.value || todayISO())}
                className="h-11 w-[9.75rem] rounded-full border border-border bg-card pl-4 pr-10 text-[0.85rem] font-medium tabular-nums text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              <CalendarDays className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-foreground" />
            </div>
          </div>

          <div className="mt-5">
            <NotesField value={notes} onChange={setNotes} />
          </div>

          <div className="mt-5">
            <RemindChips value={remind} onChange={setRemind} />
          </div>

          <div className={`${ROW} mt-5`}>
            <span className="text-[0.88rem] font-medium text-foreground">Email Reminder</span>
            <Switch checked={emailReminder} onCheckedChange={setEmailReminder} />
          </div>

          <p className="mt-3 text-[0.72rem] leading-5 text-muted-foreground">
            Email reminders are sent to {reminderEmail}. Automatic sending runs when the app is
            open after your reminder time. Email sounds are controlled by your mail app and phone
            settings.
          </p>

          <div className="sticky bottom-0 -mx-6 mt-5 bg-card px-6 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3">
            <button
              type="submit"
              disabled={!title.trim()}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-[0.95rem] font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              {task ? "Save changes" : "Add task"}
            </button>

            {task ? (
              <button
                type="button"
                onClick={() => onDelete(task)}
                className="mt-1 h-10 w-full text-center text-[0.82rem] font-medium text-muted-foreground transition-colors hover:text-destructive"
              >
                Delete task
              </button>
            ) : null}
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}