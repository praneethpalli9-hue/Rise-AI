"use client";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-dark-primary py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build your trading technology together.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-dark-muted">
            Tell us your markets, operating workflow and technical priorities. We can define a tailored solution and a practical delivery roadmap.
          </p>
        </AnimatedSection>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-text-dark-muted">Name *</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-card-dark-border bg-card-dark px-4 py-3 text-sm text-white placeholder:text-text-dark-muted/50 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-text-dark-muted">Email *</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-card-dark-border bg-card-dark px-4 py-3 text-sm text-white placeholder:text-text-dark-muted/50 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="company" className="mb-1 block text-sm font-medium text-text-dark-muted">Company</label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full rounded-lg border border-card-dark-border bg-card-dark px-4 py-3 text-sm text-white placeholder:text-text-dark-muted/50 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-text-dark-muted">Message *</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-lg border border-card-dark-border bg-card-dark px-4 py-3 text-sm text-white placeholder:text-text-dark-muted/50 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <Button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send message"}
              </Button>

              {status === "success" && (
                <p className="text-sm text-accent-cyan">Thank you! We&apos;ll be in touch soon.</p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">Something went wrong. Please try again or email us directly.</p>
              )}
            </form>
          </AnimatedSection>

          {/* Contact info */}
          <AnimatedSection delay={0.15}>
            <div className="space-y-8 lg:pl-8">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-white">RISE AI Technology FZE LLC</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-accent-cyan" />
                    <p className="text-sm text-text-dark-muted">Ajman Free Zone, United Arab Emirates</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-accent-cyan" />
                    <a href="mailto:thebramhadev@gmail.com" className="text-sm text-text-dark-muted transition-colors hover:text-accent-cyan">
                      thebramhadev@gmail.com
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-accent-cyan" />
                    <div className="text-sm text-text-dark-muted">
                      <p>UAE: +971 557 180 499</p>
                      <p>India: +91 937 042 9681</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-white">Contact Person</p>
                <p className="mt-1 text-sm text-text-dark-muted">Raghavendra Shingane</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
