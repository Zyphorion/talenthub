import { TextField, SelectField, PillToggle, SectionHeading, ErrorText } from "./FormFields";

const LANGUAGE_OPTIONS = ["Amharic", "Afaan Oromo", "Tigrinya", "English", "Others"];

export default function PersonalDetailsSection({ data, errors, onChange, onLanguageToggle }) {
  return (
    <div className="space-y-5">
      <SectionHeading>Personal Details</SectionHeading>

      <TextField
        label="Full Name"
        value={data.fullName}
        onChange={(e) => onChange("fullName", e.target.value)}
        placeholder="Abebe Bikila"
        error={errors.fullName}
      />

      <SelectField
        label="Gender"
        value={data.gender}
        onChange={(e) => onChange("gender", e.target.value)}
        error={errors.gender}
      >
        <option value="">Select gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
      </SelectField>

      <TextField
        label="Date of Birth (Ethiopian Calendar)"
        type="text"
        value={data.dateOfBirth}
        onChange={(e) => onChange("dateOfBirth", e.target.value)}
        placeholder="e.g. 15/03/2016"
        error={errors.dateOfBirth}
      />

      <TextField
        label="Phone Number"
        type="tel"
        value={data.phone}
        onChange={(e) => onChange("phone", e.target.value)}
        placeholder="+251 911 234 567"
        error={errors.phone}
      />

      <TextField
        label="Telegram Username"
        value={data.telegram}
        onChange={(e) => onChange("telegram", e.target.value)}
        placeholder="@username"
        error={errors.telegram}
      />

      <TextField
        label="City / Location"
        value={data.city}
        onChange={(e) => onChange("city", e.target.value)}
        placeholder="Addis Ababa"
        error={errors.city}
      />

      <div>
        <p className="mb-3 text-[16px] font-medium uppercase tracking-wide text-stone">
          Are you under 18 years old?
        </p>
        <div className="flex gap-8">
          {["Yes", "No"].map((opt) => (
            <label key={opt} className="flex items-center gap-2.5 text-[19px] text-ink">
              <input
                type="radio"
                name="isMinorChoice"
                checked={data.isMinor === (opt === "Yes")}
                onChange={() => onChange("isMinor", opt === "Yes")}
                className="h-4 w-4 border-ink/30"
              />
              {opt}
            </label>
          ))}
        </div>
        <ErrorText>{errors.isMinor}</ErrorText>
      </div>

      <div>
        <p className="mb-3 text-[16px] font-medium uppercase tracking-wide text-stone">
          Languages Spoken
        </p>
        <PillToggle
          options={LANGUAGE_OPTIONS}
          selected={data.languages}
          onToggle={onLanguageToggle}
        />
        {data.otherLanguages.length > 0 && (
          <p className="mt-2.5 text-[16px] text-stone">
            Other: {data.otherLanguages.join(", ")}
          </p>
        )}
        <ErrorText>{errors.languages}</ErrorText>
      </div>

      {data.isMinor && (
        <div className="rounded-card border border-ink/15 bg-ink/[0.03] p-6">
          <p className="text-[17px] font-medium text-ink">
            Since you're under 18, we need a parent or guardian's details.
          </p>
          <div className="mt-4 space-y-4">
            <TextField
              label="Guardian Name"
              value={data.guardianName}
              onChange={(e) => onChange("guardianName", e.target.value)}
              error={errors.guardianName}
            />
            <TextField
              label="Guardian Phone / Telegram"
              value={data.guardianContact}
              onChange={(e) => onChange("guardianContact", e.target.value)}
              error={errors.guardianContact}
            />
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={data.guardianConsent}
                onChange={(e) => onChange("guardianConsent", e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-ink/30"
              />
              <span className="text-[17px] text-stone">
                My parent/guardian is aware of and consents to this submission.
              </span>
            </label>
            <ErrorText>{errors.guardianConsent}</ErrorText>
          </div>
        </div>
      )}
    </div>
  );
}
