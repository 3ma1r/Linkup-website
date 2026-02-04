import SectionReveal from "./SectionReveal";
import OrbitRings from "./OrbitRings";
import PhoneSpline from "./PhoneSpline";

export default function Hero() {
  return (
    <section id="overview" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow opacity-80" />
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
        <SectionReveal>
          <div className="space-y-6 -mt-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
              <span className="h-2 w-2 rounded-full bg-brand" />
              New — AI-powered team matching
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Find your perfect team in minutes, not weeks.
            </h1>
            <p className="max-w-xl text-base text-white/70 md:text-lg">
              LinkUp matches builders by skills, goals, and vibe. Build trust
              faster, form stronger teams, and ship bigger ideas together.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-dark">
                Join Waitlist
              </button>
              <button className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white">
                View Demo
              </button>
            </div>
            <div className="flex items-center gap-4 text-xs text-white/50">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                For builders, makers, founders
              </span>
              <span>Launching soon • Private beta</span>
            </div>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.1} className="relative">
          <div className="relative flex items-center justify-center">
            <OrbitRings />
            <div className="absolute h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px] animate-pulseGlow" />
            <div className="relative w-full max-w-[460px] spline-slow-float -translate-x-2">
              <div className="relative">
                <PhoneSpline />
              </div>
            </div>
            <div className="pointer-events-none absolute right-4 top-10 h-2 w-2 rounded-full bg-white/40 shadow-glow" />
            <div className="pointer-events-none absolute left-10 bottom-12 h-1.5 w-1.5 rounded-full bg-brand/70 shadow-glow" />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
