import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IconCard } from "@/components/ui/Card";
import { Database, Cpu, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: <Database size={28} />,
    title: "Collect & clean",
    description: "Ingest market data, alternative datasets and internal feeds with point-in-time accuracy. Automated integrity checks catch missing values, timestamp misalignments, corporate actions and survivorship bias before data enters the research pipeline. Every dataset is versioned so experiments are fully reproducible.",
  },
  {
    icon: <Cpu size={28} />,
    title: "Build & train",
    description: "Develop ML and statistical models in a structured experiment framework. Every training run is logged with hyperparameters, feature sets, data splits and performance metrics. Compare models side by side using standardised evaluation criteria — not just returns, but risk-adjusted metrics, stability and regime sensitivity.",
  },
  {
    icon: <CheckCircle size={28} />,
    title: "Validate",
    description: "Subject models to walk-forward testing, out-of-sample evaluation and Monte Carlo simulation under realistic trading conditions. Apply actual transaction costs, slippage estimates and liquidity constraints. Stress test against historical crises and hypothetical scenarios. Only models that survive this gauntlet proceed to deployment.",
  },
  {
    icon: <Rocket size={28} />,
    title: "Deploy carefully",
    description: "Models graduate through shadow mode (running silently alongside live operations), paper trading (simulated execution with real market data) and finally controlled live deployment with position limits. Continuous monitoring tracks model health, prediction accuracy and drift. Automated rollback triggers activate if performance degrades beyond defined thresholds.",
  },
];

export function ResearchWorkflow() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>RESEARCH WORKFLOW</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Evidence before deployment
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            A model that looks good in a backtest can lose money in production. Our research workflow is designed to close this gap
            by imposing rigorous validation at every stage — from data collection through to live deployment. Research outputs must
            survive realistic trading assumptions before they are trusted with real capital.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.1}>
              <IconCard icon={step.icon} title={step.title} description={step.description} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-10">
          <div className="rounded-xl bg-light-card border border-card-border p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-center">
            <p className="text-xs text-text-light-muted">
              <span className="font-semibold text-text-light">Why this matters:</span> The majority of backtested strategies fail in live trading because they were never
              tested under realistic conditions. Our workflow forces every model through the same disciplined validation process —
              eliminating the overconfidence that comes from curve-fitting to historical data.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
