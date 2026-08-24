const categories = [
  { label: "Presenters & Hosts", image: "/images/who-presenters.jpg" },
  { label: "Content Creators", image: "/images/who-creators.jpg" },
  { label: "Models", image: "/images/who-models.jpg" },
  { label: "Actors", image: "/images/who-actors.jpg" },
];

export default function WhoCanJoin() {
  return (
    <section className="mx-auto max-w-page px-4 py-20">
      <div className="text-center">
        <p className="text-[15px] font-medium uppercase tracking-wide text-pebble">Who we're looking for</p>
        <h2 className="mt-3 font-serif text-[32px] font-[350] text-ink sm:text-[42px]">
          You don't have to be a professional.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[18px] leading-relaxed text-stone">
          Whether you're a university student, a full-time employee, a freelancer, or someone
          who's just been told "you should be on camera" — if you're comfortable in front of
          one, there's a place for you here.
        </p>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {categories.map((cat) => (
          <div key={cat.label}>
            <div className="aspect-[3/4] w-full overflow-hidden rounded-card">
              <img src={cat.image} alt={cat.label} className="h-full w-full object-cover" />
            </div>
            <p className="mt-4 text-[16px] text-stone">{cat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
