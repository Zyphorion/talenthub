export default function CTABand({ onApplyClick }) {
  return (
    <section className="mx-auto max-w-page px-4 py-20">
      <div className="rounded-card bg-paper py-20 text-center">
        <h2 className="font-serif text-[32px] font-[350] text-ink sm:text-[42px]">
          Ready to be discovered?
        </h2>
        <p className="mt-4 text-[18px] text-stone">
          It takes five minutes to apply. It's free, and it always will be.
        </p>
        <button
          onClick={onApplyClick}
          className="mt-7 rounded-button bg-ink px-8 py-4 text-[18px] font-medium text-paper hover:opacity-90 transition-opacity"
        >
          Apply Now
        </button>
      </div>
    </section>
  );
}
