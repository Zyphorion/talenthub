export default function SubmitBlock({ submitting, onSubmit, submitError }) {
  return (
    <div className="pt-4">
      {submitError && (
        <div className="mb-4 rounded-input border border-ink/20 bg-ink/[0.03] px-5 py-4 text-[15px] text-ink">
          {submitError}
        </div>
      )}
      <button
        type="submit"
        onClick={onSubmit}
        disabled={submitting}
        className="w-full rounded-button bg-ink px-7 py-5 text-[18px] font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit Application"}
      </button>
      <p className="mt-4 text-center text-[14px] text-pebble">
        By submitting, you agree to our terms and confirm the information provided is accurate.
        We'll contact you when a relevant opportunity comes up.
      </p>
    </div>
  );
}
