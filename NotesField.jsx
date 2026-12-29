import { useEffect, useRef, useState } from "react";
import { Bold, Italic, Underline, Undo2, Redo2 } from "lucide-react";

const TOOLS = [
  { marker: "**", label: "Bold", Icon: Bold },
  { marker: "*", label: "Italic", Icon: Italic },
  { marker: "__", label: "Underline", Icon: Underline },
];

const BUTTON =
  "inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent disabled:opacity-35 disabled:hover:bg-transparent";

export function NotesField({ value, onChange }) {
  const ref = useRef(null);
  const lastEdit = useRef(0);
  const selfEdit = useRef(false);
  const [history, setHistory] = useState([value]);
  const [at, setAt] = useState(0);

  // A different task opens: start a fresh history.
  useEffect(() => {
    if (selfEdit.current) {
      selfEdit.current = false;
      return;
    }
    if (value !== history[at]) {
      setHistory([value]);
      setAt(0);
    }
  }, [value]);

  const apply = (next, coalesce = false) => {
    selfEdit.current = true;
    const now = Date.now();
    const merge = coalesce && at === history.length - 1 && now - lastEdit.current < 700;
    const list = merge
      ? [...history.slice(0, at), next]
      : [...history.slice(0, at + 1), next].slice(-100);
    lastEdit.current = now;
    setHistory(list);
    setAt(list.length - 1);
    onChange(next);
  };

  const move = (delta) => {
    const target = at + delta;
    if (target < 0 || target > history.length - 1) return;
    selfEdit.current = true;
    setAt(target);
    onChange(history[target]);
    requestAnimationFrame(() => {
      const field = ref.current;
      if (!field) return;
      field.focus();
      field.setSelectionRange(history[target].length, history[target].length);
    });
  };

  const addBullet = () => {
    apply(value ? `${value.replace(/\s+$/, "")}\n· ` : "· ");
    requestAnimationFrame(() => {
      const field = ref.current;
      if (!field) return;
      field.focus();
      field.setSelectionRange(field.value.length, field.value.length);
    });
  };

  const wrap = (marker) => {
    const field = ref.current;
    if (!field) return;
    const start = field.selectionStart ?? value.length;
    const end = field.selectionEnd ?? value.length;
    const selected = value.slice(start, end);
    const next = `${value.slice(0, start)}${marker}${selected}${marker}${value.slice(end)}`;
    apply(next);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(start + marker.length, end + marker.length);
    });
  };

  return (
    <div>
      <p className="text-[0.82rem] font-medium text-muted-foreground">
        Notes <span className="font-normal">(optional)</span>
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={addBullet}
          className="inline-flex h-9 items-center rounded-full border border-border px-3.5 text-[0.8rem] font-medium text-foreground transition-colors hover:bg-accent"
        >
          Add bullet
        </button>

        <div className="flex items-center gap-1">
          {TOOLS.map(({ marker, label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => wrap(marker)}
              className={BUTTON}
            >
              <Icon className="size-4" strokeWidth={2.2} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Undo"
            disabled={at === 0}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => move(-1)}
            className={BUTTON}
          >
            <Undo2 className="size-4" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            aria-label="Redo"
            disabled={at >= history.length - 1}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => move(1)}
            className={BUTTON}
          >
            <Redo2 className="size-4" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <textarea
        ref={ref}
        value={value}
        onChange={(event) => apply(event.target.value, true)}
        rows={5}
        placeholder={"Anything to remember\n· Add a bullet\n\nLeave space between ideas"}
        className="mt-3 w-full resize-none rounded-[18px] border border-border bg-card px-4 py-3 text-[0.95rem] leading-6 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}