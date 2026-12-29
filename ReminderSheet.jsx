import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function ReminderSheet({ open, onOpenChange, settings, onSave, onSendTest, sending }) {
  const [email, setEmail] = useState("");
  const [time, setTime] = useState("07:00");
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (!open) return;
    setEmail(settings?.email || "");
    setTime(settings?.time || "07:00");
    setEnabled(settings?.enabled ?? true);
  }, [open, settings]);

  const submit = (event) => {
    event.preventDefault();
    onSave({ email: email.trim(), time, enabled });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-[22px] border-border bg-card p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold tracking-[-0.01em]">
            Email reminder
          </DialogTitle>
        </DialogHeader>

        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          A short email with the day's blocks, sent to your inbox.
        </p>

        <form onSubmit={submit} className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reminder-email" className="text-xs font-medium text-muted-foreground">
              Send to
            </Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.8}
              />
              <Input
                id="reminder-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@school.edu.ph"
                className="h-11 rounded-xl bg-background pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reminder-time" className="text-xs font-medium text-muted-foreground">
              Send at
            </Label>
            <Input
              id="reminder-time"
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="h-11 rounded-xl bg-background tabular-nums"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-3">
            <div>
              <p className="text-sm font-medium">Daily reminder</p>
              <p className="text-xs text-muted-foreground">{enabled ? "On" : "Paused"}</p>
            </div>
            <Switch checked={enabled} onCheckedChange={setEnabled} />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSendTest({ email: email.trim(), time, enabled })}
              disabled={sending || !email.trim()}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-border text-sm font-medium transition-colors hover:bg-accent disabled:opacity-40"
            >
              {sending ? "Sending…" : "Send test"}
            </button>
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Save
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
