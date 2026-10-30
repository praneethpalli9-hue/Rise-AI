import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { Code, Key, Headphones } from "lucide-react";

const options = [
  {
    icon: <Code size={28} />,
    title: "Custom development",
    description: "A fully bespoke system designed and built to your exact specifications. Ideal for firms with unique workflows, proprietary strategies or specific compliance requirements that off-the-shelf tools cannot meet.",
    points: [
      "Dedicated requirements workshop and solution architecture",
      "Milestone-based delivery with review gates at each phase",
      "Client-specific integrations (brokers, data feeds, internal systems)",
      "Full source code documentation and knowledge transfer",
      "Post-delivery warranty period included",
    ],
  },
  {
    icon: <Key size={28} />,
    title: "Software licensing",
    description: "Access RISE AI's core platform modules under a licensing agreement. Best suited for firms that want production-ready AI capabilities without a ground-up build, with the flexibility to configure to their needs.",
    points: [
      "Select from agreed modules (research, risk, execution, dashboard)",
      "Deployment and onboarding support included",
      "Defined upgrade terms and version roadmap",
      "Configuration and customisation within licensed scope",
      "Scalable pricing based on usage and module selection",
    ],
  },
  {
    icon: <Headphones size={28} />,
    title: "Ongoing support",
    description: "Whether you chose custom development or licensing, ongoing support keeps the system healthy and evolving. Models degrade, markets change, and infrastructure needs maintenance — this engagement covers all of it.",
    points: [
      "Proactive monitoring of model health and system performance",
      "Bug fixes and security patches within agreed SLAs",
      "Model retraining and recalibration as markets evolve",
      "Feature enhancements and new model integration",
      "Dedicated technical account manager",
    ],
  },
];

export function EngagementOptions() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>ENGAGEMENT OPTIONS</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Choose the right delivery model
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Every engagement begins with a discovery conversation to understand your goals, technical environment and
            commercial constraints. From there, we recommend the delivery model that gives you the right balance of
            customisation, speed and cost — and commercial terms are agreed after requirements are clear.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((opt, i) => (
            <AnimatedSection key={opt.title} delay={i * 0.1}>
              <Card className="h-full">
                <div className="mb-4 text-label">{opt.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-text-light">{opt.title}</h3>
                <p className="mb-4 text-xs text-text-light-muted">{opt.description}</p>
                <ul className="space-y-2 border-t border-card-border pt-4">
                  {opt.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-text-light-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-label" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
