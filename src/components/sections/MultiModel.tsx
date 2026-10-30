import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IconCard } from "@/components/ui/Card";
import { TrendingUp, Layers, Newspaper, Calculator, BarChart3, ShieldAlert } from "lucide-react";

const models = [
  {
    icon: <TrendingUp size={28} />,
    title: "Time-series AI",
    description: "Generates short- and medium-term price forecasts using recurrent neural networks, transformer architectures and classical statistical methods. Models are trained on point-in-time data with walk-forward validation to prevent overfitting and ensure out-of-sample robustness.",
  },
  {
    icon: <Layers size={28} />,
    title: "Regime AI",
    description: "Detects shifts in market behaviour — trending, mean-reverting, high-volatility or crisis states — using hidden Markov models and clustering techniques. Regime awareness allows the decision layer to adjust strategy weights, position sizes and risk limits dynamically.",
  },
  {
    icon: <Newspaper size={28} />,
    title: "News / NLP",
    description: "Processes news articles, central bank statements, earnings reports and social media using natural language processing. Extracts sentiment scores, event classifications and entity-level signals. Filters noise and highlights events likely to move markets within your instrument universe.",
  },
  {
    icon: <Calculator size={28} />,
    title: "Quant ML",
    description: "Combines traditional quantitative factors (momentum, value, carry, volatility) with machine learning to generate strategy scores. Ensemble methods like gradient boosting and random forests are used alongside regularised regression for robust signal extraction across market conditions.",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Scenario AI",
    description: "Runs stress tests and scenario simulations — from historical event replays (2008 crisis, COVID crash, SVB collapse) to hypothetical scenarios (rate shocks, liquidity freezes, correlation breakdowns). Quantifies portfolio impact under extreme but plausible conditions to inform risk budgeting.",
  },
  {
    icon: <ShieldAlert size={28} />,
    title: "Risk AI",
    description: "Monitors for anomalies across data feeds, model outputs and portfolio behaviour in real time. Detects unusual patterns — data feed outages, model drift, correlation spikes, abnormal position changes — and triggers alerts or automatic risk-reduction actions before losses escalate.",
  },
];

export function MultiModel() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>MULTI-MODEL INTELLIGENCE</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Different models. Different responsibilities.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Relying on a single prediction engine creates a dangerous single point of failure. Our modular architecture uses
            specialist AI models — each focused on one job — so that no single model failure can compromise the entire system.
            Each model is independently tested, monitored and can be updated or replaced without disrupting the rest of the stack.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((m, i) => (
            <AnimatedSection key={m.title} delay={i * 0.08}>
              <IconCard icon={m.icon} title={m.title} description={m.description} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-10">
          <div className="rounded-xl bg-label/10 border border-label/20 px-6 py-5 text-center">
            <p className="text-sm font-semibold text-label">
              FUSION — Model outputs are combined in the decision and risk layer using ensemble logic and configurable weights, not trusted one by one.
            </p>
            <p className="mt-2 text-xs text-text-light-muted">
              The fusion layer resolves conflicts between models, applies confidence thresholds and routes decisions through
              risk policy gates before any action is taken. This prevents any single model from driving uncontrolled behaviour.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
