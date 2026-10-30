import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Activity, BarChart3, ShieldCheck } from "lucide-react";

const panels = [
  {
    icon: <Activity size={32} />,
    label: "Monitor",
    title: "MODEL HEALTH",
    subtitle: "Track prediction accuracy, signal consistency and model drift across all active AI models in real time.",
    bars: [75, 90, 60, 85, 70],
  },
  {
    icon: <BarChart3 size={32} />,
    label: "Analyze",
    title: "MARKET REGIME",
    subtitle: "Visualise current market state — trending, mean-reverting or volatile — across every monitored instrument.",
    bars: [40, 65, 80, 55, 90],
  },
  {
    icon: <ShieldCheck size={32} />,
    label: "Enforce",
    title: "RISK LIMITS",
    subtitle: "See real-time utilisation of risk budgets. Amber and red thresholds trigger automated alerts and escalation.",
    progress: [
      { label: "Exposure", pct: 65 },
      { label: "Drawdown", pct: 30 },
      { label: "Position", pct: 80 },
    ],
  },
];

const features = [
  "Unified view across all models, instruments and risk metrics",
  "Role-based access for traders, risk managers and compliance teams",
  "Complete audit trail of every signal, decision and trade execution",
  "Customisable alerts delivered via dashboard, email or messaging integrations",
];

export function Dashboard() {
  return (
    <section className="bg-gradient-to-br from-dark-primary to-dark-secondary py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel dark>OPERATOR EXPERIENCE</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clarity at the point of decision
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-dark-muted">
            The operator dashboard brings together model signals, market intelligence and risk status in a single interface —
            designed so that the people making decisions have exactly the information they need, when they need it, without digging
            through multiple tools or spreadsheets.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {panels.map((panel, i) => (
            <AnimatedSection key={panel.title} delay={i * 0.15}>
              <div className="rounded-lg border border-card-dark-border bg-card-dark p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-accent-cyan">{panel.icon}</span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-text-dark-muted">{panel.title}</p>
                    <p className="text-sm font-semibold text-accent-cyan">{panel.label}</p>
                  </div>
                </div>

                <p className="mb-4 text-xs text-text-dark-muted/70">{panel.subtitle}</p>

                {panel.bars && (
                  <div className="flex items-end gap-2 h-20">
                    {panel.bars.map((h, j) => (
                      <div
                        key={j}
                        className="flex-1 rounded-t bg-accent-cyan/80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                )}

                {panel.progress && (
                  <div className="space-y-3">
                    {panel.progress.map((p) => (
                      <div key={p.label}>
                        <div className="mb-1 flex justify-between text-xs text-text-dark-muted">
                          <span>{p.label}</span>
                          <span>{p.pct}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full ${p.pct > 70 ? "bg-bar-amber" : "bg-accent-cyan"}`}
                            style={{ width: `${p.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Dashboard features */}
        <AnimatedSection delay={0.5} className="mt-10">
          <div className="rounded-lg border border-card-dark-border bg-card-dark p-6">
            <h3 className="mb-4 text-sm font-semibold text-white">Dashboard capabilities</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-2 text-xs text-text-dark-muted">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.6} className="mt-6 text-center">
          <p className="text-xs italic text-text-dark-muted/60">
            Conceptual interface illustration. The actual dashboard is custom-designed during the build phase to match your operational requirements,
            role-based access needs and preferred data visualisations.
          </p>
        </AnimatedSection>
      </Container>
    </section>
  );
}
