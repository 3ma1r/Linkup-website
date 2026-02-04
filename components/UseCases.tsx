import SectionReveal from "./SectionReveal";

const cases = [
  {
    title: "Hackathons",
    description:
      "Find teammates with complementary skills and launch a winning build in days.",
    tag: "Rapid builds"
  },
  {
    title: "Startups",
    description:
      "Match with long-term collaborators who share your product vision and pace.",
    tag: "Co-founders"
  },
  {
    title: "Competitions",
    description:
      "Assemble focused squads with the right expertise for high-stakes challenges.",
    tag: "Pitch-ready"
  }
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <div className="mb-10 flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                Built for every builder
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                For hackathons, startups, and competitions
              </h2>
            </div>
            <div className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70 lg:inline-flex">
              Trusted by ambitious teams
            </div>
          </div>
        </SectionReveal>
        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((item, index) => (
            <SectionReveal key={item.title} delay={0.06 * index}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-soft">
                <div>
                  <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{item.description}</p>
                </div>
                <div className="mt-6 text-xs text-white/50">
                  Curated workflows + smart matching
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
