const OPTIONS = [
  { value: "exact", label: "At exact time" },
  { value: "before15", label: "15 mins before" },
  { value: "before60", label: "1 hour before" },
];

export function RemindChips({ value, onChange }) {
  return (
    <div>
      <p className="text-[0.82rem] font-medium text-muted-foreground">Remind Me</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`h-10 rounded-full px-4 text-[0.82rem] font-semibold transition-colors ${
              value === option.value
                ? "bg-primary text-primary-foreground"
                : "border border-border text-foreground hover:bg-accent"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
