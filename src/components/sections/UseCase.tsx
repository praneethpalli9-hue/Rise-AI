import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    label: "INPUT",
    title: "Data collection",
    points: [
      "Crypto and FX market feeds (spot, futures, order book depth)",
      "Selected economic events (CPI, NFP, central bank decisions)",
      "News wire and social sentiment feeds",
      "Client-specified alternative data sources",
    ],
  },
  {
    label: "ANALYSIS",
    title: "Intelligence layer",
    points: [
      "Market regime detection (trending, ranging, volatile)",
      "Multi-model opportunity scoring with confidence levels",
      "Cross-asset correlation and divergence monitoring",
      "Anomaly detection flags for data quality issues",
    ],
  },
  {
    label: "CONTROL",
    title: "Risk governance",
    points: [
      "Risk budgets enforce maximum exposure per trade and portfolio",
      "Position sizing rules based on volatility and regime",
      "Human review required for trades above defined thresholds",
      "Automated kill switches for circuit-breaker conditions",
    ],
  },
  {
    label: "OUTPUT",
    title: "Delivery",
    points: [
      "Real-time dashboard with actionable signals and alerts",
      "Paper trading mode for system validation without risk",
      "Live execution integration with approved brokers",
      "Full audit trail of every decision and action",
    ],
  },
];

export function UseCase() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>ILLUSTRATIVE USE CASE</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            A trader wants a better decision workflow
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Consider a crypto and FX trader who wants to combine market data, economic events and AI-driven analysis
            into a structured decision process — with proper risk controls at every step. Here is how the system would work:
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <AnimatedSection key={step.label} delay={i * 0.1}>
              <div className="relative rounded-xl bg-light-card border border-card-border p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] h-full">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-label">
                  {step.label}
                </span>
                <h3 className="mb-3 text-base font-semibold text-text-light">{step.title}</h3>
                <ul className="space-y-2">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs text-text-light-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-label" />
                      {p}
                    </li>
                  ))}
                </ul>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 -translate-y-1/2 hidden text-label/40 lg:block" size={18} />
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-8 text-center">
          <p className="text-sm italic text-text-light-muted">
            Example only. This is not a claim of an existing client deployment. Actual system scope, data sources and integrations
            are determined during the discovery engagement and tailored to your specific requirements.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
