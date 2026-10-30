import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const layers = [
  {
    label: "Market & alternative data",
    items: "Price · Volume · News · Macro · Client feeds",
    detail: "Connects to exchanges, brokers, news APIs, economic calendars and proprietary data sources. Handles real-time streaming and historical batch ingestion with automatic failover and source redundancy.",
    color: "border-accent-cyan/40",
  },
  {
    label: "Data quality & features",
    items: "Validation · Time alignment · Feature store",
    detail: "Ensures point-in-time accuracy to prevent look-ahead bias. Applies integrity checks, handles missing data, aligns timestamps across sources and maintains a versioned feature store for reproducible research.",
    color: "border-accent-cyan/40",
  },
  {
    label: "Specialist AI models",
    items: "Forecasts · Regimes · Anomalies · Strategy scores",
    detail: "Multiple independent models — each with a specific responsibility — run in parallel. Time-series models generate forecasts, regime models detect market state changes, anomaly detectors flag unusual behaviour, and strategy scorers rank opportunities.",
    color: "border-accent-cyan/40",
  },
  {
    label: "Decision & risk layer",
    items: "Portfolio logic · Policy gates · Human approval",
    detail: "The critical control point. Model outputs are combined and filtered through risk policies, position limits and compliance rules before any action is taken. Human-in-the-loop approval can be required for trades above defined thresholds.",
    color: "border-accent-cyan",
    highlight: true,
  },
  {
    label: "Delivery & operations",
    items: "Dashboard · APIs · Paper trading · Execution adapters",
    detail: "Outputs are delivered through an operator dashboard, programmatic APIs, or direct execution adapters. Paper trading mode allows full system validation without market risk. All operations are logged for audit and performance attribution.",
    color: "border-accent-cyan/40",
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="bg-gradient-to-br from-dark-primary to-dark-secondary py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel dark>REFERENCE ARCHITECTURE</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From data to controlled action
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-dark-muted">
            The architecture below shows how data flows through the system — from raw market feeds at the top to controlled execution at the bottom.
            Each layer has clear inputs, outputs and responsibilities. The exact modules deployed depend on your engagement scope.
          </p>
        </AnimatedSection>

        <div className="mx-auto max-w-3xl space-y-4">
          {layers.map((layer, i) => (
            <AnimatedSection key={layer.label} delay={i * 0.1}>
              <div
                className={`rounded-lg border-l-4 ${layer.color} ${
                  layer.highlight ? "bg-accent-cyan/10" : "bg-card-dark"
                } border border-card-dark-border px-6 py-5`}
              >
                <h3 className={`text-sm font-semibold ${layer.highlight ? "text-accent-cyan" : "text-white"}`}>
                  {layer.label}
                </h3>
                <p className="mt-1 text-sm font-medium text-text-dark-muted/80">{layer.items}</p>
                <p className="mt-2 text-xs leading-relaxed text-text-dark-muted/60">{layer.detail}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="mt-8 text-center">
          <p className="text-xs italic text-text-dark-muted/60">
            Illustrative architecture. Exact modules, data sources and integrations are determined during the discovery phase and tailored to your specific requirements.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
