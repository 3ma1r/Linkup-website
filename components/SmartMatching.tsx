import SectionReveal from "./SectionReveal";

export default function SmartMatching() {
  return (
    <section id="smart-matching" className="py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionReveal>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">
              Smart matching
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              AI match scores that feel human
            </h2>
            <p className="mt-4 text-sm text-white/70 md:text-base">
              LinkUp evaluates skills, focus areas, collaboration styles, and
              time zones to surface the teammates you will actually enjoy
              building with.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Skill fit", "Momentum", "Availability", "Culture"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <div className="glass-panel relative rounded-[32px] p-8 shadow-soft">
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand/30 blur-[60px]" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Match Score
                </p>
                <h3 className="mt-2 text-3xl font-semibold">92%</h3>
              </div>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/70">
                Team-ready
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {[
                { label: "Product + Design synergy", value: 88 },
                { label: "Build pace alignment", value: 94 },
                { label: "Communication style", value: 91 }
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-brand"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
              Suggested next step: start a 15-minute intro and pick roles.
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
