export default function Hero({ onApplyClick }) {
  return (
    <section className="relative mx-auto max-w-page px-4 pt-20 pb-28 sm:pt-28">
      <div className="relative mx-auto max-w-3xl text-center">
        {/* Floating collage tiles */}
        <div className="pointer-events-none absolute -top-10 -left-6 hidden h-40 w-28 rotate-[-6deg] overflow-hidden rounded-tile shadow-none sm:block md:-left-32">
          <img src="/images/hero-portrait-extra.jpg" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute top-6 -right-8 hidden h-44 w-32 rotate-[5deg] overflow-hidden rounded-tile sm:block md:-right-36">
          <img src="/images/one.jpg" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute top-56 -right-24 hidden h-32 w-32 rotate-[-3deg] overflow-hidden rounded-tile md:block">
          <img src="/images/two.png" alt="" className="h-full w-full object-cover" />
        </div>

        <h1 className="font-serif text-[46px] font-[350] leading-[1.05] tracking-tight text-ink sm:text-[64px]">
          Your face could be the one a brand is looking for.
        </h1>
        <p className="mt-7 text-[19px] leading-relaxed text-stone">
          TalentHub connects everyday people across Ethiopia — students, employees, creators,
          and anyone comfortable on camera — with brands looking for real talent for campaigns,
          commercials, and content. No agency. No experience required. Just you.
        </p>
        <button
          onClick={onApplyClick}
          className="mt-9 inline-flex items-center gap-2 rounded-button bg-ink px-8 py-4 text-[18px] font-medium text-paper hover:opacity-90 transition-opacity"
        >
          Apply Now
          <span aria-hidden>→</span>
        </button>
      </div>
    </section>
  );
}
