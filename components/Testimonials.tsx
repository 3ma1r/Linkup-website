import SectionReveal from "./SectionReveal";

const testimonials = [
  {
    quote:
      "We found a full-stack teammate in under an hour and shipped our demo in two days.",
    name: "Avery N.",
    role: "Hackathon finalist"
  },
  {
    quote:
      "LinkUp helped us validate founder fit before we ever opened a doc together.",
    name: "Jordan K.",
    role: "Startup builder"
  },
  {
    quote:
      "The match score nailed our collaboration style. The team felt aligned from day one.",
    name: "Priya S.",
    role: "Product designer"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Teams feel the difference
            </h2>
          </div>
        </SectionReveal>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <SectionReveal key={item.name} delay={0.05 * index}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-white/80">“{item.quote}”</p>
                <div className="mt-6 text-sm font-semibold">{item.name}</div>
                <div className="text-xs text-white/60">{item.role}</div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
