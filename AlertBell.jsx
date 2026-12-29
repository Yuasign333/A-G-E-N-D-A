import { useState } from "react";
import { Bell, ChevronRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { timeLabel } from "@/lib/dates";

export function AlertBell({ list = [], unread = 0, markAllRead, onOpenTask }) {
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    markAllRead?.();
  };

  const openTask = (task) => {
    setOpen(false);
    onOpenTask?.(task);
  };

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="In-app notifications"
        className="relative inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent"
      >
        <Bell className="size-[1.05rem]" strokeWidth={2} />
        {unread > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-[1.1rem] items-center justify-center rounded-full bg-primary px-1 text-[0.62rem] font-bold leading-[1.1rem] text-primary-foreground">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          className="mx-auto flex max-h-[80dvh] w-full max-w-lg flex-col rounded-t-[28px] border-border bg-card p-0"
        >
          <div className="px-6 pb-3 pt-5">
            <SheetTitle className="text-[1.35rem] font-bold tracking-[-0.01em]">
              Notifications
            </SheetTitle>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            {list.length === 0 ? (
              <p className="rounded-[18px] border border-dashed border-border px-4 py-8 text-center text-[0.85rem] text-muted-foreground">
                No reminders yet today. A task will appear here when its reminder time arrives.
              </p>
            ) : (
              <ul className="space-y-2">
                {list.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => openTask(item.task)}
                      className="flex w-full items-center gap-3 rounded-[18px] border border-border bg-card px-4 py-3 text-left transition-colors hover:bg-accent"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.95rem] font-semibold text-foreground">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-[0.73rem] font-semibold text-primary">
                          {item.time ? timeLabel(item.time) : "Quick reminder"}
                        </span>
                      </span>
                      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
