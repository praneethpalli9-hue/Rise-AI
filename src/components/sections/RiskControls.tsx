import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { ShieldCheck, Zap, ClipboardCheck } from "lucide-react";

const cards = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Pre-trade controls",
    description: "Every order is validated before it reaches the market. Pre-trade checks enforce exposure caps, position sizing rules, instrument eligibility lists and concentration limits.",
    details: [
      "Maximum position size per instrument and portfolio",
      "Sector and asset-class concentration limits",
      "Instrument whitelist/blacklist enforcement",
      "Notional and leverage thresholds with approval workflows",
      "Margin and collateral sufficiency checks",
    ],
  },
  {
    icon: <Zap size={28} />,
    title: "During execution",
    description: "Real-time monitoring during order execution catches problems before they become losses. The system validates every fill against expected parameters.",
    details: [
      "Order price and size validation against pre-set tolerances",
      "Slippage monitoring with automatic alerts on excessive deviation",
      "Fail-safe handling for partial fills, rejects and connectivity issues",
      "Rate limiting to prevent accidental order flooding",
      "Kill switch capability to halt all trading instantly",
    ],
  },
  {
    icon: <ClipboardCheck size={28} />,
    title: "Post-trade analysis",
    description: "After execution, the system reconciles positions, logs every decision for audit purposes and analyses execution quality to continuously improve performance.",
    details: [
      "Automated position reconciliation against broker statements",
      "Full audit trail — every signal, decision and fill is recorded",
      "Exception alerts for unreconciled positions or unexpected P&L",
      "Execution quality analysis (slippage, market impact, timing)",
      "Regulatory reporting data extraction and formatting",
    ],
  },
];

export function RiskControls() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>BUILT-IN CONTROLS</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Risk is an architectural layer
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Risk controls are not bolted on as an afterthought — they are woven into every layer of the architecture.
            Controls operate independently of predictive model confidence, meaning they enforce limits even when models
            are highly confident. This separation of concerns ensures that no model, however sophisticated, can bypass
            fundamental risk safeguards.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1}>
              <Card className="h-full">
                <div className="mb-4 text-label">{card.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-text-light">{card.title}</h3>
                <p className="mb-4 text-sm text-text-light-muted">{card.description}</p>
                <ul className="space-y-2 border-t border-card-border pt-4">
                  {card.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-text-light-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-label" />
                      {d}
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
