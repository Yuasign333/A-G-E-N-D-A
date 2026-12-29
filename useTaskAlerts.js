import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { minutesNow, timeLabel, toMinutes } from "@/lib/dates";

const OFFSET = { exact: 0, before15: 15, before60: 60 };

// Alerts for tasks whose reminder moment arrives while the app is open.
export function useTaskAlerts(tasks, today, onOpenTask) {
  const [list, setList] = useState([]);
  const [unread, setUnread] = useState(0);
  const fired = useRef(new Set());
  const openRef = useRef(onOpenTask);

  useEffect(() => {
    openRef.current = onOpenTask;
  }, [onOpenTask]);

  useEffect(() => {
    const check = () => {
      const now = minutesNow();

      (tasks || []).forEach((task) => {
        if (task.date !== today || task.done) return;
        const start = toMinutes(task.time);
        if (start === null) return;

        const at = start - (OFFSET[task.remind] ?? 0);
        if (now < at || now > start + 60) return;

        const key = `${task.id}:${at}`;
        if (fired.current.has(key)) return;
        fired.current.add(key);

        setList((current) => [
          { id: key, title: task.title, time: task.time, task },
          ...current,
        ]);
        setUnread((count) => count + 1);

        toast(task.title, {
          description: `Agenda · ${timeLabel(task.time)}`,
          action: { label: "Open", onClick: () => openRef.current?.(task) },
        });

        // Desktop browsers show a system notification; phones refuse this
        // constructor, so it is optional and must never break the page.
        try {
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification(task.title, { body: `Agenda · ${timeLabel(task.time)}` });
          }
        } catch {
          // In-app popup and the bell list already cover it.
        }
      });
    };

    check();
    const timer = setInterval(check, 30000);
    return () => clearInterval(timer);
  }, [tasks, today]);

  return { list, unread, markAllRead: () => setUnread(0) };
}
