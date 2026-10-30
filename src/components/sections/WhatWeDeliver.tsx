import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IconCard } from "@/components/ui/Card";
import { BarChart3, BrainCircuit, TestTube, Shield, Plug, LayoutDashboard } from "lucide-react";

const cards = [
  {
    icon: <BarChart3 size={28} />,
    title: "Market intelligence",
    description: "Automated data ingestion from multiple sources — price feeds, order books, news wires, macro indicators and alternative datasets. Built-in quality checks flag stale, missing or anomalous data before it reaches your models. Multi-asset monitoring gives you a unified view across crypto, FX, equities or any agreed instrument set.",
  },
  {
    icon: <BrainCircuit size={28} />,
    title: "Predictive research",
    description: "A structured environment for running forecasting experiments — from classical statistical models to deep learning architectures. Regime detection identifies shifts in market behaviour, while model comparison tools let you benchmark alternatives objectively. All experiments are versioned, reproducible and auditable.",
  },
  {
    icon: <TestTube size={28} />,
    title: "Strategy laboratory",
    description: "Full backtesting infrastructure with walk-forward validation, Monte Carlo simulation and scenario stress testing. Realistic cost modelling includes spreads, commissions, slippage and market impact. Every backtest produces a detailed report with risk-adjusted metrics, drawdown analysis and confidence intervals — not just a P&L curve.",
  },
  {
    icon: <Shield size={28} />,
    title: "Risk intelligence",
    description: "Real-time exposure monitoring with configurable limits across position size, sector concentration, drawdown thresholds and correlation risk. Automated alerts escalate breaches to the right people. Kill switches can flatten positions or halt trading when pre-defined conditions are triggered — independently of model signals.",
  },
  {
    icon: <Plug size={28} />,
    title: "Execution integration",
    description: "Connectors to major brokers and exchanges with standardised order management. Smart order routing, execution quality monitoring and automatic reconciliation reduce operational risk. Order controls enforce pre-trade checks — instrument eligibility, size limits and price validation — before any order reaches the market.",
  },
  {
    icon: <LayoutDashboard size={28} />,
    title: "Operator dashboard",
    description: "A single interface for monitoring model health, live signals, portfolio positions and risk status. Drill down into individual model forecasts, review audit trails of every decision, and track performance attribution across strategies. Designed for operational staff, portfolio managers and compliance teams alike.",
  },
];

export function WhatWeDeliver() {
  return (
    <section className="bg-light-bg py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-4 text-center">
          <SectionLabel>WHAT WE DELIVER</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-light sm:text-4xl">
            A tailored technology stack
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-light-muted">
            Every module is designed to work together as an integrated system, but can also be deployed independently depending on your needs.
            We build around your existing infrastructure — not the other way around.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-12 text-center">
          <p className="text-xs text-text-light-muted/70">
            Each component below is custom-configured during the discovery phase to match your specific instruments, data sources, risk rules and regulatory requirements.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.08}>
              <IconCard icon={card.icon} title={card.title} description={card.description} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
