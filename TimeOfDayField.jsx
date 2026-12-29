import { ChevronDown } from "lucide-react";

const LABEL = "text-[0.82rem] font-medium text-muted-foreground";
const SELECT =
  "h-12 appearance-none rounded-2xl border border-border bg-card pl-4 pr-9 text-[0.95rem] font-medium tabular-nums text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30";

function split(value) {
  const [h, m] = (value || "09:00").split(":").map(Number);
  return {
    hour: h % 12 === 0 ? 12 : h % 12,
    minute: Number.isNaN(m) ? 0 : m,
    meridiem: h >= 12 ? "PM" : "AM",
  };
}

function join(hour, minute, meridiem) {
  let h = hour % 12;
  if (meridiem === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function TimeOfDayField({ value, onChange }) {
  const { hour, minute, meridiem } = split(value);

  return (
    <div>
      <p className={LABEL}>Time of Day</p>
      <div className="mt-2 flex items-center gap-2">
        <div className="relative">
          <select
            aria-label="Hour"
            value={hour}
            onChange={(event) => onChange(join(Number(event.target.value), minute, meridiem))}
            className={`${SELECT} w-[4.5rem]`}
          >
            {Array.from({ length: 12 }, (_, index) => index + 1).map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <span className="text-sm font-medium text-muted-foreground">:</span>

        <div className="relative">
          <select
            aria-label="Minute"
            value={minute}
            onChange={(event) => onChange(join(hour, Number(event.target.value), meridiem))}
            className={`${SELECT} w-[4.5rem]`}
          >
            {Array.from({ length: 60 }, (_, index) => index).map((m) => (
              <option key={m} value={m}>
                {String(m).padStart(2, "0")}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <div className="ml-auto flex items-center gap-1 rounded-full bg-secondary p-1">
          {["AM", "PM"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onChange(join(hour, minute, option))}
              className={`h-10 w-12 rounded-full text-[0.78rem] font-semibold transition-colors ${
                meridiem === option
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
