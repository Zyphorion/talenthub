const pillars = [
  {
    title: "We never charge talent.",
    body: "Applying to TalentHub is free, and it always will be. If anyone asks you to pay to \"join\" or \"get selected,\" that's not us.",
  },
  {
    title: "We review every application.",
    body: "No bots, no automatic filters based on follower count. A real person looks at your profile before you're added to our network.",
  },
  {
    title: "Your information stays private.",
    body: "We don't publish your phone number, photos, or personal details anywhere. They're only used to match you with real opportunities.",
  },
];

export default function TrustSection() {
  return (
    <section className="mx-auto max-w-page px-4 py-20">
      <div className="text-center">
        <p className="text-[15px] font-medium uppercase tracking-wide text-pebble">Why TalentHub</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[32px] font-[350] text-ink sm:text-[42px]">
          Built to be simple, honest, and fair — for talent and brands alike.
        </h2>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/10 pt-12 sm:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title}>
            <h3 className="font-serif text-[21px] font-[400] text-ink">{p.title}</h3>
            <p className="mt-3 text-[16px] text-stone leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
