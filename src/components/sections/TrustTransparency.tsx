import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CheckCircle, AlertTriangle } from "lucide-react";

const commitments = [
  {
    text: "Clear scope and technical documentation",
    detail: "Every project begins with a signed requirements document and technical design. You know exactly what is being built, how long it will take and what it will cost before development starts.",
  },
  {
    text: "Transparent test assumptions and limitations",
    detail: "All backtest and validation results are delivered with explicit assumptions — data sources, transaction cost models, slippage estimates and known limitations. No cherry-picked results.",
  },
  {
    text: "Security and access-control planning",
    detail: "We design security architecture as part of the solution — encryption at rest and in transit, role-based access, API key management and audit logging are built in, not added later.",
  },
  {
    text: "Operational monitoring and handover",
    detail: "You receive comprehensive documentation, operator training and ongoing monitoring. The system includes health checks, alerting and escalation procedures so issues are caught early.",
  },
];

const boundaries = [
  {
    text: "No guaranteed profits or return claims",
    detail: "AI trading systems improve the quality of decisions and analysis — they do not guarantee outcomes. Anyone who promises guaranteed returns from algorithmic trading is not being honest.",
  },
  {
    text: "Backtests are not live performance",
    detail: "Historical performance is informative, but it is not a reliable predictor of future results. We test rigorously under realistic conditions, and we tell you where the limits of that testing are.",
  },
  {
    text: "Deployment depends on validation and approvals",
    detail: "No system goes live until it passes our validation process and receives your explicit approval. If validation reveals problems, we fix them or redesign — we do not rush to deployment.",
  },
  {
    text: "Licensing and regulatory scope to be confirmed",
    detail: "Regulatory requirements vary by jurisdiction and activity. Clients are responsible for ensuring their use of the system complies with applicable regulations. We support compliance efforts but do not provide legal advice.",
  },
];

export function TrustTransparency() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>RESPONSIBLE DELIVERY</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            What we do, and do not, promise
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            We believe that trust is built on honesty about what technology can and cannot do. Below is a clear statement
            of our commitments to every client, alongside the boundaries we maintain to ensure responsible use of AI in trading.
          </p>
        </AnimatedSection>

        <div className="grid gap-8 sm:grid-cols-2">
          <AnimatedSection>
            <div className="rounded-xl bg-light-card border border-card-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] h-full">
              <h3 className="mb-5 text-lg font-semibold text-text-light">Our commitments</h3>
              <ul className="space-y-5">
                {commitments.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <CheckCircle size={18} className="mt-0.5 shrink-0 text-label" />
                    <div>
                      <p className="text-sm font-medium text-text-light">{item.text}</p>
                      <p className="mt-1 text-xs text-text-light-muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="rounded-xl bg-light-card border border-card-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] h-full">
              <h3 className="mb-5 text-lg font-semibold text-text-light">Important boundaries</h3>
              <ul className="space-y-5">
                {boundaries.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <AlertTriangle size={18} className="mt-0.5 shrink-0 text-bar-amber" />
                    <div>
                      <p className="text-sm font-medium text-text-light">{item.text}</p>
                      <p className="mt-1 text-xs text-text-light-muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
