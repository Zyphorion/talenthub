const steps = [
  {
    n: "1",
    title: "Apply",
    body: "Fill out a short form with your basic details, a couple of natural phone photos, and a short video. Takes about five minutes.",
  },
  {
    n: "2",
    title: "We review",
    body: "Our team looks at every application personally. We're not filtering by follower count — we're looking for people brands can actually work with.",
  },
  {
    n: "3",
    title: "We match you",
    body: "When a brand comes to us with a need — a specific age range, city, look, or skill — we search our talent network and shortlist people who fit.",
  },
  {
    n: "4",
    title: "You get contacted",
    body: "If you're a match, we reach out directly on Telegram or phone with the opportunity details. You decide if you want to take it.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-page px-4 py-20">
      <div className="text-center">
        <p className="text-[15px] font-medium uppercase tracking-wide text-pebble">How it works</p>
        <h2 className="mt-3 font-serif text-[32px] font-[350] text-ink sm:text-[42px]">
          From application to opportunity, in four simple steps.
        </h2>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="rounded-card bg-paper p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-[15px] text-stone">
              {s.n}
            </div>
            <h3 className="mt-5 font-serif text-[22px] font-[400] text-ink">{s.title}</h3>
            <p className="mt-3 text-[16px] text-stone leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
