export default function Nav({ onApplyClick, onHowItWorksClick }) {
  return (
    <header className="sticky top-0 z-40 pt-5">
      <div className="mx-auto max-w-page px-4">
        <nav className="flex items-center justify-between rounded-full border border-ink/10 bg-paper/90 px-6 py-4 backdrop-blur">
          <a href="/" className="font-serif text-[22px] font-medium tracking-tight text-ink">
            TalentHub
          </a>
          <div className="hidden items-center gap-9 sm:flex">
            <button
              type="button"
              onClick={onHowItWorksClick}
              className="text-[16px] text-stone hover:text-ink transition-colors"
            >
              How it works
            </button>
          </div>
          <button
            onClick={onApplyClick}
            className="rounded-button bg-ink px-6 py-3 text-[15px] font-medium text-paper hover:opacity-90 transition-opacity"
          >
            Apply Now
          </button>
        </nav>
      </div>
    </header>
  );
}
