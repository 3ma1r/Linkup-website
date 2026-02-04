import SectionReveal from "./SectionReveal";

const faqs = [
  {
    q: "What is LinkUp?",
    a: "LinkUp is an AI-powered platform that helps you find teammates who match your skills, goals, and collaboration style."
  },
  {
    q: "How do I join the waitlist?",
    a: "Tap the Join Waitlist button and we will notify you as soon as your invite is ready."
  },
  {
    q: "Is LinkUp free?",
    a: "The core matching experience will be free for early users. Premium collaboration tools will follow."
  },
  {
    q: "Where will LinkUp launch first?",
    a: "We are starting with global remote builders and expanding to local communities next."
  },
  {
    q: "How is my data handled?",
    a: "Your profile data is used only to generate match scores and is never sold to third parties."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Answers at a glance
            </h2>
          </div>
        </SectionReveal>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((item, index) => (
            <SectionReveal key={item.q} delay={0.03 * index}>
              <details className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white/90">
                  {item.q}
                  <span className="ml-4 text-white/50 transition group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <p className="mt-3 text-sm text-white/70">{item.a}</p>
              </details>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
