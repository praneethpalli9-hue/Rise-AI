import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { Globe, Server, Plug, Lock } from "lucide-react";

const cards = [
  {
    icon: <Globe size={28} />,
    title: "Markets",
    description: "We support crypto (spot, perpetuals, options), FX (majors, minors, exotics), commodities and equity indices — or any instrument with reliable, timestamped data feeds. During discovery we map your instrument universe, timeframes and liquidity profiles to determine data requirements and model suitability.",
    highlights: ["Spot & derivatives coverage", "Multi-asset portfolio support", "Liquidity-aware sizing"],
  },
  {
    icon: <Server size={28} />,
    title: "Deployment",
    description: "Choose the deployment model that fits your compliance and operational requirements. Options include a dedicated research workstation for strategy exploration, a fully hosted managed service, or deployment into your own private cloud or on-premise infrastructure with our engineering support.",
    highlights: ["Cloud, on-premise or hybrid", "Low-latency co-located options", "Isolated research environments"],
  },
  {
    icon: <Plug size={28} />,
    title: "Connectivity",
    description: "The system integrates with your existing technology stack — market data vendors, execution brokers, OMS/EMS platforms, risk systems and internal databases. We build adapters for your specific feeds and APIs so the platform slots into your workflow without replacing what already works.",
    highlights: ["Broker API integration", "Market data feed adapters", "Internal system connectors"],
  },
  {
    icon: <Lock size={28} />,
    title: "Governance",
    description: "Role-based access ensures traders, risk managers and compliance officers see and control what they need to. Every action is logged for audit. Human approval gates can be configured at any decision point — from model deployment to individual trade execution above defined thresholds.",
    highlights: ["Role-based access controls", "Multi-level approval workflows", "Full audit logging"],
  },
];

export function SolutionDesign() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel>SOLUTION DESIGN</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            Built for your operating model
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Every deployment starts with a discovery engagement that maps your markets, workflows, compliance requirements and
            technical environment. The result is a solution design document that specifies exactly what will be built, how it will
            integrate, and what governance controls will be in place — before a single line of production code is written.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1}>
              <Card className="h-full">
                <div className="mb-4 text-label">{card.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-text-light">{card.title}</h3>
                <p className="mb-4 text-sm text-text-light-muted">{card.description}</p>
                <div className="flex flex-wrap gap-2 border-t border-card-border pt-4">
                  {card.highlights.map((h) => (
                    <span key={h} className="rounded-full bg-label/10 px-3 py-1 text-xs font-medium text-label">
                      {h}
                    </span>
                  ))}
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
