import SectionReveal from "./SectionReveal";
import StepSpline from "./StepSpline";

const steps = [
  {
    title: "Set up your matching profile",
    description:
      "Add your skills, interests, roles and weekly availability so LinkUp can recommend the right teams instantly.",
    scene: "https://prod.spline.design/OjvLhxMiWpYsglVS/scene.splinecode"
  },
  {
    title: "Discover teams that match you",
    description:
      "Browse teams across Hackathons, Startups, and Competitions with AI match scores—filter fast and focus on the best fits.",
    scene: "https://prod.spline.design/1nFWg54TWJssI-Lk/scene.splinecode",
    splineClassName: "spline-scale-94"
  },
  {
    title: "Apply and track responses",
    description:
      "Apply to join a team, then track every request from one place—pending, approved, and what’s next.",
    scene: "https://prod.spline.design/8F22ZEcF-ZJv8i7E/scene.splinecode"
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              From idea to team in three steps
            </h2>
          </div>
        </SectionReveal>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <SectionReveal key={step.title} delay={0.05 * index}>
              <div className="flex h-full flex-col p-2 md:p-4">
                <div className="mb-6 flex h-[420px] w-full items-center justify-center">
                  <div className="h-full w-[260px] md:w-[280px]">
                    <StepSpline scene={step.scene} className={step.splineClassName} />
                  </div>
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-white/70">{step.description}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
