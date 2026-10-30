import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IconCard } from "@/components/ui/Card";
import { Layers, FlaskConical, Settings } from "lucide-react";

const cards = [
  {
    icon: <Layers size={28} />,
    title: "Fragmented information",
    description: "Prices, news, macro indicators and positioning data often live in separate tools and spreadsheets. Traders waste time manually stitching together information from different sources — Bloomberg terminals, news feeds, internal reports and third-party APIs — when they should be making decisions. Without a unified data layer, critical signals are missed or arrive too late to act on.",
  },
  {
    icon: <FlaskConical size={28} />,
    title: "Research-to-production gap",
    description: "A promising backtest often fails when confronted with real-world trading conditions — transaction costs, slippage, liquidity constraints and regime shifts can erode theoretical alpha. Many trading desks lack the infrastructure to rigorously validate strategies with walk-forward testing, out-of-sample analysis and realistic cost assumptions before committing real capital.",
  },
  {
    icon: <Settings size={28} />,
    title: "Operational complexity",
    description: "Running a modern trading operation requires execution management, real-time monitoring, risk controls, reconciliation and compliance reporting — all operating consistently 24/7. Manual processes introduce human error, and disconnected systems create blind spots. As trading volumes and instrument coverage grow, operational complexity scales faster than headcount can handle.",
  },
];

export function Challenge() {
  return (
    <section id="challenge" className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>THE CHALLENGE</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Trading is a systems problem
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-light-muted">
            Strong decisions require more than a signal on a chart. They demand integrated data, validated research and reliable operations
            working together as a single system. Most trading desks are held back not by a lack of ideas, but by the technology to execute them consistently.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1}>
              <IconCard icon={card.icon} title={card.title} description={card.description} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-10">
          <div className="rounded-xl bg-light-card border border-card-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-center">
            <p className="text-sm font-medium text-text-light">
              RISE AI exists to solve these problems — not with off-the-shelf software, but with custom-built technology
              that fits your specific markets, workflows and risk requirements.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
