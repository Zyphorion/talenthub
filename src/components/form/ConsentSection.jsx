import { ErrorText } from "./FormFields";

const CONSENTS = [
  { key: "agreedAccurate", label: "I confirm the information provided is accurate." },
  { key: "agreedContact", label: "I agree that TalentHub may contact me about relevant opportunities." },
  { key: "agreedNoGuarantee", label: "I understand submitting this form does not guarantee a job or opportunity." },
];

export default function ConsentSection({ data, errors, onChange }) {
  return (
    <div className="space-y-4 border-t border-ink/10 pt-8">
      {CONSENTS.map((c) => (
        <label key={c.key} className="flex items-start gap-2.5">
          <input
            type="checkbox"
            checked={data[c.key]}
            onChange={(e) => onChange(c.key, e.target.checked)}
            className="mt-1 h-5 w-5 rounded border-ink/30"
          />
          <span className="text-[17px] text-stone">{c.label}</span>
        </label>
      ))}
      <ErrorText>{errors.consent}</ErrorText>
    </div>
  );
}
