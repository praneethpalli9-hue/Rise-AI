import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Search, PenTool, Hammer, FlaskConical, GraduationCap } from "lucide-react";

const steps = [
  {
    icon: <Search size={24} />,
    num: "01",
    title: "Discover",
    description: "Goals, workflows, constraints",
    detail: "We map your current trading process, data environment, risk appetite and compliance requirements. The output is a requirements document that both sides sign off on before design begins.",
  },
  {
    icon: <PenTool size={24} />,
    num: "02",
    title: "Design",
    description: "Architecture and project scope",
    detail: "A detailed technical design covering system architecture, data flows, model selection, integration points and deployment topology. Includes a milestone plan with acceptance criteria for each phase.",
  },
  {
    icon: <Hammer size={24} />,
    num: "03",
    title: "Build",
    description: "Modules, UI and integrations",
    detail: "Iterative development with regular progress reviews. Each module — data pipeline, models, risk engine, dashboard — is built, unit-tested and integration-tested before moving to the next.",
  },
  {
    icon: <FlaskConical size={24} />,
    num: "04",
    title: "Validate",
    description: "Testing, paper and shadow operation",
    detail: "End-to-end validation under realistic conditions: walk-forward backtests, paper trading with live data, shadow mode running alongside your existing process. No live capital until validation passes.",
  },
  {
    icon: <GraduationCap size={24} />,
    num: "05",
    title: "Handover",
    description: "Training, documentation, support",
    detail: "Comprehensive handover including operator training, technical documentation, runbooks and escalation procedures. Ongoing support begins immediately — you are never left alone with a new system.",
  },
];

export function Implementation() {
  return (
    <section id="implementation" className="bg-gradient-to-br from-dark-primary to-dark-secondary py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel dark>IMPLEMENTATION PATHWAY</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A transparent route from idea to system
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-dark-muted">
            Each stage has reviewable deliverables and acceptance criteria. You see what is being built at every step,
            and nothing moves to the next phase without your sign-off. This structured approach minimises risk,
            keeps timelines predictable and ensures the final system matches what was agreed.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.1}>
              <div className="rounded-lg border border-card-dark-border bg-card-dark p-5 text-center h-full flex flex-col">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-cyan/20 text-accent-cyan">
                  {step.icon}
                </div>
                <span className="mb-1 block text-xs font-bold text-accent-cyan">{step.num}</span>
                <h3 className="mb-1 text-sm font-semibold text-white">{step.title}</h3>
                <p className="text-xs text-text-dark-muted mb-3">{step.description}</p>
                <p className="text-xs text-text-dark-muted/70 mt-auto border-t border-card-dark-border pt-3">
                  {step.detail}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="mt-8 text-center">
          <p className="text-xs italic text-text-dark-muted/60">
            Typical timeline from discovery to initial live deployment: 8–16 weeks, depending on scope and complexity.
            Discovery engagement can begin within days.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
