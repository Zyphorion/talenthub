import { TextField, SectionHeading, PillToggle, ErrorText } from "./FormFields";

const AVAILABILITY_OPTIONS = [
  "Short-term / one-day opportunities",
  "Part-time opportunities",
  "Multi-day campaigns",
  "Long-term / ongoing opportunities",
];

export default function ExperienceSection({ data, errors, onChange, onAvailabilityToggle }) {
  return (
    <div className="space-y-6">
      <SectionHeading>Experience</SectionHeading>

      <div>
        <p className="mb-3 text-[15px] font-medium uppercase tracking-wide text-stone">
          Have you appeared in a video/commercial before?
        </p>
        <div className="flex gap-8">
          {["Yes", "No"].map((opt) => (
            <label key={opt} className="flex items-center gap-2.5 text-[17px] text-ink">
              <input
                type="radio"
                name="appearedBefore"
                checked={data.appearedBefore === opt}
                onChange={() => onChange("appearedBefore", opt)}
                className="h-4 w-4 border-ink/30"
              />
              {opt}
            </label>
          ))}
        </div>
        <ErrorText>{errors.appearedBefore}</ErrorText>
      </div>

      <TextField
        label="Instagram Username (optional)"
        value={data.instagram}
        onChange={(e) => onChange("instagram", e.target.value)}
        placeholder="@username"
      />
      <TextField
        label="TikTok Username (optional)"
        value={data.tiktok}
        onChange={(e) => onChange("tiktok", e.target.value)}
        placeholder="@username"
      />
      <TextField
        label="Facebook Username (optional)"
        value={data.facebook}
        onChange={(e) => onChange("facebook", e.target.value)}
        placeholder="@username"
      />

      <div>
        <p className="mb-3 text-[15px] font-medium uppercase tracking-wide text-stone">
          What type of opportunities are you available for?
        </p>
        <PillToggle
          options={AVAILABILITY_OPTIONS}
          selected={data.availability}
          onToggle={onAvailabilityToggle}
        />
        <ErrorText>{errors.availability}</ErrorText>
      </div>
    </div>
  );
}
