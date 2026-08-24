export function Label({ children }) {
  return (
    <label className="mb-2.5 block text-[16px] font-medium uppercase tracking-wide text-stone">
      {children}
    </label>
  );
}

export function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p className="mt-2 flex items-center gap-1.5 text-[16px] text-ink">
      <span aria-hidden>⚠</span> {children}
    </p>
  );
}

export function TextField({ label, error, ...props }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        {...props}
        className={`w-full rounded-input border bg-paper px-5 py-4 text-[19px] text-ink placeholder:text-pebble focus:outline-none focus:ring-2 focus:ring-ink/20 ${
          error ? "border-ink" : "border-ink/15"
        }`}
      />
      <ErrorText>{error}</ErrorText>
    </div>
  );
}

export function SelectField({ label, error, children, ...props }) {
  return (
    <div>
      <Label>{label}</Label>
      <select
        {...props}
        className={`w-full rounded-input border bg-paper px-5 py-4 text-[19px] text-ink focus:outline-none focus:ring-2 focus:ring-ink/20 ${
          error ? "border-ink" : "border-ink/15"
        }`}
      >
        {children}
      </select>
      <ErrorText>{error}</ErrorText>
    </div>
  );
}

export function PillToggle({ options, selected, onToggle, multi = true }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((opt) => {
        const isActive = multi ? selected.includes(opt) : selected === opt;
        return (
          <button
            type="button"
            key={opt}
            onClick={() => onToggle(opt)}
            className={`rounded-button border px-5 py-3.5 text-[17px] transition-colors ${
              isActive
                ? "border-ink bg-ink text-paper"
                : "border-ink/15 bg-paper text-ink hover:border-ink/40"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function SectionHeading({ children }) {
  return (
    <h2 className="border-b border-ink/10 pb-4 font-serif text-[30px] font-[400] text-ink">
      {children}
    </h2>
  );
}
