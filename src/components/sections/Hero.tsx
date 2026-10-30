"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TrendingUp, Shield, Cpu } from "lucide-react";

const badges = [
  { icon: <TrendingUp size={16} />, label: "Quantitative research" },
  { icon: <Cpu size={16} />, label: "Machine learning" },
  { icon: <Shield size={16} />, label: "Execution technology" },
];

const stats = [
  { value: "Multi-asset", label: "Coverage across crypto, FX and more" },
  { value: "End-to-end", label: "From data ingestion to controlled execution" },
  { value: "Custom-built", label: "Tailored to your workflows and risk rules" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-dark-primary to-[#0F3D3E]">
      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(rgba(61,219,217,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(61,219,217,0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-cyan/5 blur-3xl" />

      <Container className="relative z-10 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-sm font-medium tracking-wide text-text-dark-muted"
        >
          RISE AI Technology FZE LLC &middot; Ajman Free Zone, UAE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Custom AI trading technology
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-6 max-w-2xl text-lg text-text-dark-muted sm:text-xl"
        >
          Built around your markets, workflows and risk requirements.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mb-10 max-w-3xl text-sm leading-relaxed text-text-dark-muted/80"
        >
          We design and build institutional-grade AI systems for traders and brokers — combining quantitative research,
          machine learning and execution infrastructure into a single, controlled technology stack that adapts to how you operate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {badges.map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-1.5 text-sm font-medium text-accent-cyan"
            >
              {badge.icon}
              {badge.label}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <Button href="#contact" variant="primary">
            Get in touch
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto grid max-w-3xl grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div key={stat.value} className="text-center">
              <p className="text-lg font-semibold text-accent-cyan">{stat.value}</p>
              <p className="mt-1 text-xs text-text-dark-muted">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
