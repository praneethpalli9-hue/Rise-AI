"use client";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const steps = [
  {
    time: "Today",
    action: "Build",
    description: "Define your markets and workflow, then stand up a tailored research and risk stack. The discovery process takes days, not months — and the sooner your data starts flowing into the system, the sooner models can learn from your specific market environment.",
  },
  {
    time: "Next",
    action: "Prove",
    description: "Validate with walk-forward tests and paper trading before any live use. This phase builds confidence — yours and ours — that the system performs under real-world conditions, not just in optimistic backtests. No capital is risked until you are satisfied.",
  },
  {
    time: "Then",
    action: "Compound",
    description: "Add markets, models and automation as your data and know-how grow. AI systems get better with more data and more operational experience. Every week of live operation generates insights that improve future performance — this is the compounding advantage.",
  },
];

export function WhyActNow() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Invest in AI today. Build the advantage tomorrow.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            AI-driven trading technology is not a future concept — it is being deployed by institutional desks, hedge funds
            and technology-forward brokers right now. The advantage goes to those who start building today, because the
            learning curve and data advantage compound over time.
          </p>
        </AnimatedSection>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Steps */}
          <AnimatedSection>
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={step.action} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-label text-sm font-bold text-white">
                      {i + 1}
                    </div>
                    {i < steps.length - 1 && <div className="mt-2 h-full w-px bg-label/30" />}
                  </div>
                  <div className="pb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-label">
                      {step.time} &middot; {step.action}
                    </p>
                    <p className="mt-1 text-sm text-text-light-muted">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Chart illustration */}
          <AnimatedSection delay={0.2}>
            <div className="rounded-xl bg-light-card border border-card-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
              <svg viewBox="0 0 400 220" className="w-full" aria-label="Advantage over time illustration">
                {/* Axes */}
                <line x1="50" y1="180" x2="380" y2="180" stroke="#E8E4DF" strokeWidth="1" />
                <line x1="50" y1="180" x2="50" y2="20" stroke="#E8E4DF" strokeWidth="1" />
                <text x="215" y="210" textAnchor="middle" fill="#5A5A6E" fontSize="12">Time</text>
                <text x="30" y="100" textAnchor="middle" fill="#5A5A6E" fontSize="12" transform="rotate(-90 30 100)">Advantage</text>

                {/* "Start today" curve */}
                <path
                  d="M50,170 Q150,160 200,120 T380,40"
                  fill="none"
                  stroke="#3DDBD9"
                  strokeWidth="2.5"
                />
                <text x="340" y="35" fill="#1A7A6D" fontSize="11" fontWeight="600">Start today</text>

                {/* "Start later" curve */}
                <path
                  d="M50,170 Q200,168 260,155 T380,110"
                  fill="none"
                  stroke="#A0B4BC"
                  strokeWidth="2"
                  strokeDasharray="6,4"
                />
                <text x="340" y="105" fill="#5A5A6E" fontSize="11">Start later</text>

                {/* Gap annotation */}
                <line x1="310" y1="62" x2="310" y2="125" stroke="#F5A623" strokeWidth="1.5" strokeDasharray="3,3" />
                <text x="324" y="98" fill="#F5A623" fontSize="10" fontWeight="500">Gap</text>
              </svg>
              <p className="mt-2 text-center text-xs italic text-text-light-muted">
                Concept illustration only, not a forecast. The gap between early and late adopters
                widens because AI systems improve with more data and operational experience.
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.4} className="mt-10 text-center">
          <p className="text-sm font-medium text-text-light-muted">
            Models, data and team know-how improve with use. Every month you wait is a month your competitors keep building.
            The cost of starting is a conversation — the cost of waiting is falling behind.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
