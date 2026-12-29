import { Bell, BellRing, Mail, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { useNotifications } from "@/hooks/useNotifications";
import { AlertBell } from "@/components/agenda/AlertBell";

const iconButton =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent";

export function AppHeader({ onOpenReminder, isDark, onToggleTheme, alerts, onOpenTask }) {
  const { granted, request } = useNotifications();

  const enable = async () => {
    const result = await request();
    if (result === "granted") toast.success("Notifications enabled");
    else if (result === "denied") toast.error("Notifications are blocked in your browser");
    else if (result === "unsupported") toast.error("This browser can't show notifications");
  };

  return (
    <div className="flex items-center justify-between gap-2 px-5 pb-4 pt-[calc(0.9rem+env(safe-area-inset-top))]">
      <span className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary">
        Agenda
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={enable}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 text-[0.72rem] font-semibold text-primary-foreground shadow-[0_6px_18px_-8px_hsl(var(--primary)/0.8)] transition-transform active:scale-[0.98]"
        >
          {granted ? (
            <BellRing className="size-[0.95rem]" strokeWidth={2.2} />
          ) : (
            <Bell className="size-[0.95rem]" strokeWidth={2.2} />
          )}
          {granted ? "Notifications on" : "Enable Notifications"}
        </button>

        <AlertBell
          list={alerts?.list}
          unread={alerts?.unread}
          markAllRead={alerts?.markAllRead}
          onOpenTask={onOpenTask}
        />

        <button
          type="button"
          onClick={onOpenReminder}
          aria-label="Email reminder settings"
          className={iconButton}
        >
          <Mail className="size-[1.05rem]" strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className={iconButton}
        >
          {isDark ? (
            <Sun className="size-[1.05rem]" strokeWidth={2} />
          ) : (
            <Moon className="size-[1.05rem]" strokeWidth={2} />
          )}
        </button>
      </div>
    </div>
  );
}
