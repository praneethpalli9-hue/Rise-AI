import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IconCard } from "@/components/ui/Card";
import { Zap, Target, Users, Cog, Wrench, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: <Zap size={28} />,
    title: "Faster insight",
    description: "Process thousands of data points across markets, news feeds and economic events simultaneously. AI doesn't sleep, doesn't get distracted and doesn't miss the signal buried in noise at 3 AM. Your team gets pre-filtered, ranked opportunities instead of raw data overload.",
  },
  {
    icon: <Target size={28} />,
    title: "Sharper discipline",
    description: "Emotions and cognitive biases are the biggest enemies of consistent trading. Automated rules, position limits and regime-aware alerts enforce the same discipline on a quiet Monday and a volatile Friday — without relying on willpower alone.",
  },
  {
    icon: <Users size={28} />,
    title: "A stronger client offer",
    description: "For brokers and fund managers, AI-powered analytics and risk management is a genuine differentiator. Offer clients smarter portfolio insights, transparent risk reporting and institutional-grade technology that sets your platform apart from competitors.",
  },
  {
    icon: <Cog size={28} />,
    title: "Lower operating load",
    description: "Automate the repetitive work that consumes your team's time — data collection, reconciliation, monitoring, reporting and compliance checks. Free your best people to focus on strategy, client relationships and the decisions that actually require human judgment.",
  },
  {
    icon: <Wrench size={28} />,
    title: "Built around you",
    description: "This is not a generic SaaS dashboard with a trading skin. Every component — models, risk rules, data sources, dashboard layout — is configured for your specific markets, your workflow and your risk appetite. The system adapts to you, not the other way around.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Ready to scale",
    description: "Start with one strategy on one market. As your confidence and data grow, add new instruments, new models and new clients on the same controlled foundation. The modular architecture means scaling up doesn't mean starting over.",
  },
];

export function WhyYouNeedThis() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>WHY YOU NEED THIS</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            AI gives traders and brokers a real edge
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            The firms that will lead in the next decade are the ones integrating AI into their decision-making today —
            not as a gimmick, but as a structured layer of intelligence, discipline and operational efficiency that
            compounds over time.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <AnimatedSection key={b.title} delay={i * 0.08}>
              <IconCard icon={b.icon} title={b.title} description={b.description} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-10">
          <div className="rounded-xl bg-light-card border border-card-border p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-center">
            <p className="text-sm text-text-light-muted">
              <span className="font-semibold text-text-light">Important:</span> AI does not replace trading judgment. It gives you more information,
              more discipline and more time to use both. The human remains in control — the AI makes their control more effective.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
